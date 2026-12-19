const fs = require('node:fs');
fs.mkdirSync('docs', {recursive:true});
fs.copyFileSync('LinkLens.html', 'docs/index.html');
console.log('Built docs/index.html');
