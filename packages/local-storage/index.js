function MemoryStorage() {
  this.storage = {};

  Object.defineProperty(this, 'length', {
    get: function() {
      return Object.keys(this.storage).length;
    }
  });

  this.getItem = function(key) {
    return this.storage[key.toString()];
  };

  this.setItem = function(key, value) {
    this.storage[key.toString()] = value.toString();
  };

  this.removeItem = function(key) {
    delete this.storage(key.toString())
  };

  this.clear = function() {
    this.storage = {};
  };
}

function getStorage() {
  var randomItem = Math.random().toString();
  var LS = window.localStorage;

  try {
    LS.setItem(randomItem, '1');
    LS.removeItem(randomItem);
  } catch (e) {
    return new MemoryStorage();
  }

  return LS;
}

module.exports = getStorage();
