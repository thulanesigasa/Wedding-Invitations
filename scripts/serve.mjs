import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname, sep } from 'node:path';
const root = resolve(process.argv[2] ?? '.');
const port = Number(process.env.PORT ?? 3000);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
createServer(async (req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'");
  try {
    if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405);return res.end();}
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let file=resolve(root,'.'+pathname);
    const rel=relative(root,file);
    if (isAbsolute(rel)||rel==='..'||rel.startsWith('..'+sep)||rel.split(sep).some(x=>x.startsWith('.')||['node_modules','scripts','tests','docs'].includes(x))) {res.writeHead(404);return res.end('Not found');}
    if ((await stat(file)).isDirectory()) file=resolve(file,'index.html');
    if (!mime[extname(file)]) {res.writeHead(404);return res.end('Not found');}
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]});
    res.end(req.method==='HEAD'?undefined:body);
  } catch {res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Wedding Invitations: http://localhost:'+port));
