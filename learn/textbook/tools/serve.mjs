// Optional zero-dependency static server: node tools/serve.mjs [port]  → http://localhost:8080
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..'); const port = +process.argv[2] || 8080;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.stl':'model/stl','.3mf':'model/3mf','.glb':'model/gltf-binary','.obj':'text/plain','.scad':'text/plain','.md':'text/markdown; charset=utf-8'};
http.createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, path.normalize(p)); if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, {'Content-Type': types[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('Angolon Plus textbook on http://localhost:' + port));
