export const routeStepLimit = 5;
const routeResultLimit = 4;

function acceptsSubstrate(reaction, form, firstStep) {
  if (reaction.exclude || (reaction.onlyFirst && !firstStep)) return false;
  return !reaction.requires || firstStep || reaction.requires === form;
}

function productForm(reaction) {
  return reaction.produces ?? 'unknown';
}

export function isCompatibleRoute(steps) {
  if (!steps.length) return false;
  return steps.every((reaction, index) => {
    const previous = steps[index - 1];
    return (!previous || previous.to === reaction.from) &&
      acceptsSubstrate(reaction, previous && productForm(previous), index === 0);
  });
}

export function findRoutes(from, to, {adjacency, prefer = () => false}) {
  if (from === to) return [];
  const start = from + '|any';
  const queue = [start];
  const depths = new Map([[start, 0]]);
  const previous = new Map();
  const targets = [];
  let targetDepth = routeStepLimit;

  for (const key of queue) {
    const [current, form] = key.split('|');
    const depth = depths.get(key) + 1;
    if (depth > targetDepth) break;
    for (const reaction of adjacency.get(current) ?? []) {
      if (!acceptsSubstrate(reaction, form, depth === 1)) continue;
      const next = reaction.to + '|' + productForm(reaction);
      if (!depths.has(next)) {
        depths.set(next, depth);
        previous.set(next, []);
        queue.push(next);
        if (reaction.to === to) {
          targetDepth = depth;
          targets.push(next);
        }
      }
      if (depths.get(next) === depth) previous.get(next).push({key, reaction});
    }
  }

  const byPreference = (left, right) =>
    left.cautions - right.cautions || left.carbonChanges - right.carbonChanges || right.preferredSteps - left.preferredSteps;
  const ranked = new Map([[start, [{steps: [], cautions: 0, carbonChanges: 0, preferredSteps: 0}]]]);

  function bestRoutesTo(key) {
    if (ranked.has(key)) return ranked.get(key);
    // All predecessors are a step closer to the start. Keep only the best prefixes for this state.
    const candidates = previous.get(key).flatMap(({key: parent, reaction}) =>
      bestRoutesTo(parent).map(route => ({
        steps: [...route.steps, reaction],
        cautions: route.cautions + Number(Boolean(reaction.routeCaution)),
        carbonChanges: route.carbonChanges + Number(Boolean(reaction.carbonChange)),
        preferredSteps: route.preferredSteps + Number(prefer(reaction)),
      })),
    );
    const best = candidates.sort(byPreference).slice(0, routeResultLimit);
    ranked.set(key, best);
    return best;
  }

  return targets.flatMap(bestRoutesTo).sort(byPreference).slice(0, routeResultLimit)
    .map(route => route.steps);
}

// A curated two-reactant reaction can be followed from either of its inputs.
export function indexConversionReactions(reactions) {
  const adjacency = new Map();
  function add(reaction) {
    if (!adjacency.has(reaction.from)) adjacency.set(reaction.from, []);
    adjacency.get(reaction.from).push(reaction);
  }
  for (const reaction of reactions) {
    add(reaction);
    if (reaction.with && !reaction.exclude) {
      const {requires, scheme, ...step} = reaction;
      add({...step, from: reaction.with, with: reaction.from, reagent: reaction.partnerConditions,
        scheme: scheme && ['', scheme[1]], carbonChange: 'var'});
    }
  }
  return adjacency;
}

export function findComparableRoutes(from, to, options, primary) {
  const shortest = primary ? [primary] : findRoutes(from, to, options);
  if (!shortest.length) return [];
  const best = shortest[0];
  const choices = [];
  const keys = new Set();
  function include(route) {
    const compounds = [from, ...route.map(step => step.to)];
    const key = route.map(step => step.from + ':' + step.id).join('/');
    if (route.length <= best.length + 1 && new Set(compounds).size === compounds.length && !keys.has(key)) {
      choices.push(route);
      keys.add(key);
    }
  }
  shortest.forEach(include);
  if (choices.length < 3) {
    for (const step of best) {
      const adjacency = new Map(options.adjacency);
      adjacency.set(step.from, (adjacency.get(step.from) ?? []).filter(candidate => candidate.id !== step.id));
      findRoutes(from, to, {...options, adjacency}).forEach(include);
    }
  }
  const cautionCount = route => route.filter(step => step.routeCaution).length;
  return [best, ...choices.filter(route => route !== best).sort((a,b) =>
    a.length - b.length || cautionCount(a) - cautionCount(b)).slice(0,2)];
}
