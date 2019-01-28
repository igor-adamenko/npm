module.exports = function(obj) {
  var keysToOmit = [].slice.call(arguments, 1) || [];

  return Object.keys(obj)
    .reduce(function(acc, key) {
      if (keysToOmit.indexOf(key) === -1) acc[key] = obj[key];
      return acc;
    }, {});
};
