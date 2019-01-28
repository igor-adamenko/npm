# @igoradamenko/get-plural

[![npm](https://img.shields.io/npm/v/@igoradamenko/get-plural.svg)](https://www.npmjs.com/package/@igoradamenko/get-plural)

## Installation

```sh
npm i --save @igoradamenko/get-plural
```

## Usage

```js
import getPlural from '@igoradamenko/get-plural';

const n = 5;
console.log(`${n} ${getPlural(n, 'пакет', 'пакета', 'пакетов')}`); // 5 пакетов
```
