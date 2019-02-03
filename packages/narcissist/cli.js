const narcissist = require('.');

narcissist('igoradamenko').then(({ lastUpdate, stream }) => {
  console.log('last update date:', lastUpdate);
  stream.on('data', data => console.log(data));
});
