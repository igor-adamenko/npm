const path = require('path');
const loaderUtils = require('loader-utils');
const sassLoader = require('sass-loader');

module.exports = function(source) {
  const sourceBPatched = bLoader.call(this, source);
  const sourceImportsPatched = importsLoader.call(this, sourceBPatched);

  return sassLoader.call(this, sourceImportsPatched);
};

function importsLoader(source) {
  const { pathsToImport = [] } = loaderUtils.getOptions(this);
  return pathsToImport.map(x => `@import '${x}';`).join('\n') + source;
}

function bLoader(source) {
  const resourceDir = path.dirname(this.resourcePath);
  const blockName = findBlockName(resourceDir);

  if (blockName) {
    return `$b: ${blockName};\n\n${source}`;
  }

  return source;
}

function findBlockName(dir) {
  const name = path.basename(dir);

  if (!name.match(/^_/)) {
    return name;
  }

  return findBlockName(path.join(dir, '..'));
}
