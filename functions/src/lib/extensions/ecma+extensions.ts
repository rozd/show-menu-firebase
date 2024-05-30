interface Array<T> {
  none(predicate: (value: T, index: number, array: T[]) => unknown, thisArg?: any): boolean;
}

Array.prototype.none = function<T>(
  this: T[],
  predicate: (value: T, index: number, array: T[]) => unknown,
  thisArg?: any
): boolean {
  return !this.some(predicate, thisArg);
};
