Bit - Text-to-binary conversion utility

Usage examples:
```javascript
const bit = require('bit1');

// string -> space-separated bytes (8 bits each)
console.log(bit.string('A')); // "01000001"

// raw (no spaces)
console.log(bit.string.raw('AB')); // "0100000101000010"

// number -> binary
console.log(bit.val(4)); // "100"
console.log(bit.val(-1)); // 32-bit two's complement representation

// lookup variable by name in a context (or globalThis)
const ctx = { myConst: 13 };
console.log(bit.var('myConst', ctx)); // "1101"

// bit.var will throw if the name is not found
```

API
- bit.string(str): string of space-separated 8-bit bytes for the input string
- bit.string.raw(str): same as string but without spaces
- bit.val(number): binary representation for integers (or IEEE-754 bits for floats)
- bit.var(name, context?): look up variable by name in provided context (object) or globalThis and convert its value to bits
