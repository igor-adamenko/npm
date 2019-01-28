module.exports = {
  extends: 'airbnb',
  globals: {
    // React
    b: true,
    Component: true,
    Fragment: true,
    PropTypes: true,
    PureComponent: true,
    React: true,
    ReactDOM: true,

    // ENV variables
    BASE_PATH: true,
  },
  rules: {
    // don't like it
    'arrow-parens': 'off',

    // it's in the way of BEM
    camelcase: 'off',

    // it's fine not to use static methods
    'class-methods-use-this': 'off',

    // obstructs requires of files in JSX
    'global-require': 'off',

    // don't like it
    'max-len': 'off',

    // sometimes it's fine
    'no-console': 'off',

    // don't like it
    'no-mixed-operators': 'off',

    // ++ is fine
    'no-plusplus': 'off',

    // like it in this way
    'no-return-assign': ['error', 'except-parens'],

    // sometimes it's fine
    'no-use-before-define': ['error', {
      functions: false,
      classes: false
    }],

    // to keep multiline objects consistent
    'object-curly-newline': ['error', {
      multiline: true,
      consistent: true,
    }],

    // don't like it
    'prefer-destructuring': 'off',

    // to be sure that all deps are described in package.json correctly
    'import/no-extraneous-dependencies': ['error', {
      devDependencies: true,
      optionalDependencies: false,
    }],

    // don't see anything bad in loader syntax
    'import/no-webpack-loader-syntax': 'off',

    // don't prefer
    'import/prefer-default-export': 'off',

    // don't like it
    'import/named': 'off',

    // and this
    'react/destructuring-assignment': 'off',

    // sometimes it's find
    'react/forbid-prop-types': 'off',

    // don't like it
    'react/jsx-closing-tag-location': 'off',

    // to be sure that all global variables are used correctly
    'react/jsx-no-undef': [2, { allowGlobals: true }],

    // don't work with &nbsp;, etc
    'react/jsx-one-expression-per-line': 'off',

    // it's in the way of BEM
    'react/jsx-pascal-case': 'off',

    // don't like all these spaces
    'react/jsx-tag-spacing': ['error', {
      closingSlash: 'never',
      beforeSelfClosing: 'never',
      afterOpening: 'never',
      beforeClosing: 'never',
    }],

    // it's better to transform to stateless during transpiling
    'react/prefer-stateless-function': 'off',

    // not sure that it's useful
    'react/require-default-props': 'off',

    // same as in airbnb conf, but with less strict
    'react/sort-comp': ['error', {
      order: [
        'static-methods',
        'instance-variables',
        'lifecycle',
        'instance-methods',
        'everything-else',
        'rendering',
      ],
      groups: {
        lifecycle: [
          'displayName',
          'propTypes',
          'contextTypes',
          'childContextTypes',
          'mixins',
          'statics',
          'defaultProps',
          'constructor',
          'getDefaultProps',
          'getInitialState',
          'state',
          'getChildContext',
          'componentWillMount',
          'componentDidMount',
          'componentWillReceiveProps',
          'shouldComponentUpdate',
          'componentWillUpdate',
          'componentDidUpdate',
          'componentWillUnmount',
        ],
        rendering: [
          '/^render.+$/',
          'render'
        ],
      },
    }],

    // deprecated
    'jsx-a11y/label-has-for': 'off',

    // it's better to think about this things by yourself
    'no-param-reassign': 'off',

    // sometimes it's fine
    'react/no-array-index-key': 'off',

    // don't need all of these
    'jsx-a11y/accessible-emoji': 'off',
    'jsx-a11y/anchor-has-content': 'off',
    'jsx-a11y/aria-activedescendant-has-tabindex': 'off',
    'jsx-a11y/click-events-have-key-events': 'off',
    'jsx-a11y/iframe-has-title': 'off',
    'jsx-a11y/img-redundant-alt': 'off',
    'jsx-a11y/interactive-supports-focus': 'off',
    'jsx-a11y/label-has-associated-control': 'off',
    'jsx-a11y/media-has-caption': 'off',
    'jsx-a11y/mouse-events-have-key-events': 'off',
    'jsx-a11y/no-access-key': 'off',
    'jsx-a11y/no-autofocus': 'off',
    'jsx-a11y/no-interactive-element-to-noninteractive-role': 'off',
    'jsx-a11y/no-noninteractive-element-interactions': 'off',
    'jsx-a11y/no-noninteractive-element-to-interactive-role': 'off',
    'jsx-a11y/no-noninteractive-tabindex': 'off',
    'jsx-a11y/no-onchange': 'off',
    'jsx-a11y/no-static-element-interactions': 'off',
    'jsx-a11y/tabindex-no-positive': 'off',
  },
};
