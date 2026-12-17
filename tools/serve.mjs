import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {requestFile, publicFiles} from './public.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp'};
const port = Number(process.env.PORT || 4173);
http.createServer(async (req,res) => {
  try {
    const {pathname,search} = new URL(req.url,'http://localhost');
    if (!pathname.endsWith('/') && publicFiles.has(pathname.slice(1) + '/index.html')) {
      res.writeHead(301, {Location: pathname + '/' + search}); res.end(); return;
    }
    const file = requestFile(pathname);
    if (!file) throw new Error('Not a public file');
    const data = await readFile(path.join(root,file));
    res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store'});
    res.end(data);
  } catch {
    res.writeHead(404,{'Content-Type':types['.html']}); res.end(await readFile(path.join(root,'404.html')));
  }
}).listen(port,'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:' + port));
