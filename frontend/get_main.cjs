const fs = require('fs');
const path = './src/components/ShopSmart.jsx';
const content = fs.readFileSync(path, 'utf8');

const mainStart = content.indexOf('<main');
const mainEnd = content.indexOf('</main>') + 7;
console.log(`Main tag goes from ${mainStart} to ${mainEnd}. Length: ${mainEnd - mainStart}`);
