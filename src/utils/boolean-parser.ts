const TRUE_VALUES = ['on', 'true', 'yes', '1'];
const FALSE_VALUES = ['off', 'false', 'no', '0'];

export function parseBooleanValue(value: unknown): boolean | undefined {
  if (value === true) {
    return true;
  }

  if (value === false || value === undefined) {
    return undefined;
  }

  if (typeof value === 'string') {
    const normalized = value.toLowerCase().trim();

    if (TRUE_VALUES.includes(normalized)) {
      return true;
    }

    if (FALSE_VALUES.includes(normalized)) {
      return false;
    }
  }

  return undefined;
}

export { TRUE_VALUES, FALSE_VALUES };