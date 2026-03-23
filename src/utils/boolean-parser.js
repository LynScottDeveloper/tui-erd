const TRUE_VALUES = ['on', 'true', 'yes', '1'];
const FALSE_VALUES = ['off', 'false', 'no', '0'];

function parseBooleanValue(value) {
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

module.exports = {
  parseBooleanValue,
  TRUE_VALUES,
  FALSE_VALUES,
};