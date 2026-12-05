const fs = require('fs');
fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www', { recursive: true });
fs.cpSync('src', 'www', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');
