const { execSync } = require('child_process');

const name = process.argv[2];

if (!name) process.exit(1);

execSync(`mkdir packages/${name}`);
execSync(`cp template/* packages/${name}`);
execSync(`sed -i '' 's/package-name/${name}/g' packages/${name}/*`);
