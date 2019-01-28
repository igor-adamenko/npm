# @igoradamenko/get-object-path

[![npm](https://img.shields.io/npm/v/@igoradamenko/get-object-path.svg)](https://www.npmjs.com/package/@igoradamenko/get-object-path)

## Installation

```sh
npm i --save @igoradamenko/get-object-path
```

## Usage

```js
import getObjectPath from '@igoradamenko/get-object-path';

const obj = {
  a: 1,
  b: 2,
  c: {
    d: 1,
    e: 2,
    f: {
      g: 1,
      h: 2,
      i: 3,
    },
  },
};

console.log(getObjectPath(obj, 'c.f.i')); // 3
```
