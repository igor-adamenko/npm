# @igoradamenko/omit

[![npm](https://img.shields.io/npm/v/@igoradamenko/omit.svg)](https://www.npmjs.com/package/@igoradamenko/omit)

## Installation

```sh
npm i --save @igoradamenko/omit
```

## Usage

```js
import omit from '@igoradamenko/omit';

console.log(omit({ a: 1, b: 2, c: 3 }, 'a', 'b')); // { c: 3 }
```
