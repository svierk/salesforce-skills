// Tests the Story Smith's check script without a browser: argument parsing,
// views and deep-link file names, story URLs for the dev server and the export
// file, the landing, page, walk and print findings and the preview page. The
// import itself proves the script loads without Chrome, which it only needs
// once it looks at a story.

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  chapterFindings,
  list,
  pageFindings,
  parseArgs,
  parseSize,
  parseView,
  previewHtml,
  printFindings,
  shotName,
  viewUrl,
  walkFindings
} from '../../plugins/story-smith/skills/salesforce-story-smith/scripts/story-check.mjs';

describe('parseArgs, parseSize and list', () => {
  test('reads the command, values and bare flags', () => {
    const a = parseArgs(['shots', '--url', 'http://localhost:5173', '--stories', 'pov,training', '--reduced']);
    assert.deepEqual(a._, ['shots']);
    assert.equal(a.stories, 'pov,training');
    assert.equal(a.reduced, true);
  });

  test('parses window sizes and lists', () => {
    assert.deepEqual(parseSize('390x844'), { width: 390, height: 844 });
    assert.throws(() => parseSize('390 x 844'), /1440x900/);
    assert.deepEqual(list(' en, de ,,'), ['en', 'de']);
    assert.deepEqual(list(undefined), []);
  });
});

describe('shotName and parseView', () => {
  test('turns deep links into file names', () => {
    assert.equal(shotName('larkspur-pov/case'), 'larkspur-pov_case');
    assert.equal(shotName('#devops-basics'), 'devops-basics');
    assert.equal(shotName(''), 'home');
  });

  test('splits a view into its deep link and an optional selector', () => {
    assert.deepEqual(parseView('larkspur-pov/case@.calc'), { hash: 'larkspur-pov/case', selector: '.calc' });
    assert.deepEqual(parseView('#larkspur-pov'), { hash: 'larkspur-pov', selector: '' });
    assert.deepEqual(parseView('pov@ section#case .calc '), { hash: 'pov', selector: 'section#case .calc' });
  });
});

describe('viewUrl', () => {
  test('adds the language, a reload stamp and the deep link', () => {
    assert.equal(
      viewUrl('http://localhost:5173/', 'larkspur-pov/case', { lang: 'de' }, 1),
      'http://localhost:5173/?lang=de&r=1#larkspur-pov/case'
    );
  });

  test('keeps a file URL and its path, replaces an old hash', () => {
    assert.equal(
      viewUrl('file:///Users/me/story/export/story.html#old', 'pov', { lang: 'en' }, 7),
      'file:///Users/me/story/export/story.html?lang=en&r=7#pov'
    );
  });

  test('writes a bare flag for print and leaves out what is not set', () => {
    assert.equal(
      viewUrl('http://localhost:5173/?x=1', 'pov', { print: true, lang: undefined, reduced: false }, 2),
      'http://localhost:5173/?x=1&print&r=2#pov'
    );
    assert.equal(viewUrl('http://localhost:5173/', '', {}, 3), 'http://localhost:5173/?r=3');
  });
});

describe('chapterFindings', () => {
  const landed = {
    section: { top: 0, bottom: 900 },
    title: { top: 140, bottom: 200 },
    navBottom: 110,
    height: 900,
    atBottom: false
  };

  test('a chapter at the top with its title below the navigation has no findings', () => {
    assert.deepEqual(chapterFindings('#pov/case', landed), []);
  });

  test('reports a deep link that stopped short - the late font or late chapters', () => {
    assert.deepEqual(
      chapterFindings('#pov/case', {
        ...landed,
        section: { top: 620, bottom: 1500 },
        title: { top: 760, bottom: 820 }
      }),
      ['#pov/case: the chapter starts 620px below the top of the window']
    );
  });

  test('reports a title under the sticky navigation and one below the window', () => {
    assert.deepEqual(chapterFindings('#a', { ...landed, title: { top: 40, bottom: 90 } }), [
      '#a: the chapter title hides under the navigation'
    ]);
    assert.deepEqual(
      chapterFindings('#b', { ...landed, section: { top: -300, bottom: 600 }, title: { top: 950, bottom: 990 } }),
      ['#b: the chapter starts 300px above the top of the window', '#b: the chapter title is below the window']
    );
  });

  test('the last chapter of a short page may stop below the top', () => {
    assert.deepEqual(
      chapterFindings('#pov/next', { ...landed, section: { top: 400, bottom: 900 }, atBottom: true }),
      []
    );
  });

  test('a chapter id that is not on the page', () => {
    assert.deepEqual(chapterFindings('#pov/typo', { ...landed, section: null }), [
      '#pov/typo: no chapter with this id on the page'
    ]);
  });
});

describe('pageFindings, walkFindings and printFindings', () => {
  test('page findings: overflow, broken images, errors', () => {
    assert.deepEqual(
      pageFindings('#pov', { overflowX: 192, broken: ['images/team.jpg'], errors: ['console error: boom'] }),
      [
        '#pov: the page scrolls 192px sideways',
        '#pov: image did not load - images/team.jpg',
        '#pov: console error: boom'
      ]
    );
    assert.deepEqual(pageFindings('#pov', { overflowX: 0, broken: [], errors: [] }), []);
  });

  test('walk findings name the blocks that never revealed', () => {
    assert.deepEqual(walkFindings('#pov walk', { neverRevealed: 2, examples: ['.calc "Releases"', '.steps'] }), [
      '#pov walk: 2 block(s) never revealed while scrolling - .calc "Releases" · .steps'
    ]);
    assert.deepEqual(walkFindings('#pov walk', { neverRevealed: 0, examples: [] }), []);
  });

  test('print findings: hidden blocks, a layout wider than A4, errors', () => {
    assert.deepEqual(
      printFindings('[en print] #pov', { hidden: 1, examples: ['.quiz'], overflowX: 40, errors: ['page error: x'] }),
      [
        '[en print] #pov: 1 block(s) still hidden in print - .quiz',
        '[en print] #pov: the print layout is 40px wider than A4',
        '[en print] #pov: page error: x'
      ]
    );
  });
});

describe('previewHtml', () => {
  test('lays out title, logo, crops and captions', () => {
    const html = previewHtml({
      title: 'Acme · Point of view',
      subtitle: 'Interactive story',
      logo: '<svg id="logo"></svg>',
      images: ['file:///a.png', 'file:///b.png', 'file:///c.png'],
      captions: ['Hero', 'Business case', 'Roadmap']
    });
    assert.match(html, /<h1>Acme · Point of view<\/h1>/);
    assert.match(html, /<svg id="logo"><\/svg>/);
    assert.equal((html.match(/<figure>/g) ?? []).length, 3);
    assert.match(html, /<figcaption>Roadmap<\/figcaption>/);
  });

  test('shares the width between the crops', () => {
    assert.match(previewHtml({ title: 'T', images: ['a', 'b', 'c'], width: 2400 }), /max-width:720px/);
    assert.match(
      previewHtml({ title: 'T', images: ['a'], width: 2400, height: 600 }),
      /max-height:600px;max-width:2240px/
    );
  });

  test('escapes text and leaves out what is not given', () => {
    const html = previewHtml({ title: 'R&D <Lab>', images: ['x.png'] });
    assert.match(html, /<h1>R&amp;D &lt;Lab&gt;<\/h1>/);
    assert.doesNotMatch(html, /class="logo"/);
    assert.doesNotMatch(html, /<figcaption>/);
  });
});
