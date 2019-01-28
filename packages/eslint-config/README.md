# @igoradamenko/eslint-config

[![npm](https://img.shields.io/npm/v/@igoradamenko/eslint-config.svg)](https://www.npmjs.com/package/@igoradamenko/eslint-config)

## Installation

```sh
npx install-peerdeps --dev @igoradamenko/eslint-config
```

## Usage

By CLI:

```sh
eslint --cache -c node_modules/@igoradamenko/eslint-config/.eslintrc.js src/app
```

By config file (`.eslintrc.js`):

```js
module.exports = {
  extends: '@igoradamenko',
  env: {
    browser: true,
  },
  settings: {
    'import/resolver': {
      webpack: {
        config: 'config/webpack.config.dev.js',
      },
    },
  },
};
``` 
