/** Shuffling and sampling helpers shared by every engine. Language-agnostic. */

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function sample(list, count) {
  return shuffle(list).slice(0, Math.max(0, count));
}

/**
 * Picks `count` items, spreading them over the whole pool across calls.
 * Without this, a 40-word pool asked 10 at a time keeps re-serving the same
 * lucky third of the vocabulary.
 */
export function rotate(list, count, seenIds, idOf = (x) => x.id) {
  const fresh = list.filter((item) => !seenIds.has(idOf(item)));
  if (fresh.length >= count) return sample(fresh, count);
  // This list is exhausted: start a new cycle for *its* items only. Clearing
  // the whole set would reset the freshness of every other pool sharing it.
  const rest = sample(
    list.filter((item) => seenIds.has(idOf(item))),
    count - fresh.length
  );
  list.forEach((item) => seenIds.delete(idOf(item)));
  return shuffle([...fresh, ...rest]);
}

/**
 * Draws `count` items spread across the values of `keyOf`.
 *
 * A sorting exercise built with a plain `sample` can, by chance, draw eight
 * items that all belong to the same category — leaving one button never
 * correct. That is worse than a boring exercise: it silently teaches that the
 * other category does not exist.
 */
export function sampleBalanced(items, count, keyOf) {
  const buckets = new Map();
  for (const item of items) {
    const key = keyOf(item);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }

  const queues = shuffle([...buckets.values()]).map((list) => shuffle(list));
  const picked = [];
  for (let round = 0; picked.length < count; round++) {
    if (!queues.some((queue) => queue.length > round)) break;
    for (const queue of queues) {
      if (picked.length >= count) break;
      if (queue[round]) picked.push(queue[round]);
    }
  }
  return shuffle(picked);
}

/**
 * Draws `count` items while mixing their `type`s.
 *
 * A pool built from vocabulary is overwhelmingly multiple-choice — two
 * questions per word against a handful of hand-written sentences. Drawing
 * uniformly would bury the pair-matching, gap-fill and sentence-building
 * exercises under a wall of QCM, so types take turns instead.
 */
export function drawMixed(pool, count, seenIds, typeOf = (x) => x.type) {
  const buckets = new Map();
  for (const item of pool) {
    const key = typeOf(item);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(item);
  }

  const queues = shuffle([...buckets.values()]).map((list) =>
    rotate(list, Math.min(count, list.length), seenIds)
  );

  const picked = [];
  for (let round = 0; picked.length < count && round < count; round++) {
    for (const queue of queues) {
      if (picked.length >= count) break;
      if (queue[round]) picked.push(queue[round]);
    }
  }
  return shuffle(picked);
}
