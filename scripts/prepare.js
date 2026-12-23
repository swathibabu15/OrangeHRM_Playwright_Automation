const fs = require('fs');
const path = require('path');

for (const directory of ['test-results', 'playwright-report']) {
  fs.mkdirSync(path.join(process.cwd(), directory), { recursive: true });
}
