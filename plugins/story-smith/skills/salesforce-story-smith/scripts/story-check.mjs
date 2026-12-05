// Story Check - reads a running story the way a reader would, through the
// installed Google Chrome and its DevTools protocol. No packages needed: Node's
// built-in WebSocket and fetch talk to Chrome directly.
//
//   node story-check.mjs shots   --url http://localhost:5173 --stories larkspur-pov,devops-basics \
//                                --sizes 1440x900,390x844 --langs en,de --out shots
//   node story-check.mjs print   --url file:///…/export/<name>.html --stories larkspur-pov --langs en,de --out shots
//   node story-check.mjs preview --url http://localhost:5173 \
//                                --views "larkspur-pov@.story-hero,larkspur-pov/case@.calc,devops-basics/flow@.steps" \
//                                --captions "Point of view,Business case,Pipeline" --title "Story Starter" --out docs/preview.jpg
//
// shots   - per language, window size and story: every chapter's deep link loaded
//           fresh and screenshotted, with findings when it does not land with its
//           title in view, scrolls sideways, has a broken image or logs an error;
//           then a walk from top to bottom that finds blocks which never reveal.
// print   - the print layout (?print, print media) at A4 width as one tall image
//           to look at, plus the PDF Chrome prints from it; findings for blocks
//           still hidden, sideways overflow and errors.
// preview - composes the README preview: crops of chosen elements side by side
//           under a title. A view is a deep link, optionally @ a CSS selector.
//
// The selectors follow the Salesforce Story Starter (section.story-section,
// .story-title, .story-nav, .reveal / .is-in); pass --section, --title-selector,
// --nav, --reveal, --revealed to change them. --reduced emulates reduced motion.
// Exit code 1 when a check finds something.

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/* ---------- Pure helpers ------------------------------------------------- */

/** `--key value` pairs and bare flags into an object; the first bare word is the command. */
export function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) {
      out._.push(a);
      continue;
    }
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) out[key] = true;
    else {
      out[key] = next;
      i++;
    }
  }
  return out;
}

/** "1440x900" → { width: 1440, height: 900 }. */
export function parseSize(text) {
  const m = /^(\d+)x(\d+)$/.exec(String(text).trim());
  if (!m) throw new Error(`Size must look like 1440x900, got "${text}"`);
  return { width: Number(m[1]), height: Number(m[2]) };
}

/** Comma-separated list, trimmed, empty entries dropped. */
export const list = (text) =>
  String(text ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

/** A deep link as a file name: "" → home, "larkspur-pov/case" → larkspur-pov_case. */
export const shotName = (view) => (view.replace(/^#\/?/, '').replace(/[^\w-]+/g, '_') || 'home').toLowerCase();

/** "larkspur-pov/case@.calc" → { hash: 'larkspur-pov/case', selector: '.calc' }; no @ crops the window. */
export function parseView(text) {
  const at = text.indexOf('@');
  const hash = (at < 0 ? text : text.slice(0, at)).trim().replace(/^#/, '');
  const selector = at < 0 ? '' : text.slice(at + 1).trim();
  return { hash, selector };
}

/**
 * A fresh load of one deep link with extra query parameters. The changing `r`
 * forces a reload where only the hash would differ; `true` adds a bare flag
 * (?print), `undefined` leaves a parameter out. Works for http:// and file://.
 */
export function viewUrl(base, hash = '', params = {}, stamp = Date.now()) {
  const u = new URL(base.replace(/#.*$/, ''));
  for (const [key, value] of Object.entries({ ...params, r: stamp })) {
    if (value === undefined || value === false) continue;
    u.searchParams.set(key, value === true ? '' : String(value));
  }
  const search = u.search.replace(/=(&|$)/g, '$1');
  return `${u.origin === 'null' ? `${u.protocol}//` : u.origin}${u.pathname}${search}${hash ? `#${hash.replace(/^#/, '')}` : ''}`;
}

/**
 * Findings for where one chapter's deep link landed: the section and its title
 * against the window and the bottom edge of the sticky navigation.
 */
export function chapterFindings(label, m) {
  const found = [];
  if (!m.section) return [`${label}: no chapter with this id on the page`];
  // the last chapters of a short page cannot reach the top - that is fine
  if (!m.atBottom && Math.abs(m.section.top) > 120)
    found.push(
      `${label}: the chapter starts ${Math.round(Math.abs(m.section.top))}px ${m.section.top > 0 ? 'below' : 'above'} the top of the window`
    );
  if (m.title) {
    if (m.title.top < (m.navBottom ?? 0) - 2) found.push(`${label}: the chapter title hides under the navigation`);
    if (m.title.bottom > m.height) found.push(`${label}: the chapter title is below the window`);
  }
  return found;
}

/** Findings that hold for the whole page, whichever chapter is open: sideways overflow, broken images, errors. */
export function pageFindings(label, m) {
  const found = [];
  if (m.overflowX > 0) found.push(`${label}: the page scrolls ${m.overflowX}px sideways`);
  for (const src of m.broken ?? []) found.push(`${label}: image did not load - ${src}`);
  for (const error of m.errors ?? []) found.push(`${label}: ${error}`);
  return found;
}

/** Findings from a walk from the top to the bottom of a story. */
export function walkFindings(label, m) {
  const found = [];
  if (m.neverRevealed > 0)
    found.push(`${label}: ${m.neverRevealed} block(s) never revealed while scrolling - ${m.examples.join(' · ')}`);
  return found;
}

/** Findings for the print layout of one story. */
export function printFindings(label, m) {
  const found = [];
  if (m.hidden > 0) found.push(`${label}: ${m.hidden} block(s) still hidden in print - ${m.examples.join(' · ')}`);
  if (m.overflowX > 0) found.push(`${label}: the print layout is ${m.overflowX}px wider than A4`);
  for (const error of m.errors ?? []) found.push(`${label}: ${error}`);
  return found;
}

/** HTML for the README preview: logo, title and subtitle, then the crops with captions. */
export function previewHtml({ title, subtitle = '', logo = '', images, captions = [], width = 2400, height = 760 }) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const columns = Math.max(images.length, 1);
  const maxWidth = Math.floor((width - 160 - 40 * (columns - 1)) / columns);
  const figures = images
    .map(
      (src, i) =>
        `<figure><img src="${esc(src)}">${captions[i] ? `<figcaption>${esc(captions[i])}</figcaption>` : ''}</figure>`
    )
    .join('\n');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:${width}px;background:radial-gradient(1400px 700px at 25% 0%,#1b1d3a 0%,transparent 60%),#06071a;color:#f6f7fb;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif}
header{display:flex;align-items:center;gap:26px;padding:56px 80px 0}
header .logo{width:96px;display:flex}header .logo>*{width:100%;height:auto}
h1{margin:0;font-weight:600;font-size:40px;letter-spacing:.01em}
p{margin:8px 0 0;color:#a3a8bb;font-size:22px}
.row{display:flex;justify-content:center;align-items:center;gap:40px;padding:48px 80px 64px}
figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:20px}
figure img{max-height:${height}px;max-width:${maxWidth}px;display:block;border-radius:18px;border:1px solid rgba(160,168,220,.22)}
figcaption{font-size:20px;letter-spacing:.14em;text-transform:uppercase;color:#d8dbe6}
</style></head><body>
<header>${logo ? `<div class="logo">${logo}</div>` : ''}<div><h1>${esc(title)}</h1>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div></header>
<div class="row">${figures}</div></body></html>`;
}

/* ---------- Chrome over the DevTools protocol ---------------------------- */

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
];

export function findChrome() {
  const found = [process.env.CHROME_PATH, ...CHROME_PATHS].find((p) => p && existsSync(p));
  if (!found) throw new Error('Google Chrome not found - set CHROME_PATH to the browser binary.');
  return found;
}

/**
 * Starts a headless Chrome with its own profile and returns a small CDP client
 * for one page. `errors` collects uncaught exceptions, console errors and
 * failed requests since the last navigation.
 */
export async function openChrome({ port = 9300 + Math.floor(Math.random() * 500) } = {}) {
  const profile = mkdtempSync(join(tmpdir(), 'story-check-'));
  const chrome = spawn(
    findChrome(),
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      'about:blank'
    ],
    { stdio: 'ignore' }
  );
  let targets;
  for (let i = 0; i < 50 && !targets; i++) {
    await sleep(200);
    targets = await fetch(`http://127.0.0.1:${port}/json`)
      .then((r) => r.json())
      .catch(() => undefined);
  }
  if (!targets) throw new Error('Chrome did not start its DevTools endpoint.');
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((ok, fail) => {
    ws.onopen = ok;
    ws.onerror = fail;
  });
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (pending.has(m.id)) {
      const { ok, fail } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? fail(new Error(m.error.message)) : ok(m.result);
    } else if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push(`page error: ${d.exception?.description?.split('\n')[0] ?? d.text}`);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push(`console error: ${m.params.args.map((a) => a.value ?? a.description ?? '').join(' ')}`);
    } else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      errors.push(
        `${m.params.entry.source} error: ${m.params.entry.text}${m.params.entry.url ? ` (${m.params.entry.url})` : ''}`
      );
    }
  };
  const send = (method, params = {}) =>
    new Promise((ok, fail) => {
      pending.set(++id, { ok, fail });
      ws.send(JSON.stringify({ id, method, params }));
    });
  await send('Runtime.enable');
  await send('Log.enable');
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'evaluation failed');
    return r.result?.value;
  };
  const size = (width, height, scale = 1, mobile = width < 600) =>
    send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  const media = ({ print = false, reduced = false } = {}) =>
    send('Emulation.setEmulatedMedia', {
      media: print ? 'print' : '',
      features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : '' }]
    });
  const goto = async (url, settle = 1800) => {
    errors.length = 0;
    await send('Page.navigate', { url });
    await sleep(settle);
  };
  const shot = async (file, clip, format = file.endsWith('.jpg') ? 'jpeg' : 'png') => {
    const r = await send('Page.captureScreenshot', {
      format,
      quality: format === 'jpeg' ? 86 : undefined,
      clip,
      captureBeyondViewport: !!clip
    });
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(r.data, 'base64'));
    return file;
  };
  const pdf = async (file) => {
    const r = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(r.data, 'base64'));
    return file;
  };
  // wait for Chrome to exit before removing its profile - it writes until the end
  const close = async () => {
    ws.close();
    const exited = new Promise((done) => chrome.once('exit', done));
    chrome.kill();
    await Promise.race([exited, sleep(3000)]);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { send, evaluate, size, media, goto, shot, pdf, close, errors };
}

const selectors = (args) => ({
  section: args.section ?? 'section.story-section',
  title: args['title-selector'] ?? '.story-title',
  nav: args.nav ?? '.story-nav',
  reveal: args.reveal ?? '.reveal',
  revealed: args.revealed ?? 'is-in'
});

const box = (selector) => `(() => { const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return null;
  const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`;

/** A short, readable name for an element in a finding: its tag, id or first classes, and its first words. */
const describe = `(e) => { const name = e.id ? '#' + e.id : (e.className && typeof e.className === 'string'
  ? '.' + e.className.trim().split(/\\s+/).filter((c) => c !== 'reveal').slice(0, 2).join('.') : e.tagName.toLowerCase());
  const words = (e.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 40); return words ? name + ' "' + words + '"' : name; }`;

/* ---------- Commands ----------------------------------------------------- */

async function shots(args) {
  const stories = list(args.stories);
  if (!stories.length) throw new Error('shots needs --stories <id,id>');
  const sizes = list(args.sizes ?? '1440x900,390x844').map(parseSize);
  const langs = list(args.langs ?? 'en');
  const sel = selectors(args);
  const settle = Number(args.settle ?? 1800);
  const findings = [];
  const page = await openChrome();
  try {
    await page.media({ reduced: !!args.reduced });
    for (const lang of langs)
      for (const s of sizes) {
        await page.size(s.width, s.height, 1);
        const out = resolve(args.out ?? 'shots', lang, `${s.width}x${s.height}`);
        for (const story of stories) {
          await page.goto(viewUrl(args.url, story, { lang }), settle);
          const chapters = await page.evaluate(
            `[...document.querySelectorAll(${JSON.stringify(sel.section)})].map((e) => e.id).filter(Boolean)`
          );
          if (!chapters.length)
            findings.push(`[${lang} ${s.width}x${s.height}] #${story}: no chapters found (${sel.section})`);
          console.log(`shot   ${await page.shot(join(out, `${shotName(story)}.png`))}`);
          // overflow, broken images and errors belong to the page - report each once per story
          const label = `[${lang} ${s.width}x${s.height}] #${story}`;
          const pageWide = new Set();
          for (const chapter of chapters) {
            const hash = `${story}/${chapter}`;
            await page.goto(viewUrl(args.url, hash, { lang }), settle);
            const m = await page.evaluate(`(() => {
              const rect = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; };
              const section = document.getElementById(${JSON.stringify(chapter)});
              const nav = document.querySelector(${JSON.stringify(sel.nav)});
              const navBox = nav && nav.getBoundingClientRect();
              return {
                section: rect(section),
                title: rect(section && section.querySelector(${JSON.stringify(sel.title)})),
                navBottom: navBox && navBox.top < 4 ? navBox.bottom : 0,
                height: innerHeight,
                atBottom: scrollY + innerHeight >= document.documentElement.scrollHeight - 2,
                overflowX: document.documentElement.scrollWidth - innerWidth,
                broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'))
              };
            })()`);
            m.errors = [...page.errors];
            findings.push(...chapterFindings(`[${lang} ${s.width}x${s.height}] #${hash}`, m));
            for (const f of pageFindings(label, m)) pageWide.add(f);
            console.log(`shot   ${await page.shot(join(out, `${shotName(hash)}.png`))}`);
          }
          const walked = await walk(page, args.url, story, sel, settle, lang);
          findings.push(...walkFindings(`${label} walk`, walked));
          for (const f of pageFindings(label, walked)) pageWide.add(f);
          findings.push(...pageWide);
        }
      }
  } finally {
    await page.close();
  }
  report(findings);
}

/** Scrolls a story from top to bottom like a reader and counts blocks that never reveal. */
async function walk(page, url, story, sel, settle, lang) {
  await page.goto(viewUrl(url, story, { lang }), settle);
  const steps = await page.evaluate(`Math.ceil(document.documentElement.scrollHeight / (innerHeight * 0.7))`);
  for (let i = 0; i < steps + 1; i++) {
    await page.evaluate(`scrollBy(0, innerHeight * 0.7)`);
    await sleep(250);
  }
  await sleep(600);
  const m = await page.evaluate(`(() => {
    const describe = ${describe};
    const hidden = [...document.querySelectorAll(${JSON.stringify(sel.reveal)})]
      .filter((e) => !e.classList.contains(${JSON.stringify(sel.revealed)}) && e.getBoundingClientRect().height > 0);
    return {
      neverRevealed: hidden.length,
      examples: hidden.slice(0, 3).map(describe),
      overflowX: document.documentElement.scrollWidth - innerWidth,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'))
    };
  })()`);
  m.errors = [...page.errors];
  return m;
}

async function print(args) {
  const stories = list(args.stories);
  if (!stories.length) throw new Error('print needs --stories <id,id>');
  const langs = list(args.langs ?? 'en');
  const sel = selectors(args);
  const out = resolve(args.out ?? 'shots');
  const findings = [];
  const page = await openChrome();
  try {
    // A4 at 96 dpi, less the margins of a typical print stylesheet
    const width = Number(args.width ?? 794);
    await page.media({ print: true });
    for (const lang of langs)
      for (const story of stories) {
        await page.size(width, 1123, 1, false);
        await page.goto(viewUrl(args.url, story, { lang, print: true }), Number(args.settle ?? 1800));
        const m = await page.evaluate(`(() => {
          const describe = ${describe};
          const hidden = [...document.querySelectorAll(${JSON.stringify(sel.reveal)})].filter((e) =>
            e.getBoundingClientRect().height > 0 && (getComputedStyle(e).opacity === '0' || getComputedStyle(e).visibility === 'hidden'));
          return {
            hidden: hidden.length,
            examples: hidden.slice(0, 3).map(describe),
            overflowX: document.documentElement.scrollWidth - innerWidth,
            height: document.documentElement.scrollHeight
          };
        })()`);
        m.errors = [...page.errors];
        const label = `[${lang} print] #${story}`;
        findings.push(...printFindings(label, m));
        const name = `print-${shotName(story)}-${lang}`;
        console.log(
          `shot   ${await page.shot(join(out, `${name}.png`), { x: 0, y: 0, width, height: m.height, scale: 1 })}`
        );
        console.log(`pdf    ${await page.pdf(join(out, `${name}.pdf`))}`);
      }
  } finally {
    await page.close();
  }
  report(findings);
}

async function preview(args) {
  const views = list(args.views).map(parseView);
  if (!views.length || !args.title) throw new Error('preview needs --views and --title');
  const work = mkdtempSync(join(tmpdir(), 'story-preview-'));
  const outFile = resolve(args.out ?? 'docs/preview.jpg');
  const { width: winWidth, height: winHeight } = parseSize(args.size ?? '1280x860');
  const page = await openChrome();
  try {
    // reduced motion shows every block and number in its final state at once
    await page.media({ reduced: true });
    await page.size(winWidth, winHeight, 2, false);
    const images = [];
    for (const [i, view] of views.entries()) {
      await page.goto(viewUrl(args.url, view.hash, { lang: args.lang }), Number(args.settle ?? 2200));
      let clip = { x: 0, y: 0, width: winWidth, height: winHeight, scale: 1 };
      if (view.selector) {
        // sticky headers and navigation would paint over the crop - hide everything pinned outside the element
        await page.evaluate(`(() => {
          const target = document.querySelector(${JSON.stringify(view.selector)});
          if (!target) return;
          for (const e of document.querySelectorAll('body *')) {
            const position = getComputedStyle(e).position;
            if ((position === 'sticky' || position === 'fixed') && !e.contains(target) && !target.contains(e))
              e.style.visibility = 'hidden';
          }
          target.scrollIntoView({ block: 'center' });
        })()`);
        await sleep(600);
        const b = await page.evaluate(box(view.selector));
        if (!b) throw new Error(`#${view.hash}: no element matches ${view.selector}`);
        const scroll = await page.evaluate(`({ x: scrollX, y: scrollY })`);
        clip = { x: b.x + scroll.x, y: b.y + scroll.y, width: b.width, height: b.height, scale: 1 };
      }
      images.push(await page.shot(join(work, `${i}-${shotName(view.hash)}.png`), clip));
    }
    const width = Number(args.width ?? 2400);
    const html = previewHtml({
      title: args.title,
      subtitle: args.subtitle,
      logo: args.logo ? readFileSync(args.logo, 'utf8') : '',
      images: images.map((f) => pathToFileURL(f).href),
      captions: list(args.captions),
      width,
      height: Number(args.height ?? 760)
    });
    const htmlFile = join(work, 'preview.html');
    writeFileSync(htmlFile, html);
    await page.media({});
    await page.size(width, 1200, 1, false);
    await page.goto(pathToFileURL(htmlFile).href, 1500);
    const height = Math.ceil(await page.evaluate('document.body.scrollHeight'));
    await page.size(width, height, 1, false);
    await sleep(300);
    console.log(`preview ${await page.shot(outFile, { x: 0, y: 0, width, height, scale: 1 })}`);
  } finally {
    await page.close();
    rmSync(work, { recursive: true, force: true });
  }
}

function report(findings) {
  if (findings.length) {
    console.log(`\n${findings.length} finding(s):`);
    for (const f of findings) console.log(`  - ${f}`);
    process.exitCode = 1;
  } else console.log('\nNo findings.');
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const command = { shots, print, preview }[args._[0]];
  if (!command || !args.url) {
    console.error(
      'Usage: node story-check.mjs <shots|print|preview> --url <running story or export file> [options] - see the header of this file.'
    );
    process.exit(2);
  }
  command(args).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
