const bit = require('../index');

describe('Bit library', () => {
  test('string and raw', () => {
    expect(bit.string('A')).toBe('01000001');
    expect(bit.string('AB')).toBe('01000001 01000010');
    expect(bit.string.raw('AB')).toBe('0100000101000010');
  });

  test('val for positive and negative integers', () => {
    expect(bit.val(4)).toBe('100');
    // negative -1 should be 32-bit two's complement
    const neg1 = (-1 >>> 0).toString(2);
    expect(bit.val(-1)).toBe(neg1);
  });

  test('var lookup in context', () => {
    const ctx = { myConst: 13 };
    expect(bit.var('myConst', ctx)).toBe('1101');
  });
});
