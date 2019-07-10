# @igoradamenko/local-storage

[![npm](https://img.shields.io/npm/v/@igoradamenko/local-storage.svg)](https://www.npmjs.com/package/@igoradamenko/local-storage)

Fallback for Local Storage which makes it possible to read/write to a plain 
object instead of localStorage when it's not available (e.g. in Safari Private 
Browsing Mode).

## Installation

```sh
npm i --save @igoradamenko/local-storage
```

## Usage

```js
import LS from '@igoradameko/local-storage';

const key = LS.getItem('key'); // do everything you wanna do with Local Storage
```

## Browsers Support

It uses [`Object.keys`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) 
and [`Object.defineProperty`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty), 
so works only in IE9+.
