import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {compounds} from '../data/compounds.mjs';
import {reactions} from '../data/reactions.mjs';
import {chapterUrl, reactionIsInChapter} from '../data/curriculum.mjs';
import {chemical, esc, matches, norm, reagentAliases, reagentQuery} from './format.mjs';

const preview = ['localhost', '127.0.0.1', '[::1]'].includes(globalThis.location?.hostname) &&
  new URLSearchParams(globalThis.location.search).get('mechanisms') === 'preview';
const mechanismNotation = text => text.replace(/\bs\s*n\s*([12])\b/g, 'sn$1').replace(/\be\s*([12])\b/g, 'e$1');

function card({id, approved, ncert, reference, additionalReferences = [], scope}, label = '') {
  const {title, example, height, steps, key, beyond} = mechanismText[id];
  const image = theme => `<img class="mechanism-${theme}" src="./data/mechanisms/${esc(id)}-${theme}.webp" width="720" height="${esc(height)}" loading="lazy" alt="${chemical(title)}. ${chemical(example)}. The steps are written out below.">`;
  const list = items => items.map(([name, text]) => `<li><strong>${chemical(name)}</strong>${text ? '. ' + chemical(text) : ''}</li>`).join('');
  const citations = [
    ncert && [`NCERT ${ncert.chapter === 13 ? 'Class XI, Hydrocarbons' : 'Class XII, Unit ' + ncert.chapter}, ${ncert.pages}`, chapterUrl(ncert.chapter) + '#page=' + ncert.pdfPage],
    reference,
    ...additionalReferences
  ].filter(Boolean);
  const sources = citations.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join(' · ');
  return `<details class="mechanism-card" data-mechanism="${esc(id)}"><summary>${label ? label + ' · ' : ''}${chemical(title)}${approved ? '' : ' <span class="mechanism-draft">Awaiting review</span>'}</summary>
    ${scope ? `<p class="mechanism-scope">${chemical(scope)}</p>` : ''}
    <button class="mechanism-enlarge" type="button" data-mechanism-title="${esc(title)}" aria-label="Enlarge diagram for ${chemical(title)}"><span>Enlarge diagram <span aria-hidden="true">↗</span></span>${image('light')}${image('dark')}</button>
    <details class="mechanism-text"><summary>Read the steps as text</summary><p>${chemical(example)}</p><ol>${list(steps)}</ol><p>${chemical(key)}</p>${beyond.length ? `<p><strong>Beyond NCERT</strong></p><ul>${beyond.map(text => `<li>${chemical(text)}</li>`).join('')}</ul>` : ''}</details>
    ${approved ? `<a class="mechanism-guide-link" href="./mechanisms/#${esc(id)}">Open this card in the guide ↗</a>` : ''}
    ${sources ? `<small>${sources}</small>` : ''}</details>`;
}

export function mechanismMarkup(reaction) {
  return mechanisms.filter(item => item.approved || preview).map(item => {
    if (item.reactions.includes(reaction.id)) return card(item, 'Mechanism');
    if (item.relatedReactions?.includes(reaction.id)) return card(item, 'Related mechanism');
    return '';
  }).join('');
}

export function mechanismLibraryMarkup({publishedOnly = false} = {}) {
  return mechanisms.filter(item => item.approved || (!publishedOnly && preview)).map(item => card(item)).join('') ||
    '<p class="empty">No mechanisms are available yet.</p>';
}


export function initializeMechanismLibrary(ui, onToggle) {
  const list = ui['mechanism-list'];
  if (!list.children.length || preview) list.innerHTML = mechanismLibraryMarkup();
  const search = ui['mechanism-search'];
  const chapter = ui['mechanism-chapter'];
  const count = ui['mechanism-count'];
  const compoundById = new Map(compounds.map(item => [item.id, item]));
  const reactionById = new Map(reactions.map(item => [item.id, item]));
  const cardById = new Map(mechanisms.map(item => [item.id, item]));
  const entries = [...list.querySelectorAll('[data-mechanism]')].map(element => {
    const id = element.dataset.mechanism;
    const mechanism = cardById.get(id);
    const {title, example} = mechanismText[id];
    const linked = [...mechanism.reactions, ...(mechanism.relatedReactions ?? [])].map(id => reactionById.get(id));
    const terms = linked.flatMap(reaction => [
      reaction.name, reaction.reagent,
      ...[reaction.from, reaction.to].flatMap(id => {
        const {name, alias, formula} = compoundById.get(id);
        return [name, alias, formula];
      }),
    ]);
    const searchable = [title, example, mechanism.scope, ...terms].join(' ');
    return {element, mechanism, linked, terms: mechanismNotation(norm(searchable + ' ' + reagentAliases(searchable)))};
  });
  const empty = document.createElement('p');
  empty.className = 'empty';
  empty.textContent = 'No mechanisms match. Try another search or chapter.';
  list.append(empty);
  chapter.innerHTML = ui.chapter.innerHTML;
  function filter() {
    const selected = Number(chapter.value);
    const query = mechanismNotation(reagentQuery(search.value));
    let shown = 0;
    for (const {element, mechanism, linked, terms} of entries) {
      element.hidden = !matches(query, terms) ||
        Boolean(selected && mechanism.ncert?.chapter !== selected && !linked.some(reaction => reactionIsInChapter(reaction, selected)));
      if (!element.hidden) shown++;
    }
    count.textContent = shown === entries.length
      ? `${shown} ${shown === 1 ? 'mechanism' : 'mechanisms'}`
      : `${shown} of ${entries.length} mechanisms`;
    empty.hidden = shown > 0;
  }
  list.addEventListener('click', event => {
    const summary = event.target.closest('.mechanism-card > summary');
    if (summary) onToggle(summary.parentElement.dataset.mechanism, !summary.parentElement.open);
  });
  search.addEventListener('input', filter);
  chapter.addEventListener('change', filter);
  ui['mechanism-filters'].hidden = false;
  count.hidden = false;
  filter();
  return id => {
    const target = entries.find(({mechanism}) => mechanism.id === id)?.element;
    if (!target) return false;
    if (target.hidden) {
      search.value = '';
      chapter.value = '';
      filter();
    }
    target.open = true;
    target.scrollIntoView({block: 'start'});
    return true;
  };
}

export function initializeMechanismViewer(ui) {
  const viewer = ui['mechanism-viewer'];
  const image = ui['mechanism-viewer-image'];
  const scroll = ui['mechanism-viewer-scroll'];
  const fit = ui['mechanism-viewer-fit'];
  document.addEventListener('click', event => {
    const trigger = event.target.closest('.mechanism-enlarge');
    if (!trigger) return;
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const picture = trigger.querySelector('.mechanism-' + theme);
    ui['mechanism-viewer-title'].textContent = trigger.dataset.mechanismTitle;
    image.alt = picture.alt;
    image.src = picture.currentSrc || picture.src;
    fit.setAttribute('aria-pressed', 'false');
    scroll.classList.remove('is-fitted');
    trigger.focus({preventScroll: true});
    viewer.showModal();
    scroll.scrollTo(0, 0);
  });
  fit.addEventListener('click', () => {
    const fitted = scroll.classList.toggle('is-fitted');
    fit.setAttribute('aria-pressed', String(fitted));
  });
  ui['mechanism-viewer-close'].addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
}
