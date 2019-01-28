module.exports = function(val, path) {
  return path.toString()
    .split('.')
    .reduce(function (branch, key) { return (branch ? branch[key] : undefined); }, val);
};
