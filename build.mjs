// Copies site/ to dist/ and fills in the site's own address (previews need a full one) and the app's download link.
import { cpSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'localhost'}`;
const apk = existsSync('apk-link.txt') ? readFileSync('apk-link.txt', 'utf8').trim() : '';
if (apk && !/^https:\/\/[^\s"'<>]+$/.test(apk)) throw new Error('apk-link.txt must hold one https link');
const gone = apk ? 'NOAPK' : 'APK';
rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
for (const page of ['index.html', 'j.html', '404.html']) {
  const text = readFileSync(`dist/${page}`, 'utf8')
    .replace(new RegExp(`<!--${gone}-->.*?<!--/${gone}-->`, 'gs'), '')
    .replace(/<!--\/?(NO)?APK-->/g, '')
    .replaceAll('__APK__', () => apk.replaceAll('&', '&amp;'))
    .replaceAll('__SITE__', site);
  writeFileSync(`dist/${page}`, text);
}
console.log(`Built for ${site}, ${apk ? 'with' : 'without'} a download link`);
