function* range(start, end, step = 1) {
  let i;
  if (step > 0) {
    for (i = start; i < end; i += step) {
      yield i;
    }
  } else {
    for (i = start; i > end; i -= step) {
      yield i;
    }
  }
}

function* uniqueObjects(iterable) {
  const seen = new Set();
  for (const item of iterable) {
    const str = JSON.stringify(item);
    if (!seen.has(str)) {
      seen.add(str);
      yield item;
    }
  }
}

function* unique(iterable) {
  const seen = new Set();
  for (const item of iterable) {
    if (!seen.has(item)) {
      seen.add(item);
      yield item;
    }
  }
}

function* enumerate(iterable, start = 0) {
  let index = start;
  for (const item of iterable) {
    yield [index++, item];
  }
}

function* flatten(array) {
  for (const item of array) {
    if (Array.isArray(item)) yield* flatten(item);
    else yield item;
  }
}

function countItems(iterable) {
  const count = {};

  for (const item of iterable) {
    if (count[item] === undefined) {
      count[item] = 1;
    } else {
      count[item]++;
    }
  }

  return count;
}
