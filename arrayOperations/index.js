const filterByValue = (array, value) => {
  return array.filter((item) => item === value);
};

const filterByKey = (array, key, value) => {
  return array.filter((item) => item[key] === value);
};

const groupBy = (array, keyFn) => {
  const grouped = array.reduce((acc, item) => {
    const key = keyFn(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return grouped;
};

const removeFalsy = (array) => {
  return array.filter(Boolean);
};

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const camelCase = (str) =>
  str.replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase());

const sum = (array) => {
  return array.reduce((acc, item) => acc + item, 0);
};

const difference = (a, b) => a.filter((x) => !b.includes(x));
const intersection = (a, b) => a.filter((x) => b.includes(x));

const union = (a, b) => {
  const set = new Set([...a, ...b]);
  return Array.from(set);
};

const symmetricDifference = (a, b) => {
  const diffA = a.filter((x) => !b.includes(x));
  const diffB = b.filter((x) => !a.includes(x));
  return [...diffA, ...diffB];
};

const isSubset = (a, b) => a.every((x) => b.includes(x));

const isSuperset = (a, b) => b.every((x) => a.includes(x));

const isDisjoint = (a, b) => !a.some((x) => b.includes(x));

export {
  filterByValue,
  filterByKey,
  groupBy,
  removeFalsy,
  capitalize,
  camelCase,
  sum,
  difference,
  intersection,
  union,
  symmetricDifference,
  isSubset,
  isSuperset,
  isDisjoint,
};
