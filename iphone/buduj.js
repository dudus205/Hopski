// Składa wersję na iPhone'a: gra z ../www + wibracje i udostępnianie z src/native.js.
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const from = path.join(__dirname, '..', 'www'), to = path.join(__dirname, 'web');
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });
for (const f of ['sw.js', 'manifest.webmanifest', 'ikony']) fs.rmSync(path.join(to, f), { recursive: true, force: true });
esbuild.buildSync({ entryPoints: [path.join(__dirname, 'src/native.js')], bundle: true, minify: true, format: 'iife', outfile: path.join(to, 'native.js') });
const page = path.join(to, 'index.html'), mark = '<script>window.HOSTED=';
let html = fs.readFileSync(page, 'utf8');
if (html.split(mark).length !== 2) throw new Error('Brak miejsca na native.js w www/index.html');
html = html.replace(mark, '<script src="native.js"></script>\n' + mark).replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, '');
fs.writeFileSync(page, html);
console.log('Gotowe: iphone/web');
