# @igoradamenko/stylelint-config

[![npm](https://img.shields.io/npm/v/@igoradamenko/stylelint-config.svg)](https://www.npmjs.com/package/@igoradamenko/stylelint-config)

## Installation

```sh
npx install-peerdeps --dev @igoradamenko/stylelint-config
```

## Usage

By CLI:

```sh
stylelint "src/**/*.scss" --syntax scss --cache --config node_modules/@igoradamenko/stylelint-config/.stylelintrc
```

By config file (`.stylelintrc`):

```json
{
  "extends": "@igoradamenko/stylelint-config"
}
``` 
