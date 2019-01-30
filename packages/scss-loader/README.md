# @igoradamenko/scss-loader

[![npm](https://img.shields.io/npm/v/@igoradamenko/sass-loader.svg)](https://www.npmjs.com/package/@igoradamenko/sass-loader)

It uses [sass-loader](https://github.com/webpack-contrib/sass-loader) inside, and two “preloaders” for it.

The first preloader adds `$b` variable with a current BEM block name as a value.
It tries to find it using recursive file system tree search from current file to `/`.

The second preloader adds `@imports` of all paths listed in `pathsToImports` option.

Everything else is just a regular sass-loader. 

**Works with SCSS only.**

## Installation

```sh
npm i --save @igoradamenko/sass-loader
```

## Usage

```js
// webpack.config.js
const sass = require('sass');
const fiber = require('fibers');

module.exports = {
  // ...
  module: {
    rules: [
      // ...
      {
        test: /\.scss$/,
        use: [
          // ...
          {
            loader: '@igoradamenko/scss-loader',
            options: {
              implementation: sass,
              fiber,
              sourceMap: true,
              includePaths: [
                'absolute/path/to/files'
              ],
              // ↑ optional things here; 
              // just to clarify that you can pass them through this loader to sass-loader
              
              pathsToImport: [
                'path/to/some/scss/file'
              ],
              // ↑ option for second “preloader” 
            },
          },
          // ...
        ],
      },
      // ...
    ],
  },
  // ...
};
```

## Example

Let's say you have a file tree kind of this:

```text

common
└── variables.scss
components
└── block
    └── __elem
        └── block__elem.scss
```

`block__elem.scss`:

```scss
#{$b}__elem {
  color: $mainColor;
}
```

`variables.scss`:

```scss
$mainColor: red;
```

And you also have the loader configured in this way:

```js
// ...
{
  loader: '@igoradamenko/scss-loader',
  options: {
    // ...
    pathsToImport: [
      'path/to/common/variables.scss'
    ],
  },
},
// ...
```

On build stage your `block__elem.scss` will be changed step-by-step:

1. `$b` will be prepended:

    ```scss
    $b: 'block';   
 
    #{$b}__elem {
      color: $mainColor;
    }
    ``` 
    
2. Then `@import` to `variables.scss` will be prepended:

    ```scss
    @import 'path/to/common/variables.scss';   
 
    $b: 'block';   
 
    #{$b}__elem {
      color: $mainColor;
    }
    ``` 
    
3. Finally, sass-loader will compile your file using Sass renderer, and you will get this:

    ```css
    .block__elem {
      color: red;
    }
    ``` 
