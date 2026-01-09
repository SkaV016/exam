import * as variant10 from './variant10.js';

// Mock для arraySize (використовується в filter та filterRegExp)
function arraySize(array) {
  const size = [];
  let arr = array;
  while (Array.isArray(arr) && arr.length > 0) {
    size.push(arr.length);
    arr = arr[0];
  }
  return size;
}

global.arraySize = arraySize;

describe('flatten', () => {
  test('should flatten 2D array to 1D', () => {
    const input = [[1, 2], [3, 4]];
    const result = variant10.flatten(input);
    expect(result).toEqual([1, 2, 3, 4]);
  });

  test('should flatten 3D array to 1D', () => {
    const input = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
    const result = variant10.flatten(input);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('should return non-array as is', () => {
    const result = variant10.flatten(5);
    expect(result).toBe(5);
  });

  test('should handle empty array', () => {
    const result = variant10.flatten([]);
    expect(result).toEqual([]);
  });

  test('should handle already flat array', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.flatten(input);
    expect(result).toEqual([1, 2, 3, 4]);
  });

  test('should handle mixed depth array', () => {
    const input = [1, [2, 3], [[4, 5]], 6];
    const result = variant10.flatten(input);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('should handle deeply nested arrays', () => {
    const input = [[[[1]]], [[[2]]]];
    const result = variant10.flatten(input);
    expect(result).toEqual([1, 2]);
  });
});

describe('map', () => {
  test('should map array elements', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.map(input, x => x * 2);
    expect(result).toEqual([2, 4, 6, 8]);
  });

  test('should map with index', () => {
    const input = [10, 20, 30];
    const result = variant10.map(input, (x, i) => x + i);
    expect(result).toEqual([10, 21, 32]);
  });

  test('should handle empty array', () => {
    const result = variant10.map([], x => x * 2);
    expect(result).toEqual([]);
  });

  test('should work with strings', () => {
    const input = ['a', 'b', 'c'];
    const result = variant10.map(input, x => x.toUpperCase());
    expect(result).toEqual(['A', 'B', 'C']);
  });
});

describe('forEach', () => {
  test('should iterate over array elements', () => {
    const input = [1, 2, 3];
    const output = [];
    variant10.forEach(input, x => output.push(x * 2));
    expect(output).toEqual([2, 4, 6]);
  });

  test('should iterate with index', () => {
    const input = [10, 20, 30];
    const output = [];
    variant10.forEach(input, (x, i) => output.push(x + i));
    expect(output).toEqual([10, 21, 32]);
  });

  test('should handle empty array', () => {
    const output = [];
    variant10.forEach([], x => output.push(x));
    expect(output).toEqual([]);
  });
});

describe('filter', () => {
  test('should filter array elements', () => {
    const input = [1, 2, 3, 4, 5];
    const result = variant10.filter(input, x => x > 2);
    expect(result).toEqual([3, 4, 5]);
  });

  test('should filter even numbers', () => {
    const input = [1, 2, 3, 4, 5, 6];
    const result = variant10.filter(input, x => x % 2 === 0);
    expect(result).toEqual([2, 4, 6]);
  });

  test('should throw error for multi-dimensional array', () => {
    const input = [[1, 2], [3, 4]];
    expect(() => variant10.filter(input, x => x > 1)).toThrow('Only one dimensional matrices supported');
  });

  test('should throw error for empty array', () => {
    expect(() => variant10.filter([], x => x > 0)).toThrow('Only one dimensional matrices supported');
  });

  test('should filter strings', () => {
    const input = ['apple', 'banana', 'apricot'];
    const result = variant10.filter(input, x => x.startsWith('a'));
    expect(result).toEqual(['apple', 'apricot']);
  });
});

describe('filterRegExp', () => {
  test('should filter by regexp', () => {
    const input = ['apple', 'banana', 'apricot', 'cherry'];
    const result = variant10.filterRegExp(input, /^a/);
    expect(result).toEqual(['apple', 'apricot']);
  });

  test('should filter numbers as strings', () => {
    const input = ['test1', 'test2', 'other'];
    const result = variant10.filterRegExp(input, /\d/);
    expect(result).toEqual(['test1', 'test2']);
  });

  test('should throw error for multi-dimensional array', () => {
    const input = [['a', 'b'], ['c', 'd']];
    expect(() => variant10.filterRegExp(input, /a/)).toThrow('Only one dimensional matrices supported');
  });

  test('should throw error for empty array', () => {
    expect(() => variant10.filterRegExp([], /test/)).toThrow('Only one dimensional matrices supported');
  });

  test('should filter with case insensitive regexp', () => {
    const input = ['Apple', 'BANANA', 'apricot'];
    const result = variant10.filterRegExp(input, /apple/i);
    expect(result).toEqual(['Apple']);
  });
});

describe('join', () => {
  test('should join array elements with separator', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.join(input, ',');
    expect(result).toBe('1,2,3,4');
  });

  test('should join with space separator', () => {
    const input = ['Hello', 'World'];
    const result = variant10.join(input, ' ');
    expect(result).toBe('Hello World');
  });

  test('should join with empty separator', () => {
    const input = ['a', 'b', 'c'];
    const result = variant10.join(input, '');
    expect(result).toBe('abc');
  });

  test('should handle empty array', () => {
    const result = variant10.join([], ',');
    expect(result).toBe('');
  });

  test('should join with dash separator', () => {
    const input = [2024, 1, 15];
    const result = variant10.join(input, '-');
    expect(result).toBe('2024-1-15');
  });
});

describe('identify', () => {
  test('should assign identifiers to sorted array', () => {
    const input = [1, 1, 2, 2, 2, 3];
    const result = variant10.identify(input);
    expect(result).toEqual([
      { value: 1, identifier: 0 },
      { value: 1, identifier: 1 },
      { value: 2, identifier: 0 },
      { value: 2, identifier: 1 },
      { value: 2, identifier: 2 },
      { value: 3, identifier: 0 }
    ]);
  });

  test('should handle array with no duplicates', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.identify(input);
    expect(result).toEqual([
      { value: 1, identifier: 0 },
      { value: 2, identifier: 0 },
      { value: 3, identifier: 0 },
      { value: 4, identifier: 0 }
    ]);
  });

  test('should throw error for non-array input', () => {
    expect(() => variant10.identify('not array')).toThrow(TypeError);
    expect(() => variant10.identify('not array')).toThrow('Array input expected');
  });

  test('should handle empty array', () => {
    const result = variant10.identify([]);
    expect(result).toEqual([]);
  });

  test('should handle single element', () => {
    const input = [5];
    const result = variant10.identify(input);
    expect(result).toEqual([{ value: 5, identifier: 0 }]);
  });

  test('should handle all same elements', () => {
    const input = [7, 7, 7, 7];
    const result = variant10.identify(input);
    expect(result).toEqual([
      { value: 7, identifier: 0 },
      { value: 7, identifier: 1 },
      { value: 7, identifier: 2 },
      { value: 7, identifier: 3 }
    ]);
  });
});

describe('generalize', () => {
  test('should extract values from identified array', () => {
    const input = [
      { value: 1, identifier: 0 },
      { value: 1, identifier: 1 },
      { value: 2, identifier: 0 }
    ];
    const result = variant10.generalize(input);
    expect(result).toEqual([1, 1, 2]);
  });

  test('should throw error for non-array input', () => {
    expect(() => variant10.generalize('not array')).toThrow(TypeError);
    expect(() => variant10.generalize('not array')).toThrow('Array input expected');
  });

  test('should handle empty array', () => {
    const result = variant10.generalize([]);
    expect(result).toEqual([]);
  });

  test('should handle single element', () => {
    const input = [{ value: 5, identifier: 0 }];
    const result = variant10.generalize(input);
    expect(result).toEqual([5]);
  });

  test('should work with identify result', () => {
    const input = [1, 1, 2, 3, 3];
    const identified = variant10.identify(input);
    const generalized = variant10.generalize(identified);
    expect(generalized).toEqual([1, 1, 2, 3, 3]);
  });
});

describe('getArrayDataType', () => {
  test('should detect number type', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBe('number');
  });

  test('should detect string type', () => {
    const input = ['a', 'b', 'c'];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBe('string');
  });

  test('should detect mixed types', () => {
    const input = [1, 'a', 3];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBe('mixed');
  });

  test('should handle 2D array with same types', () => {
    const input = [[1, 2], [3, 4]];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBe('number');
  });

  test('should return undefined for inconsistent array sizes', () => {
    const input = [[1, 2], [3, 4, 5]];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBeUndefined();
  });

  test('should handle empty array', () => {
    const input = [];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBeUndefined();
  });

  test('should detect mixed types in 2D array', () => {
    const input = [[1, 2], ['a', 'b']];
    const result = variant10.getArrayDataType(input, x => typeof x);
    expect(result).toBe('mixed');
  });
});

describe('last', () => {
  test('should return last element', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.last(input);
    expect(result).toBe(4);
  });

  test('should return last string', () => {
    const input = ['a', 'b', 'c'];
    const result = variant10.last(input);
    expect(result).toBe('c');
  });

  test('should handle single element', () => {
    const input = [42];
    const result = variant10.last(input);
    expect(result).toBe(42);
  });

  test('should handle array with undefined', () => {
    const input = [1, 2, undefined];
    const result = variant10.last(input);
    expect(result).toBeUndefined();
  });
});

describe('initial', () => {
  test('should return all but last element', () => {
    const input = [1, 2, 3, 4];
    const result = variant10.initial(input);
    expect(result).toEqual([1, 2, 3]);
  });

  test('should handle single element', () => {
    const input = [5];
    const result = variant10.initial(input);
    expect(result).toEqual([]);
  });

  test('should handle empty array', () => {
    const input = [];
    const result = variant10.initial(input);
    expect(result).toEqual([]);
  });

  test('should handle strings', () => {
    const input = ['a', 'b', 'c', 'd'];
    const result = variant10.initial(input);
    expect(result).toEqual(['a', 'b', 'c']);
  });
});

describe('contains', () => {
  test('should return true when item exists', () => {
    const input = [1, 2, 3, 4];
    expect(variant10.contains(input, 3)).toBe(true);
  });

  test('should return false when item does not exist', () => {
    const input = [1, 2, 3, 4];
    expect(variant10.contains(input, 5)).toBe(false);
  });

  test('should work with strings', () => {
    const input = ['apple', 'banana', 'cherry'];
    expect(variant10.contains(input, 'banana')).toBe(true);
    expect(variant10.contains(input, 'grape')).toBe(false);
  });

  test('should work with string contains', () => {
    const str = 'hello world';
    expect(variant10.contains(str, 'world')).toBe(true);
    expect(variant10.contains(str, 'xyz')).toBe(false);
  });

  test('should handle empty array', () => {
    expect(variant10.contains([], 1)).toBe(false);
  });
});

describe('Integration tests', () => {
  test('should flatten then filter', () => {
    const input = [[1, 2, 3], [4, 5, 6]];
    const flattened = variant10.flatten(input);
    const filtered = variant10.filter(flattened, x => x > 3);
    expect(filtered).toEqual([4, 5, 6]);
  });

  test('should identify then generalize', () => {
    const input = [1, 1, 2, 2, 3];
    const identified = variant10.identify(input);
    const generalized = variant10.generalize(identified);
    expect(generalized).toEqual([1, 1, 2, 2, 3]);
  });

  test('should map then join', () => {
    const input = [1, 2, 3];
    const mapped = variant10.map(input, x => x * 2);
    const joined = variant10.join(mapped, '-');
    expect(joined).toBe('2-4-6');
  });

  test('should flatten then get last', () => {
    const input = [[1, 2], [3, 4]];
    const flattened = variant10.flatten(input);
    const lastElem = variant10.last(flattened);
    expect(lastElem).toBe(4);
  });

  test('should filter then check contains', () => {
    const input = [1, 2, 3, 4, 5];
    const filtered = variant10.filter(input, x => x > 2);
    expect(variant10.contains(filtered, 4)).toBe(true);
    expect(variant10.contains(filtered, 1)).toBe(false);
  });
});
