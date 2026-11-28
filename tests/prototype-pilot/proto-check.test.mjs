// Tests the Prototype Pilot's check script without a browser: argument
// parsing, deep-link file names, device URLs, the overlap and layout checks,
// flow step validation and the preview page. The import itself proves the script loads
// without Chrome, which it only needs once it looks at a prototype.

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  layoutFindings,
  list,
  overlaps,
  parseArgs,
  parseSize,
  previewHtml,
  shotName,
  validateStep,
  withDevice
} from '../../plugins/prototype-pilot/skills/salesforce-prototype-pilot/scripts/proto-check.mjs';

describe('parseArgs', () => {
  test('reads the command, values and bare flags', () => {
    const a = parseArgs(['shots', '--url', 'http://localhost:5173', '--views', 'home,asset', '--verbose']);
    assert.deepEqual(a._, ['shots']);
    assert.equal(a.url, 'http://localhost:5173');
    assert.equal(a.views, 'home,asset');
    assert.equal(a.verbose, true);
  });

  test('a flag followed by another flag stays a flag', () => {
    assert.deepEqual(parseArgs(['--a', '--b', 'x']), { _: [], a: true, b: 'x' });
  });
});

describe('parseSize and list', () => {
  test('parses window sizes', () => {
    assert.deepEqual(parseSize('1440x900'), { width: 1440, height: 900 });
    assert.deepEqual(parseSize(' 1280x720 '), { width: 1280, height: 720 });
  });

  test('rejects sizes in another format', () => {
    assert.throws(() => parseSize('1440*900'), /1440x900/);
  });

  test('splits and trims lists, drops empty entries', () => {
    assert.deepEqual(list(' home, asset/specs ,,advisor/chat '), ['home', 'asset/specs', 'advisor/chat']);
    assert.deepEqual(list(undefined), []);
  });
});

describe('shotName', () => {
  test('turns deep links into file names', () => {
    assert.equal(shotName('home'), 'home');
    assert.equal(shotName('#guides/ka0Pr005'), 'guides_ka0pr005');
    assert.equal(shotName('#/advisor/chat'), 'advisor_chat');
    assert.equal(shotName(''), 'start');
  });
});

describe('overlaps', () => {
  const phone = { x: 500, y: 60, width: 393, height: 852 };

  test('finds boxes that share an area', () => {
    assert.equal(overlaps(phone, { x: 32, y: 1040, width: 600, height: 40 }), false);
    assert.equal(overlaps(phone, { x: 32, y: 880, width: 600, height: 40 }), true);
  });

  test('touching edges and a missing box are not an overlap', () => {
    assert.equal(overlaps(phone, { x: 893, y: 60, width: 420, height: 852 }), false);
    assert.equal(overlaps(phone, null), false);
  });
});

describe('withDevice', () => {
  test('adds the device as a query parameter and keeps the hash', () => {
    assert.equal(withDevice('http://localhost:5173/#home', 'tablet'), 'http://localhost:5173/?device=tablet#home');
    assert.equal(withDevice('http://localhost:5173/?lang=de', 'web'), 'http://localhost:5173/?lang=de&device=web');
  });

  test('replaces a device already in the URL and leaves it alone without one', () => {
    assert.equal(withDevice('http://localhost:5173/?device=phone', 'web'), 'http://localhost:5173/?device=web');
    assert.equal(withDevice('http://localhost:5173/', null), 'http://localhost:5173/');
  });
});

describe('layoutFindings', () => {
  const size = { width: 1700, height: 940 };

  test('reports a header on top of the device - the fixed-position bug', () => {
    const found = layoutFindings(size, {
      header: { x: 32, y: 876, width: 560, height: 40 },
      device: { x: 419, y: 44, width: 393, height: 852 },
      panel: { x: 860, y: 44, width: 420, height: 852 }
    });
    assert.deepEqual(found, ['1700x940: the header overlaps the device']);
  });

  test('reports a device that does not fit the window - the transform bug', () => {
    const found = layoutFindings(
      { width: 1280, height: 720 },
      { header: { x: 28, y: 20, width: 1224, height: 40 }, device: { x: 300, y: 70, width: 393, height: 852 } }
    );
    assert.deepEqual(found, ['1280x720: the device does not fit the window']);
  });

  test('reports a wide device running into the data panel', () => {
    const found = layoutFindings(
      { width: 1920, height: 1080 },
      {
        header: { x: 28, y: 20, width: 1864, height: 40 },
        device: { x: 40, y: 80, width: 1280, height: 820 },
        panel: { x: 1200, y: 80, width: 420, height: 820 }
      }
    );
    assert.deepEqual(found, ['1920x1080: the device overlaps the data panel']);
  });

  test('a clean layout has no findings', () => {
    assert.deepEqual(
      layoutFindings(size, {
        header: { x: 28, y: 20, width: 1644, height: 40 },
        device: { x: 419, y: 76, width: 393, height: 852 },
        panel: { x: 860, y: 76, width: 420, height: 852 }
      }),
      []
    );
  });
});

describe('validateStep', () => {
  test('accepts every action', () => {
    for (const step of [
      { goto: 'home' },
      { click: 'Accept' },
      { click: ['Turn on Face ID', 'Create a passkey'] },
      { type: { selector: 'input', text: 'hi' } },
      { wait: 500 },
      { expect: 'Welcome' },
      { shot: 'home' }
    ])
      assert.equal(validateStep(step, 0), null);
  });

  test('names the step and the problem', () => {
    assert.match(validateStep({ press: 'Enter' }, 2), /^step 3: needs one of/);
    assert.match(validateStep({ type: 'hello' }, 0), /type needs \{ selector, text \}/);
    assert.match(validateStep({ wait: 'soon' }, 0), /wait needs milliseconds/);
    assert.match(validateStep({ click: [] }, 0), /click needs a text or a list/);
  });
});

describe('previewHtml', () => {
  test('lays out title, logo, phones and captions', () => {
    const html = previewHtml({
      title: 'Acme · Owner App',
      subtitle: 'Clickable prototype',
      logo: '<svg id="logo"></svg>',
      images: ['file:///a.png', 'file:///b.png'],
      captions: ['Home', 'Chat']
    });
    assert.match(html, /<h1>Acme · Owner App<\/h1>/);
    assert.match(html, /<p>Clickable prototype<\/p>/);
    assert.match(html, /<svg id="logo"><\/svg>/);
    assert.equal((html.match(/<figure>/g) ?? []).length, 2);
    assert.match(html, /<figcaption>Chat<\/figcaption>/);
  });

  test('rounds the crops to the device', () => {
    assert.match(previewHtml({ title: 'T', images: ['x.png'] }), /round 68px/);
    assert.match(
      previewHtml({ title: 'T', images: ['x.png'], radius: 16, phoneHeight: 760 }),
      /height:760px.*round 16px/
    );
  });

  test('escapes text and leaves out what is not given', () => {
    const html = previewHtml({ title: 'R&D <Lab>', images: ['x.png'] });
    assert.match(html, /<h1>R&amp;D &lt;Lab&gt;<\/h1>/);
    assert.doesNotMatch(html, /class="logo"/);
    assert.doesNotMatch(html, /<figcaption>/);
  });
});
