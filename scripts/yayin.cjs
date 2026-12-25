// Tüm adresler de aynı Expo uygulamasını açar. Ekranı Expo Router seçer.
const fs = require('node:fs');
const crypto = require('node:crypto');
const base = require('../app.json').expo.experiments.baseUrl + '/';
process.chdir('dist');
const html = fs.readFileSync('index.html','utf8').replace('<head>', '<head>\n    <base href="'+base+'">');
for (const name of ['index.html','explore.html','ders.html','404.html']) fs.writeFileSync(name,html);

// Expo her derlemede farklı isimli JS dosyaları üretebilir.
const files = fs.readdirSync('.', {recursive:true}).filter(f =>
  fs.statSync(f).isFile() && !['sw.js','404.html','explore.html','ders.html'].includes(f) && !f.endsWith('.map')
).sort();
const hash = crypto.createHash('sha256');
for (const file of [...files,'sw.js']) hash.update(file).update(fs.readFileSync(file));
const version = hash.digest('hex').slice(0,12);
const assets = files.map(f => './'+f.split('\\').join('/'));
const worker = fs.readFileSync('sw.js','utf8').replace('DEV_VERSION',version)
  .replace('/*DOSYALAR*/', JSON.stringify(assets).slice(1,-1));
fs.writeFileSync('sw.js',worker);
console.log('Çevrimdışı dosya sayısı', assets.length);
