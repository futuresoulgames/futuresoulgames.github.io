import path from 'node:path';
import {routes} from './content.mjs';

export const pages = ['404.html','privacy.html','en/privacy/index.html',...['','en/'].flatMap(prefix =>
  Object.values(routes).map(route => prefix + route + 'index.html')
)];
export const publicFiles = new Set([...pages, '.nojekyll']);
export function requestFile(urlPath) {
  const pathname = decodeURIComponent(urlPath);
  const relative = pathname.slice(1) + (pathname.endsWith('/') ? 'index.html' : '');
  if (relative.includes('\\') || relative.includes('..') || path.isAbsolute(relative)) return null;
  if (publicFiles.has(relative) || /^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:css|js|svg|webp)$/.test(relative)) return relative;
  return null;
}
