const https = require('https');
const stream = require('stream');
const fs = require('fs');

const userPackages = require('npm-user-packages');
const Bottleneck = require('bottleneck');

const API_BASE_URL = 'https://api.npmjs.org/downloads/range';

const BASE_RANGE_URL = `${API_BASE_URL}/1000-01-01:3000-01-01`;
const POINT_TEST_URL = `${API_BASE_URL}/last-day/chalk`;

const CACHE_FILE = '.cache.json';

module.exports = narcissist;

const limiter = new Bottleneck({
  minTime: 333
});

const get = limiter.wrap(https.get);

let cache;

try {
  cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
} catch (e) {
  cache = {
    lastUpdate: '',
    packages: {},
  };
}


function narcissist(username) {
  const getLastDay = () => new Promise((resolve, reject) => {
    get(POINT_TEST_URL, res => {
      let result = '';

      res.on('error', reject)
        .on('data', data => (result += data.toString()))
        .on('end', () => {
          try {
            const data = JSON.parse(result);
            resolve(data.start)
          } catch(e) {
            reject(e);
          }
        });
    });
  });

  const getUserPackages = lastUpdate => new Promise((resolve) => {
    const resultStream = new stream.Stream();

    resolve({ lastUpdate, stream: resultStream });

    setTimeout(() => {
      if (cache.lastUpdate === lastUpdate) {
        Object.keys(cache.packages).forEach(title => {
          resultStream.emit('data', { title, downloads: cache.packages[title].total });
        });

        resultStream.emit('end');

        return;
      }

      userPackages(username).then(packages => {
        const packageTitles = packages.map(x => x.name);
        let requestsCounter = 0;

        packageTitles.forEach(title => {
          get(`${BASE_RANGE_URL}/${title}`, res => {
            let result = '';
            let downloads = 0;

            res
              .on('error', console.error.bind(console))
              .on('data', data => (result += data.toString()))
              .on('end', () => {
                const data = JSON.parse(result);

                cache.packages[title] = cache.packages[title] || { downloads: [] };
                cache.packages[title].downloads = [
                  ...cache.packages[title].downloads,
                  ...(data.downloads.filter(x => x.day > cache.lastUpdate)),
                ];

                downloads = cache.packages[title].downloads.reduce((acc, x) => (acc += x.downloads), 0);

                resultStream.emit('data', { title, downloads });

                cache.packages[title].total = downloads;

                if (++requestsCounter === packageTitles.length) {
                  resultStream.emit('end');
                  cache.lastUpdate = lastUpdate;

                  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
                }
              });
          });
        });
      });
    })
  });

  return getLastDay().then(getUserPackages);
}
