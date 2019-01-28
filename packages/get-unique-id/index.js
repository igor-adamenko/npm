var lastId = 0;

module.exports = function(prefix) {
  prefix = prefix || 'id';
  return prefix + '-' + lastId++;
};
