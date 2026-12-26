// From this folder: npm install, then npm run build. It writes ../index.html
import {buildSync} from 'esbuild';
import {readFileSync, writeFileSync} from 'node:fs';
const js = buildSync({entryPoints: ['main.js'], bundle: true, minify: true, format: 'esm', write: false}).outputFiles[0].text.replaceAll('</script', '<\\/script');
const page = readFileSync('shell.html', 'utf8').replace('__FONT__', () => readFileSync('archivo.woff2').toString('base64')).replace('__JS__', () => js);
writeFileSync('../index.html', page);
