import {readFile, stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {games, origin, routes, showOneStoreBetaPlan} from './content.mjs';
import {pages, requestFile} from './public.mjs';
import {screenshots} from './screenshots.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const html = new Map(await Promise.all(pages.map(async file => [file,await readFile(path.join(root,file),'utf8')])));
const issues = [];
execFileSync(process.execPath,[path.join(root,'tools/render.mjs'),'--check'],{stdio:'inherit'});
for (const [file,body] of html) {
  const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  if (new Set(ids).size !== ids.length || (body.match(/<h1(?:\s|>)/g)||[]).length !== 1) issues.push(file+': IDs or primary heading');
  if (!/<html lang="(?:ko|en)"/.test(body) || !body.includes('name="viewport"') || !body.includes('<title>')) issues.push(file+': language or metadata');
  if (/<iframe\b|<script\b(?! src="\/assets\/media-viewer\.js" defer>)/.test(body)) issues.push(file+': unexpected active content');
  const url = new URL('/'+file.replace(/index\.html$/,''),origin);
  const links = [...body.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1]);
  for (const [,set] of body.matchAll(/srcset="([^"]+)"/g)) links.push(...set.split(',').map(s=>s.trim().split(/\s+/)[0]));
  for (const link of links) {
    const target = new URL(link,url);
    if (target.origin !== origin) continue;
    const local = requestFile(target.pathname);
    try {
      if (!local || !(await stat(path.join(root,local))).isFile()) throw new Error();
      if (target.hash && !html.get(local)?.includes('id="'+target.hash.slice(1)+'"')) issues.push(file+': missing anchor '+link);
    } catch { issues.push(file+': missing '+link); }
  }
  for (const [,tag] of body.matchAll(/(<img\b[^>]*>)/g)) {
    if (!tag.includes(' alt="') || !tag.includes(' width="') || !tag.includes(' height="')) issues.push(file+': incomplete image');
  }
}
for (const id of ['home','about','games','contact','main']) {
  if (!html.get('index.html').includes('id="'+id+'"')) issues.push('Legacy anchor '+id);
}
const home = html.get('index.html');
if (!home.includes('SEARCH_CONSOLE_VERIFICATION') || (home.match(/name="google-site-verification"/g)||[]).length !== 1 || !home.includes('content="snJGRO5HhZDJZV8TxJEwstwvUQok6x0NwFNLcMkHjxc"')) issues.push('Search Console tag');
if (screenshots.length < 5 || new Set(screenshots.map(s=>s.file)).size !== screenshots.length) issues.push('Expected at least five distinct gameplay captures');
for (const game of games) {
  if (game.gameplayVideoUrl && !/^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}$/.test(game.gameplayVideoUrl)) issues.push('Invalid YouTube URL for '+game.id);
}
for (const key of Object.keys(routes)) {
  for (const locale of ['ko','en']) {
    const file = (locale === 'en' ? 'en/' : '') + routes[key] + 'index.html';
    if (!html.get(file).includes('hreflang="en"') || !html.get(file).includes('hreflang="ko"')) issues.push(file+': missing language links');
  }
}
for (const prefix of ['', 'en/']) {
  const studio = html.get(prefix + routes.studio + 'index.html');
  const gallery = html.get(prefix + routes.gallery + 'index.html');
  const detail = html.get(prefix + routes['elysia-queens-tactics'] + 'index.html');
  const news = html.get(prefix + routes.news + 'index.html');
  for (const [section,body] of [['news',news],['detail',detail]]) {
    if (body.includes('id="beta"') !== showOneStoreBetaPlan) issues.push(prefix+section+': beta visibility');
    if (!showOneStoreBetaPlan && /베타게임존|Beta Game Zone|#beta|class="beta-panel"/i.test(body)) issues.push(prefix+section+': beta plan still present');
  }
  if (detail.includes('href="#beta"') !== showOneStoreBetaPlan) issues.push(prefix+'detail: beta navigation');
  if (!studio.includes('id="founder"') || !studio.includes('href="/assets/media/founder-desk-1600.webp"')) issues.push(prefix+'studio: missing founder section or full photograph');
  if (!gallery.includes('id="artwork"') || !gallery.includes('id="screenshots"')) issues.push(prefix+'gallery: missing visual section');
  for (const shot of screenshots) {
    for (const [section,body] of [['gallery',gallery],['detail',detail]]) {
      if (!body.includes('href="/assets/media/'+shot.file+'.webp"') ||
          !body.includes('src="/assets/media/'+shot.file+'-thumb.webp"')) {
        issues.push(prefix+section+': missing capture or thumbnail '+shot.file);
      }
    }
  }
}
if (issues.length) { console.error(issues.join('\n')); process.exitCode = 1; }
else console.log('PASS: '+pages.length+' static pages, local links, responsive images, submission routes, legacy anchors, Search Console tag and '+screenshots.length+' distinct gameplay screenshots.');
