declare function bitString(input: any): string;
declare namespace bitString {
  function raw(input: any): string;
}

declare function val(n: number): string;
declare function varLookup(name: string, context?: any): string;

declare const Bit: {
  string: typeof bitString;
  val: typeof val;
  var: typeof varLookup;
};

export = Bit;
export as namespace Bit;
