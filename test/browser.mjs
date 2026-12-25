import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname} from 'node:path';
import {mechanisms} from '../data/mechanisms.mjs';
import {quizData} from '../data/quiz.mjs';
import {startBrowser} from './browser-driver.mjs';

const dist = new URL('../dist/', import.meta.url);
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webp': 'image/webp',
};

// Use the same subdirectory layout as GitHub Pages to catch broken asset imports.
const prefix = '/organic-reaction-atlas/';
let useAccountFixture = false;
const events = new Map();
const rounds = new Map();

async function syncFixture(resource, request) {
  if (request.method === 'POST') {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const value = JSON.parse(Buffer.concat(chunks).toString());
    if (resource === 'rounds') rounds.set(value.exam, value);
    else for (const event of value) events.set(event.version, event);
    return true;
  }
  if (resource === 'rounds') return [...rounds.values()];
  const attempts = new Map();
  for (const event of [...events.values()].sort((a, b) => a.updatedAt - b.updatedAt)) {
    const previous = attempts.get(event.id);
    attempts.set(event.id, {...event, count: event.count + (previous?.count ?? 0),
      lastMiss: event.lastMiss ?? previous?.lastMiss ?? null});
  }
  return [...attempts.values()];
}

const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  try {
    if (!path.startsWith(prefix)) throw new Error('Unknown directory');
    if (useAccountFixture && path.startsWith(prefix + '__test-account/')) {
      const result = await syncFixture(path.split('/').at(-1), request);
      response.writeHead(200, {'Content-Type': 'application/json'}).end(JSON.stringify(result));
      return;
    }
    const useMock = useAccountFixture && path === prefix + 'sync/account.mjs' && request.url.includes('?v=');
    const relative = path.slice(prefix.length) + (path.endsWith('/') ? 'index.html' : '');
    const file = useMock ? new URL('./account-fixture.mjs', import.meta.url)
      : new URL(relative, dist);
    if (!useMock && !file.pathname.startsWith(dist.pathname)) throw new Error('Unknown file');
    const content = await readFile(file);
    response.writeHead(200, {'Content-Type': types[extname(file.pathname)] ?? 'application/octet-stream'});
    response.end(content);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});
const base = `http://127.0.0.1:${server.address().port}${prefix}`;
let browser;
try {
  browser = await startBrowser();
  const desktop = await browser.openPage();
  await desktop.navigate(base + '#route?from=ket&to=croton');
  assert.match(await desktop.text('#route-result'), /Propanone.*Diacetone alcohol.*Mesityl oxide/s);
  await desktop.click('#route-result .flow-edge');
  assert.match(await desktop.text('#dialog-title'), /Aldol addition/);
  await desktop.waitFor("document.querySelector('[data-bookmark]:enabled')");
  await desktop.click('[data-bookmark]');
  await desktop.waitFor("document.querySelector('[data-bookmark][aria-pressed=true]')");
  await desktop.set('#reaction-detail textarea', 'Check the propanone intermediate');
  await desktop.click('[data-save-note]');
  await desktop.waitFor("document.querySelector('#reaction-detail .revision-status').textContent.includes('saved')");
  await desktop.click('#reaction-detail [data-close]');
  await desktop.navigate(base + '?reload=reviews#review');
  await desktop.waitFor("document.querySelector('#review-list').textContent.includes('Check the propanone intermediate')");
  await desktop.navigate(base + '?reload=routes#route?from=halo&to=alkene');
  assert.match(await desktop.text('#route-result'), /Primary haloalkane.*Terminal alkene/s);
  assert.deepEqual(await desktop.evaluate("[...document.querySelectorAll('#route-result .flow-node img')].map(img => img.alt.split(' · ')[0])"),
    ['R–CH2–X', 'R–CH=CH2']);
  await desktop.click('#route-result .flow-edge');
  assert.match(await desktop.text('#dialog-body'), /terminal alkene/i);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .scheme img.skeletal').length"), 2);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .mechanism-card').length"), 2);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .mechanism-draft').length"), 0);
  await desktop.click('#dialog-body [data-mechanism="e2"] > summary');
  await desktop.waitFor("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-light').naturalWidth > 0");
  assert(await desktop.evaluate("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-light').getBoundingClientRect().width > 0"));
  await desktop.click('#reaction-detail [data-close]');

  await desktop.navigate(base + '?reload=map#map');
  await desktop.waitFor("document.querySelector('.network-edge-label:not([hidden])') && !document.querySelector('#account-testing').disabled");
  await desktop.click('.network-edge-label:not([hidden])');
  assert.match(await desktop.text('#dialog-body'), /NCERT/);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.click('#account-testing');
  assert.match(await desktop.text('#account-title'), /Sign up for Atlas testing/);
  await desktop.click('#account-close');

  await desktop.click('#tab-named');
  await desktop.set('#named-search', 'clemmensen');
  assert.match(await desktop.text('#view-named'), /Clemmensen/);
  await desktop.click('#tab-tests');
  await desktop.set('#tests-search', 'benzaldehyde');
  const benzaldehydeTests = await desktop.evaluate("[...document.querySelectorAll('#tests-result h3')].map(card => card.textContent)");
  assert(benzaldehydeTests.includes('Tollens’ test'));
  assert(benzaldehydeTests.includes('2,4-DNPH test'));
  await desktop.set('#tests-search', 'benzaldehyde Brady');
  assert.deepEqual(await desktop.evaluate("[...document.querySelectorAll('#tests-result h3')].map(card => card.textContent)"), ['2,4-DNPH test']);
  await desktop.set('#tests-search', 'phenol and aniline');
  assert.match(await desktop.text('#test-pair-result'), /does not distinguish this pair/);
  assert.match(await desktop.text('#test-pair-result .test-pair-observations'), /Phenol.*Aniline/s);
  await desktop.set('#tests-search', 'ethanol and methanol');
  assert.match(await desktop.text('#test-pair-result'), /No side-by-side comparison/);
  assert.match(await desktop.text('#test-pair-result'), /Ethanol.*Iodoform test/s);
  await desktop.click('[data-test-compound="Ethanol"]');
  assert.match(await desktop.text('#tests-result'), /Iodoform test/);
  assert(await desktop.evaluate("!document.querySelector('#tests-result').hidden"));

  await desktop.click('#tab-named');
  await desktop.click('[data-compare=carbonyl]');
  assert.match(await desktop.text('#dialog-body'), /Clemmensen reduction.*Acidic medium.*Wolff–Kishner reduction.*Basic medium/s);
  const method = '#dialog-body [data-compare-reaction]';
  const firstMethod = await desktop.evaluate("document.querySelector('" + method + "').dataset.compareReaction");
  await desktop.click(method);
  assert.match(await desktop.text('#dialog-title'), /Clemmensen reduction/);
  assert(await desktop.evaluate("!!document.querySelector('#dialog-body [data-bookmark]')"));
  await desktop.click('[data-compare-back]');
  assert.equal(await desktop.text('#dialog-title'), 'Clemmensen vs. Wolff–Kishner');
  assert.equal(await desktop.evaluate('document.activeElement.dataset.compareReaction'), firstMethod);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.click('#tab-mechanisms');
  assert.equal(await desktop.evaluate('location.hash'), '#mechanisms');
  assert.deepEqual(await desktop.evaluate("Array.from(document.querySelectorAll('#mechanism-list .mechanism-card'), card => card.dataset.mechanism)"),
    mechanisms.filter(({approved}) => approved).map(({id}) => id));
  await desktop.set('#mechanism-search', 'NaBH4');
  const visibleMechanisms = () => desktop.evaluate("[...document.querySelectorAll('#mechanism-list .mechanism-card:not([hidden])')].map(card => card.dataset.mechanism)");
  const reductionIds = await visibleMechanisms();
  assert(reductionIds.includes('aldehyde-reduction'));
  assert(reductionIds.includes('ketone-reduction'));
  await desktop.set('#mechanism-chapter', '9', 'change');
  assert(!(await visibleMechanisms()).includes('ketone-reduction'));
  await desktop.set('#mechanism-search', 'nonsense mechanism');
  assert.equal((await visibleMechanisms()).length, 0);
  assert.match(await desktop.text('#mechanism-list .empty:not([hidden])'), /No mechanisms match/);
  await desktop.set('#mechanism-chapter', '', 'change');
  await desktop.set('#mechanism-search', '');
  const aldolCard = '#mechanism-list [data-mechanism="aldol"]';
  await desktop.click(aldolCard + ' > summary');
  assert.equal(await desktop.evaluate('location.hash'), '#mechanisms?card=aldol');
  await desktop.navigate(base + '?reload=mechanism#mechanisms?card=aldol');
  assert(await desktop.evaluate("document.querySelector('#mechanism-list [data-mechanism=aldol]').open"));
  assert.equal(await desktop.evaluate("document.querySelector('#mechanism-list [data-mechanism=aldol] .mechanism-guide-link').getAttribute('href')"), './mechanisms/#aldol');
  await desktop.waitFor("document.querySelector('#mechanism-list [data-mechanism=aldol] .mechanism-light').naturalWidth > 0");
  await desktop.click(aldolCard + ' .mechanism-text > summary');
  assert.match(await desktop.text(aldolCard + ' .mechanism-text'), /enolate/);
  assert.match(await desktop.text(aldolCard + ' small'), /NCERT.*OpenStax/);
  await desktop.click('#view-mechanisms a[href="./mechanisms/"]');
  await desktop.waitFor("location.pathname.endsWith('/mechanisms/') && document.readyState === 'complete' && document.querySelector('main #aldol')");
  assert.equal(await desktop.evaluate('document.querySelectorAll("main article").length'), mechanisms.filter(({approved}) => approved).length);
  assert.match(await desktop.text('main #aldol'), /enolate/);
  await desktop.click('.guide-action');
  await desktop.waitFor("document.querySelector('#tab-mechanisms')?.getAttribute('aria-selected') === 'true'");

  await desktop.navigate(base + '#index');
  await desktop.set('#reaction-search', 'sodium borohydride');
  assert.match(await desktop.text('#index-count'), /entries/);
  await desktop.navigate(base + '#compounds?compound=benzaldehyde&mode=making');
  assert.equal(await desktop.evaluate("document.querySelector('#study-compound').value"), 'benzaldehyde');
  assert.equal(await desktop.evaluate("document.querySelector('[data-study-mode=making]').getAttribute('aria-pressed')"), 'true');
  assert.match(await desktop.text('#study-result'), /Benzaldehyde/);
  await desktop.navigate(base + '#compounds?compound=acetylchloride');
  const coReactantRow = '#study-result tr:has([data-reaction="96"])';
  assert.match(await desktop.text(coReactantRow + ' [data-slot=from]'), /Ethanoyl chloride/);
  assert.match(await desktop.text(coReactantRow + ' [data-column=Reagents]'), /With Benzene/);
  assert.match(await desktop.text(coReactantRow + ' [data-slot=to]'), /Acetophenone/);
  await desktop.click(coReactantRow + ' [data-reaction]');
  assert.equal(await desktop.text('#dialog-body .scheme-molecule .scheme-name'), 'Ethanoyl chloride');
  assert.match(await desktop.text('#dialog-body .scheme .route-partner'), /With Benzene/);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.navigate(base + '#compounds?compound=acetophenone&mode=making');
  assert.equal(await desktop.evaluate("Array.from(document.querySelectorAll('#study-result [data-reaction]')).filter(button => button.dataset.reaction === '96').length"), 1);
  await desktop.navigate(base + '#route?from=acetic&to=acetophenone');
  assert.match(await desktop.text('#route-result .flow'), /Ethanoic acid.*Ethanoyl chloride.*Benzene.*Acetophenone/s);
  await desktop.click('.route-options summary');
  assert.match(await desktop.text('.route-comparison'), /Ethanoic anhydride.*Benzene/s);
  assert.equal(await desktop.evaluate("getComputedStyle(document.querySelector('.route-diagram')).display"), 'none');
  assert.equal(await desktop.evaluate("document.querySelector('.route-options').closest('#route-result').id"), 'route-result');
  await desktop.waitFor("new URLSearchParams(location.hash.split('?')[1]).get('compare') === '1'");
  await desktop.click('.route-comparison-step[data-reaction="96"]');
  assert.equal(await desktop.text('#dialog-body .scheme-molecule .scheme-name'), 'Ethanoyl chloride');
  await desktop.click('#reaction-detail [data-close]');
  await desktop.click('.route-comparison-step[data-reaction="422"]');
  assert(await desktop.evaluate("document.querySelector('#reaction-detail').open"));
  assert.match(await desktop.text('#dialog-title'), /Friedel–Crafts acylation with ethanoic anhydride/);
  assert.match(await desktop.text('#dialog-body .scheme'), /With Benzene/);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.click('.route-options summary');
  await desktop.waitFor("!new URLSearchParams(location.hash.split('?')[1]).has('compare')");
  await desktop.click('#route-result .flow-node[data-group="acetylchloride"]');
  assert.equal(await desktop.evaluate('location.hash'), '#compounds?compound=acetylchloride');
  assert.match(await desktop.text(coReactantRow), /Acetophenone/);
  await desktop.navigate(base + '#route?from=ethanamine&to=etoh');
  const routeWarning = await desktop.text('#route-result .route-caution');
  assert.match(routeWarning, /mixtures/);
  await desktop.click('#route-result .flow-edge');
  assert.equal(await desktop.text('#dialog-body .route-caution'), routeWarning);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.navigate(base + '#compounds?compound=ethanamine');
  await desktop.click('#study-result [data-reaction="227"]');
  assert.equal(await desktop.text('#dialog-body .route-caution'), routeWarning);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.navigate(base + '#review');
  assert.match(await desktop.text('[data-review-filter=saved]'), /Bookmarks \(1\)/);
  assert.match(await desktop.text('[data-review-filter=notes]'), /With notes \(1\)/);

  const phone = await browser.openPage({width: 390, height: 844, mobile: true});
  await phone.navigate(base + '#quiz');
  await phone.waitFor("document.querySelector('#quiz-pool').textContent.includes('available')");
  await phone.click('#theme-toggle');
  assert.equal(await phone.evaluate('document.documentElement.dataset.theme'), 'dark');
  await phone.navigate(base + '#route?from=phenylmgbr&to=diphenylmethanol');
  await phone.click('#route-result .flow-edge');
  assert.equal(await phone.text('#dialog-body .scheme-molecule .scheme-name'), 'Phenylmagnesium bromide');
  assert.match(await phone.text('#dialog-body .scheme .route-partner'), /With Benzaldehyde/);
  await phone.click('#reaction-detail [data-close]');
  const comparisonHash = '#route?from=acetic&to=acetophenone&compare=1';
  await phone.navigate(base + comparisonHash);
  assert(await phone.evaluate("document.querySelector('.route-options').open"));
  await phone.navigate(base + '?reload=route-comparison' + comparisonHash);
  assert(await phone.evaluate("document.querySelector('.route-options').open"));
  assert.match(await phone.text('.route-comparison'), /Ethanoic anhydride/);
  await phone.navigate(base + '#tests');
  await phone.click('#test-comparison summary');
  await phone.set('#test-pair', '8', 'change');
  const pairHash = '#tests?pair=phenol-vs-aniline';
  assert.equal(await phone.evaluate('location.hash'), pairHash);
  await phone.navigate(base + '?reload=pair' + pairHash);
  assert(await phone.evaluate("document.querySelector('#test-comparison').open"));
  assert.match(await phone.text('#test-pair-result'), /Phenol.*Aniline.*does not distinguish/s);
  await phone.set('#tests-group', 'Amines', 'change');
  const filteredPairHash = pairHash + '&group=Amines';
  assert.equal(await phone.evaluate('location.hash'), filteredPairHash);
  await phone.navigate(base + '?reload=filtered-pair' + filteredPairHash);
  assert.equal(await phone.evaluate("document.querySelector('#test-pair').value"), '8');
  assert(await phone.evaluate("document.querySelector('#test-search-field').hidden"));
  await phone.click('#test-comparison > summary');
  assert(await phone.evaluate("document.querySelector('#test-selected-pair').getClientRects().length > 0"));
  await phone.click('#test-comparison > summary');
  assert.equal(await phone.text('#test-pair-result h3'), 'Carbylamine test');
  assert(await phone.evaluate("document.querySelectorAll('#test-pair-result h3').length === 1"));
  await phone.set('#tests-group', 'Alcohols', 'change');
  assert.equal(await phone.evaluate("document.querySelector('#test-pair').value"), '8');
  assert.match(await phone.text('#test-pair-result'), /No tests in this class for the selected pair/);
  assert(await phone.evaluate("document.querySelector('#tests-result').hidden"));
  await phone.click('#test-clear-comparison');
  assert.equal(await phone.evaluate('location.hash'), '#tests?group=Alcohols');
  assert(await phone.evaluate("!document.querySelector('#test-search-field').hidden && !document.querySelector('#tests-result').hidden"));
  assert(await phone.evaluate("document.querySelector('#test-clear-comparison').hidden"));
  await phone.set('#tests-group', '', 'change');
  await phone.set('#tests-search', 'aniline and phenol');
  const typedPairHash = await phone.evaluate('location.hash');
  assert.equal(typedPairHash, '#tests?q=aniline+and+phenol');
  await phone.navigate(base + '?reload=typed-pair' + typedPairHash);
  assert.match(await phone.text('#test-pair-result'), /Phenol.*Aniline.*does not distinguish/s);
  await phone.click('#test-clear-comparison');
  assert.equal(await phone.evaluate('location.hash'), '#tests');
  assert.equal(await phone.evaluate("document.querySelector('#tests-search').value"), '');
  await phone.navigate(base + '#compounds?mode=reagent&reagent=PCC');
  assert.match(await phone.text('#study-result'), /Uses of PCC/);
  assert(await phone.evaluate("document.querySelector('#study-inputs').hidden && document.querySelector('#study-reagent').getClientRects().length > 0"));
  assert(await phone.evaluate("document.querySelector('#study-filters > summary').getClientRects().length === 0"));
  await phone.click('[data-study-mode=starting]');
  assert(await phone.evaluate("!document.querySelector('#study-inputs').hidden && document.querySelector('#study-filters > summary').getClientRects().length > 0"));
  assert.equal(await phone.evaluate("document.querySelector('#study-reagent').value"), '');
  assert(!new URLSearchParams((await phone.evaluate('location.hash')).split('?')[1]).has('reagent'));
  await phone.set('#study-search', 'acetone');
  await phone.set('#study-reagent', 'NaBH4');
  assert.match(await phone.text('#study-result'), /Propanone.*Ketone reduction/s);
  await phone.click('[data-study-mode=reagent]');
  assert.equal(await phone.evaluate("document.querySelector('#study-reagent').value"), 'PCC');
  assert.match(await phone.text('#study-result'), /Uses of PCC/);
  await phone.click('[data-study-mode=starting]');
  assert.equal(await phone.evaluate("document.querySelector('#study-compound').value"), 'acetone');
  assert.equal(await phone.evaluate("document.querySelector('#study-reagent').value"), 'NaBH4');
  await phone.navigate(base + '#mechanisms');
  assert.equal(await phone.evaluate("document.querySelector('#tab-mechanisms').getAttribute('aria-selected')"), 'true');
  for (const [formula, ...names] of [
    ['SN2', 'SN 2', 'S N₂'],
    ['E2', 'E 2', 'E₂'],
    ['NaBH₄', 'sodium borohydride'],
    ['LiAlH₄', 'lithium aluminium hydride', 'lithium aluminum hydride'],
  ]) {
    const visibleCards = () => phone.evaluate("[...document.querySelectorAll('#mechanism-list .mechanism-card:not([hidden])')].map(card => card.dataset.mechanism)");
    await phone.set('#mechanism-search', formula);
    const expected = await visibleCards();
    assert(expected.length > 0);
    for (const name of names) {
      await phone.set('#mechanism-search', name);
      assert.deepEqual(await visibleCards(), expected);
    }
  }
  await phone.set('#mechanism-search', '');
  await phone.evaluate('window.scrollTo(0, 500)');
  assert(await phone.evaluate("document.querySelector('.toolbar').offsetHeight <= 60"));
  assert(await phone.evaluate("document.querySelector('.toolbar').getBoundingClientRect().top <= 1"));
  await phone.click('#mobile-study-toggle');
  assert.equal(await phone.evaluate("document.querySelector('#mobile-study-toggle').getAttribute('aria-expanded')"), 'true');
  assert(await phone.evaluate("document.querySelector('#tab-tests').getClientRects().length > 0"));
  await phone.click('#tab-tests');
  assert.equal(await phone.evaluate("document.querySelector('#mobile-study-toggle').getAttribute('aria-expanded')"), 'false');
  assert.match(await phone.text('#mobile-study-current'), /Identification tests/);
  await phone.navigate(base + '#mechanisms');
  await phone.evaluate("window.scrollTo({top:1500,behavior:'instant'})");
  assert(await phone.evaluate('scrollY > 1100'));
  await phone.click('#mobile-study-toggle');
  await phone.click('#tab-named');
  assert(await phone.evaluate(`(() => {
    const heading = document.querySelector('#view-named .section-head').getBoundingClientRect();
    const toolbar = document.querySelector('.toolbar').getBoundingClientRect();
    return heading.top >= toolbar.bottom && heading.bottom < innerHeight;
  })()`));
  await phone.evaluate("window.scrollTo({top:0,behavior:'instant'})");
  await phone.click('#mobile-study-toggle');
  await phone.click('#tab-quiz');
  assert.equal(await phone.evaluate('scrollY'), 0);
  await phone.navigate(base + '#mechanisms');
  await phone.evaluate("document.querySelector('#mechanism-list [data-mechanism=e2] > summary').scrollIntoView({block:'center'})");
  await phone.click('#mechanism-list [data-mechanism="e2"] > summary');
  await phone.waitFor("document.querySelector('#mechanism-list [data-mechanism=e2] .mechanism-dark').naturalWidth > 0");
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await phone.click('#mechanism-list [data-mechanism="e2"] .mechanism-enlarge');
  await phone.waitFor("document.querySelector('#mechanism-viewer').open && document.querySelector('#mechanism-viewer-image').naturalWidth > 0");
  assert(await phone.evaluate("document.querySelector('#mechanism-viewer-image').src.endsWith('e2-dark.webp')"));
  assert(await phone.evaluate("document.querySelector('#mechanism-viewer-scroll').scrollWidth > document.querySelector('#mechanism-viewer-scroll').clientWidth"));
  await phone.click('#mechanism-viewer-fit');
  assert(await phone.evaluate("document.querySelector('#mechanism-viewer-scroll').scrollWidth <= document.querySelector('#mechanism-viewer-scroll').clientWidth"));
  await phone.click('#mechanism-viewer-close');
  await phone.navigate(base + '?reload=finder#map');
  await phone.click('#map-directory > summary');
  const hiddenProduct = '#compound-list [data-study=making][data-compound=propanone_oxime]';
  assert(await phone.evaluate("!document.querySelector('" + hiddenProduct + "')"));
  await phone.set('#compound-search', 'acetone');
  await phone.click('#compound-list [data-group=acetone]');
  assert.match(await phone.text('#network-selection .selection-title'), /Propanone reactions/);
  assert(await phone.evaluate(`(() => {
    const selection = document.querySelector('#network-selection').getBoundingClientRect();
    return document.querySelector('#path-overview').hidden &&
      selection.top >= document.querySelector('.toolbar').getBoundingClientRect().bottom &&
      selection.bottom <= innerHeight;
  })()`), 'The compound selection must land within the phone viewport');
  await phone.set('#compound-search', 'Propanone oxime');
  assert.match(await phone.text(hiddenProduct), /Propanone oxime.*Ways to make it/s);
  await phone.click(hiddenProduct);
  assert.equal(await phone.evaluate('location.hash'), '#compounds?compound=propanone_oxime&mode=making');
  assert.match(await phone.text('#study-result'), /Oxime formation/);
  await phone.navigate(base + '?reload=route-recovery#route?from=acetone&to=phenol');
  await phone.click('#route-result .diagram-empty [data-group=acetone]');
  assert.match(await phone.text('#network-selection .selection-title'), /Propanone reactions/);
  assert(await phone.evaluate("document.querySelector('#network-selection').getClientRects().length > 0"));

  for (const [id, name] of [[9, 'Finkelstein reaction'], [104, 'Wolff–Kishner reduction']]) {
    await phone.navigate(base + '#index');
    await phone.set('#reaction-search', name);
    await phone.click(`#reagent-list [data-reaction="${id}"]`);
    await phone.click('[data-show-reaction]');
    await phone.waitFor(`document.querySelector('#network-edge-labels [aria-pressed=true][data-reaction="${id}"]:not([hidden])')`);
    assert.equal(await phone.text('#map-reaction-focus .map-focus-reaction strong'), name + ' ↗');
    const bounds = await phone.evaluate(`(() => {
      const highlight = document.querySelector('#map-reaction-focus').getBoundingClientRect();
      const arrow = document.querySelector('#network-edge-labels [aria-pressed=true]:not([hidden])').getBoundingClientRect();
      const toolbar = document.querySelector('.toolbar').getBoundingClientRect();
      return {highlightTop:highlight.top, highlightBottom:highlight.bottom, arrowTop:arrow.top,
        arrowBottom:arrow.bottom, toolbarBottom:toolbar.bottom, height:innerHeight};
    })()`);
    assert(bounds.highlightTop >= bounds.toolbarBottom && bounds.arrowTop >= bounds.highlightBottom &&
      bounds.arrowBottom <= bounds.height, `Map highlight for reaction ${id} is out of view: ${JSON.stringify(bounds)}`);
    await phone.click('#map-reaction-focus .map-focus-reaction');
    assert.equal(await phone.text('#dialog-title'), name);
    await phone.click('#reaction-detail [data-close]');
  }
  await phone.navigate(base + '#route?from=halo&to=alkene');
  await phone.click('#route-from-picker');
  await phone.set('#route-picker-search', 'acetone');
  assert.equal(await phone.evaluate("document.querySelector('#route-picker-options button').dataset.pickCompound"), 'acetone');
  await phone.set('#route-picker-search', 'CH3COCH3');
  await phone.click('#route-picker-options [data-pick-compound=acetone]');
  assert.equal(await phone.text('#route-from-value'), 'Propanone');
  await phone.click('#route-to-picker');
  await phone.click('[data-route-category=classes]');
  await phone.set('#route-picker-search', 'ketone');
  assert(await phone.evaluate("document.querySelector('#route-picker-options [data-pick-compound=ket]') !== null"));
  assert(await phone.evaluate("!document.querySelector('#route-picker-options [data-pick-compound=iodoform]')"));
  await phone.click('[data-route-category=products]');
  assert.deepEqual(await phone.evaluate("[...document.querySelectorAll('#route-picker-options [data-pick-compound]')].map(button => button.dataset.pickCompound)"), ['iodoform']);
  await phone.set('#route-picker-search', 'Cannizzaro');
  assert.deepEqual(await phone.evaluate("[...document.querySelectorAll('#route-picker-options button strong')].map(button => button.textContent)"),
    ['Benzaldehyde Cannizzaro products', 'Methanal Cannizzaro products']);
  await phone.set('#route-picker-search', 'bromophenol');
  assert(await phone.evaluate("document.querySelector('#route-picker-options [data-pick-compound=bromophenol]') !== null"));
  await phone.click('[data-route-category=compounds]');
  assert(await phone.evaluate("!document.querySelector('#route-picker-options [data-pick-compound=bromophenol]')"));
  await phone.set('#route-picker-search', 'acetone oxime');
  await phone.click('#route-picker-options [data-pick-compound=propanone_oxime]');
  assert.match(await phone.text('#route-result'), /1 step.*Propanone oxime/s);
  await phone.evaluate("document.querySelector('#route-form button[type=submit]').scrollIntoView({block:'end'})");
  await phone.click('#route-form button[type=submit]');
  assert(await phone.evaluate(`(() => {
    const result = document.querySelector('#route-result');
    const title = result.querySelector('h3').getBoundingClientRect();
    const toolbar = document.querySelector('.toolbar').getBoundingClientRect();
    return result === document.activeElement && result.nextElementSibling.id === 'presets' &&
      title.top >= toolbar.bottom && title.bottom <= innerHeight;
  })()`));
  await phone.navigate(base + '#route?from=halo&to=alkene');
  await phone.click('#route-result .flow-edge');
  await phone.click('#dialog-body [data-mechanism="e2"] > summary');
  await phone.waitFor("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-dark').naturalWidth > 0");
  assert(await phone.evaluate(`(() => {
    const card = document.querySelector('#dialog-body [data-mechanism=e2]');
    const dark = card.querySelector('.mechanism-dark').getBoundingClientRect();
    const light = card.querySelector('.mechanism-light').getBoundingClientRect();
    return dark.width > 0 && dark.left >= 0 && dark.right <= innerWidth && light.width === 0;
  })()`));
  await phone.click('#dialog-body [data-mechanism="e2"] .mechanism-text > summary');
  assert.match(await phone.text('#dialog-body [data-mechanism="e2"] .mechanism-text'), /anti-periplanar/);
  await phone.click('#dialog-body [data-mechanism="e2"] .mechanism-enlarge');
  assert(await phone.evaluate("document.querySelector('#mechanism-viewer').open"));
  await phone.click('#mechanism-viewer-close');
  assert(await phone.evaluate("document.querySelector('#reaction-detail').open"));
  await phone.click('#reaction-detail [data-close]');
  await phone.navigate(base + '#route?from=ethanamine&to=etoh');
  assert.equal(await phone.text('#route-result .flow-edge .route-caution-label'), 'Can give a mixture');
  await phone.click('#route-result .flow-edge');
  assert.match(await phone.text('#dialog-body .route-caution'), /can give mixtures/);
  await phone.click('#reaction-detail [data-close]');
  await phone.navigate(base + '#quiz');
  await phone.click('[data-quiz-mode="guide"]');
  await phone.set('#quiz-guide-search', 'intramolecular');
  await phone.set('#quiz-guide-topic', quizData.questions.find(({id}) => id === 'intra-cannizzaro').topic, 'change');
  const quizGuideHash = await phone.evaluate('location.hash');
  assert.match(quizGuideHash, /view=guide&q=intramolecular&topic=/);
  await phone.navigate(base + '?reload=guide' + quizGuideHash);
  assert(await phone.evaluate("!document.querySelector('#quiz-guide').hidden"));
  assert.equal(await phone.evaluate("document.querySelector('#quiz-guide-search').value"), 'intramolecular');
  assert.equal(await phone.evaluate("document.querySelector('#quiz-guide-topic').value"), quizData.questions.find(({id}) => id === 'intra-cannizzaro').topic);
  await phone.click('.quiz-guide-card summary');
  await phone.click('[data-quiz-question="intra-cannizzaro"]');
  const setupHidden = "document.querySelector('#quiz-navigation').hidden && document.querySelector('#quiz-setup-fields').hidden";
  assert(await phone.evaluate(setupHidden));
  assert.equal(await phone.text('#quiz-setup-toggle'), 'Quiz setup');
  assert(await phone.evaluate("document.querySelector('#quiz-question') === document.activeElement"));
  const question = quizData.questions.find(({id}) => id === 'intra-cannizzaro');
  const wrongChoice = question.answer === 0 ? 1 : 0;
  await phone.click(`#quiz-answer input[value="${wrongChoice}"]`);
  await phone.click('#quiz-answer button[type="submit"]');
  await phone.waitFor("!document.querySelector('#quiz-feedback').hidden");
  assert(await phone.evaluate(setupHidden));
  await phone.click('#quiz-feedback [data-open-quiz-missed]:not([hidden])');
  assert.equal(await phone.evaluate('location.hash'), '#quiz?view=missed');
  assert(await phone.evaluate("document.activeElement.id === 'quiz-missed-heading'"));
  assert.match(await phone.text('#quiz-history-summary'), /1 attempted · 1 to retry/);
  await phone.navigate(base + '?reload=quiz#quiz?view=missed');
  assert.equal(await phone.evaluate('document.documentElement.dataset.theme'), 'dark');
  assert.match(await phone.text('#quiz-history-summary'), /1 attempted · 1 to retry/);
  await phone.click('[data-quiz-retry="intra-cannizzaro"]');
  assert(await phone.evaluate("document.querySelector('#quiz-restart').open"));
  await phone.click('#quiz-restart [value=cancel]');
  assert(await phone.evaluate("!document.querySelector('#quiz-missed').hidden"));
  await phone.click('[data-quiz-retry="intra-cannizzaro"]');
  await phone.click('#quiz-restart [value=restart]');
  await phone.waitFor("document.querySelector('.quiz-progress').textContent.includes('Retry · Question 1 of 1')");
  await phone.navigate(base + '?reload=resume#quiz');
  assert(await phone.evaluate(setupHidden));
  await phone.click('#quiz-setup-toggle');
  assert.equal(await phone.text('#quiz-start'), 'Resume quiz');
  const activeQuestion = await phone.text('#quiz-question');
  await phone.click('#quiz-start');
  assert(await phone.evaluate(setupHidden));
  assert.equal(await phone.text('#quiz-question'), activeQuestion);
  await phone.click('#quiz-setup-toggle');
  await phone.click('#quiz-new-round');
  assert(await phone.evaluate("document.querySelector('#quiz-restart').open"));
  await phone.click('#quiz-restart [value=cancel]');
  assert.equal(await phone.text('#quiz-question'), activeQuestion);
  await phone.click('#quiz-new-round');
  await phone.click('#quiz-restart [value=restart]');
  await phone.waitFor("document.querySelector('.quiz-progress').textContent.includes('Question 1 of 10')");
  assert.match(await phone.text('#quiz-history-summary'), /1 attempted · 1 to retry/);
  const questionBeforeGuide = await phone.text('#quiz-question');
  await phone.click('#quiz-setup-toggle');
  await phone.click('[data-quiz-mode="guide"]');
  await phone.set('#quiz-guide-search', 'intramolecular');
  await phone.click('[data-quiz-question="intra-cannizzaro"]');
  assert(await phone.evaluate("document.querySelector('#quiz-restart').open"));
  await phone.click('#quiz-restart [value=cancel]');
  await phone.click('[data-quiz-mode="practice"]');
  assert.equal(await phone.text('#quiz-question'), questionBeforeGuide);
  await phone.set('#quiz-mode', 'multi', 'change');
  const multiStepCount = quizData.questions.filter(({exam, multiStep}) => exam === 'jee' && multiStep).length;
  assert.match(await phone.text('#quiz-pool'), new RegExp(multiStepCount + ' available'));
  await phone.set('#quiz-topic', 'carbonyls', 'change');
  const practiceHash = await phone.evaluate('location.hash');
  assert.equal(practiceHash, '#quiz?mode=multi&topic=carbonyls');
  await phone.navigate(base + '?reload=practice' + practiceHash);
  assert.equal(await phone.evaluate("document.querySelector('#quiz-mode').value"), 'multi');
  assert.equal(await phone.evaluate("document.querySelector('#quiz-topic').value"), 'carbonyls');
  assert.equal(await phone.text('#quiz-question'), questionBeforeGuide);
  const carbonylCount = quizData.questions.filter(({exam, multiStep, topic}) =>
    exam === 'jee' && multiStep && topic === 'carbonyls').length;
  assert.match(await phone.text('#quiz-pool'), new RegExp(carbonylCount + ' available'));
  await phone.set('#quiz-mode', 'multi-pyq', 'change');
  const pyqHash = await phone.evaluate('location.hash');
  assert.equal(pyqHash, '#quiz?mode=multi-pyq&topic=carbonyls');
  await phone.navigate(base + '?reload=multi-pyq' + pyqHash);
  assert.equal(await phone.evaluate("document.querySelector('#quiz-mode').value"), 'multi-pyq');
  assert.equal(await phone.text('#quiz-start'), 'Start PYQ round');
  assert(await phone.evaluate("document.querySelector('#quiz-resume-round').getClientRects().length > 0"));
  await phone.click('#quiz-resume-round');
  assert(await phone.evaluate(setupHidden));
  assert.equal(await phone.text('#quiz-question'), questionBeforeGuide);
  await phone.click('#quiz-setup-toggle');
  await phone.click('#quiz-start');
  assert(await phone.evaluate("document.querySelector('#quiz-restart').open"));
  await phone.click('#quiz-restart [value=cancel]');
  assert.equal(await phone.text('#quiz-question'), questionBeforeGuide);
  await phone.click('#quiz-start');
  await phone.click('#quiz-restart [value=restart]');
  await phone.waitFor("document.querySelector('.quiz-source-line')?.textContent.includes('Adapted JEE Main PYQ')");
  assert(await phone.evaluate(setupHidden));
  assert.equal(await phone.text('#quiz-start'), 'Resume quiz');
  assert(await phone.evaluate("document.querySelector('#quiz-resume-round').hidden"));
  assert(await phone.evaluate("document.querySelectorAll('.quiz-procedure li').length >= 2"));
  const sourcedPrompt = await phone.text('#quiz-question');
  const shown = quizData.questions.find(q => q.prompt === sourcedPrompt);
  assert(shown);
  await phone.click(`#quiz-answer input[value="${shown.answer}"]`);
  await phone.click('#quiz-answer button[type=submit]');
  assert.match(await phone.text('#quiz-feedback h4'), /Correct/);
  assert.equal(await phone.evaluate("document.querySelector('#quiz-feedback .quiz-references a').href"),
    quizData.references[shown.id].url);
  await phone.navigate(base + '#quiz?exam=cbse&view=guide');
  const writtenExample = '[data-quiz-question=cbse-meta-acetophenone]';
  await phone.click(writtenExample);
  const writtenQuestion = await phone.text('#quiz-question');
  const writtenAnswer = '#quiz-answer textarea';
  const draft = 'Acylate the benzene first.\nThen nitrate.';
  await phone.set(writtenAnswer, draft);
  await phone.navigate(base + '?reload=written#quiz?exam=cbse');
  assert.equal(await phone.text('#quiz-question'), writtenQuestion);
  assert.equal(await phone.evaluate("document.querySelector('#quiz-answer textarea').value"), draft);
  assert(await phone.evaluate("document.querySelector('#quiz-feedback').hidden"));
  await phone.click('#quiz-answer button[type=submit]');
  await phone.navigate(base + '?reload=written-submitted#quiz?exam=cbse');
  assert.match(await phone.text('#quiz-feedback h4'), /Model answer/);
  assert.equal(await phone.evaluate("localStorage.getItem('atlas-quiz-v1:draft:cbse')"), null);
  await phone.click('#quiz-self-check [value=yes]');
  await phone.click('#quiz-next');
  assert.match(await phone.text('#quiz-round'), /1 of 1 correct/);
  assert(await phone.evaluate("document.querySelector('#quiz-settings').getClientRects().length > 0"));
  await phone.navigate(base + '?reload=chapter#chapter-8');
  assert.equal(await phone.evaluate("document.querySelector('#tab-chapter-8').getAttribute('aria-selected')"), 'true');
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));

  await phone.click('#mobile-study-toggle');
  assert(await phone.evaluate(`(() => {
    const list = document.querySelector('#chapter-tabs');
    const tabs = [...list.querySelectorAll('button')];
    return list.getAttribute('aria-orientation') === 'vertical' && tabs.length === 5 &&
      tabs.every(tab => {
        const {left, right, top, bottom, height} = tab.getBoundingClientRect();
        const visible = document.elementFromPoint((left + right) / 2, (top + bottom) / 2);
        return height >= 44 && visible?.closest('button') === tab;
      });
  })()`), 'All five Class 12 chapter buttons must be tappable when opening the phone menu');
  await phone.click('#tab-chapter-12');
  assert.equal(await phone.evaluate("location.hash"), '#chapter-12');
  assert.match(await phone.text('#view-chapter-12 .chapter-number'), /Class 11 · Chapter 8/);
  await phone.set('#chapter-12-search', 'Dumas');
  assert.match(await phone.text('#chapter-12-notes'), /Dumas and Kjeldahl/);
  await phone.click('#mobile-study-toggle');
  await phone.click('#tab-chapter-13');
  assert.match(await phone.text('#view-chapter-13 .chapter-number'), /Class 11 · Chapter 9/);
  await phone.click('.hydrocarbon-flowchart summary');
  await phone.click('.hydrocarbon-flowchart [data-reaction="393"]');
  assert.match(await phone.text('#dialog-title'), /Cyclotrimerisation of ethyne/);
  assert.equal(await phone.evaluate("document.querySelector('#dialog-body a.chapter-link').getAttribute('href')"),
    'https://ncert.nic.in/textbook/pdf/kech203.pdf#page=24');
  await phone.click('#reaction-detail [data-close]');
  await phone.set('#chapter-13-search', 'wurtz');
  await phone.click('#chapter-13-reactions [data-reaction="23"]');
  assert.equal(await phone.evaluate("document.querySelector('#dialog-body a.chapter-link').getAttribute('href')"),
    'https://ncert.nic.in/textbook/pdf/kech203.pdf#page=7');
  await phone.click('#reaction-detail [data-close]');
  await phone.set('#chapter-13-search', 'Problem 9.14');
  await phone.click('#chapter-13-notes [data-worked-route]');
  assert.match(await phone.text('#route-result'), /Problem 9.14 · 10 steps/);
  assert.match(await phone.text('#route-result'), /Ethanoic acid.*Ethyne.*Benzene/s);
  await phone.navigate(base + '?reload=hydrocarbons#chapter-13');
  assert.equal(await phone.evaluate("document.querySelector('#tab-chapter-13').getAttribute('aria-selected')"), 'true');
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));

  assert.deepEqual(desktop.errors, []);
  assert.deepEqual(phone.errors, []);
  useAccountFixture = true;
  const signedInPhone = await browser.openPage({width: 390, height: 844, mobile: true});
  const signedInDesktop = await browser.openPage();

  async function hasSyncedAttempt(expected) {
    const until = Date.now() + 6000;
    while (Date.now() < until) {
      const synced = [...events.values()].some(event => event.id === question.id && event.correct === expected);
      if (synced && rounds.get('jee')?.state.results?.[0]?.correct === expected) return;
      await new Promise(resolve => setTimeout(resolve, 35));
    }
    throw new Error('The quiz attempt and round did not reach the test account');
  }

  await signedInPhone.navigate(base + '#quiz');
  await signedInPhone.waitFor("document.querySelector('#quiz-storage-note').textContent.includes('synced to your account')");
  await signedInPhone.click('[data-quiz-mode="guide"]');
  await signedInPhone.set('#quiz-guide-search', 'intramolecular');
  await signedInPhone.click('[data-quiz-question="intra-cannizzaro"]');
  await signedInPhone.click(`#quiz-answer input[value="${wrongChoice}"]`);
  await signedInPhone.click('#quiz-answer button[type="submit"]');
  await hasSyncedAttempt(false);

  await signedInDesktop.navigate(base + '#quiz?view=missed');
  await signedInDesktop.waitFor("document.querySelector('#quiz-missed-list [data-quiz-retry=intra-cannizzaro]')");
  await signedInDesktop.click('[data-quiz-mode="practice"]');
  assert.equal(await signedInDesktop.evaluate("document.querySelector('#quiz-feedback').hidden"), false);
  if (await signedInDesktop.evaluate(setupHidden)) await signedInDesktop.click('#quiz-setup-toggle');
  await signedInDesktop.click('[data-quiz-mode="missed"]');
  await signedInDesktop.click('[data-quiz-retry="intra-cannizzaro"]');
  await signedInDesktop.click('#quiz-restart [value=restart]');
  await signedInDesktop.waitFor("document.querySelector('.quiz-progress').textContent.includes('Retry')");
  await signedInDesktop.click(`#quiz-answer input[value="${question.answer}"]`);
  await signedInDesktop.click('#quiz-answer button[type="submit"]');
  await hasSyncedAttempt(true);

  await signedInPhone.navigate(base + '?reload=account#quiz?view=missed');
  await signedInPhone.waitFor("document.querySelector('#quiz-history-list').textContent.includes('Corrected')");
  assert.equal(await signedInPhone.text('#quiz-history-summary'), '1 attempted · 0 to retry');
  await signedInPhone.click('[data-quiz-mode="practice"]');
  assert.match(await signedInPhone.text('#quiz-feedback'), /Correct/);
  assert.deepEqual(signedInPhone.errors, []);
  assert.deepEqual(signedInDesktop.errors, []);
  console.log('Chromium passed the published mechanisms, Class 11 chapters, textbook routes, conversions, saved notes, quiz retries, shared links, mobile dark mode, and account sync.');
} finally {
  server.close();
  await browser?.close();
}
