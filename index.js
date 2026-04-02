// Bit library - minimal implementation

function _toBinaryNumber(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError('val expects a finite number');
  }
  if (Number.isInteger(value)) {
    // Use unsigned representation for non-negative integers. For negative, produce two's complement 32-bit string.
    if (value >= 0) return value.toString(2);
    // negative integer -> 32-bit two's complement
    return (value >>> 0).toString(2);
  }
  // For floats: return IEEE-754 double representation (64 bits)
  const buf = new ArrayBuffer(8);
  new DataView(buf).setFloat64(0, value, false);
  const bytes = new Uint8Array(buf);
  let bits = '';
  for (let i = 0; i < bytes.length; i++) {
    bits += ('00000000' + bytes[i].toString(2)).slice(-8);
  }
  return bits;
}

function string(input) {
  const s = String(input);
  return s.split('').map(ch => ('00000000' + ch.charCodeAt(0).toString(2)).slice(-8)).join(' ');
}

string.raw = function (input) {
  return string(input).replace(/ /g, '');
};

function val(n) {
  return _toBinaryNumber(n);
}

function _bitify(value) {
  if (typeof value === 'number') return val(value);
  if (typeof value === 'string') return string(value);
  if (typeof value === 'boolean') return value ? '1' : '0';
  if (value === null) return '0';
  if (value === undefined) return '';
  // For objects/arrays - stringify then convert to bit string (space-separated bytes)
  return string(JSON.stringify(value));
}

function varLookup(name, context) {
  if (typeof name !== 'string') throw new TypeError('var expects a variable name string');
  const ctx = context == null ? globalThis : context;
  if (ctx && Object.prototype.hasOwnProperty.call(ctx, name)) {
    return _bitify(ctx[name]);
  }
  // also allow property lookup through prototype chain
  if (ctx && name in ctx) {
    return _bitify(ctx[name]);
  }
  throw new ReferenceError('Variable "' + name + '" not found in the provided context or global scope');
}

const Bit = {
  string,
  val,
  var: varLookup,
};

module.exports = Bit;
module.exports.default = Bit;

// Also provide named exports for ESM consumers (when loaded via transpiler/bundler)
exports.string = string;
exports.val = val;
exports.var = varLookup;
