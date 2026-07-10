let counter = 1000;

export function nextId(prefix) {
  counter += 1;
  return `${prefix}-${counter}`;
}
