import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname, sep } from 'node:path';
const root=resolve(process.argv[2]??'out');
const port=Number(process.env.PORT??3000);
const policy=JSON.parse(await readFile(resolve(root,'security-headers.json'),'utf8'));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.ttf':'font/ttf','.woff':'font/woff','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.ics':'text/calendar; charset=utf-8'};
const server=createServer(async(req,res)=>{
 for(const [key,value] of Object.entries(policy.headers))res.setHeader(key,value);
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=resolve(root,'.'+pathname);let rel=relative(root,file);
  if(isAbsolute(rel)||rel==='..'||rel.startsWith('..'+sep)||rel.split(sep).some(x=>x.startsWith('.'))||['security-headers.json','_headers'].includes(rel)){res.writeHead(404);return res.end('Not found');}
  if((await stat(file)).isDirectory())file=resolve(file,'index.html');
  rel=relative(root,file).split(sep).join('/');
  if(!mime[extname(file)]){res.writeHead(404);return res.end('Not found');}
  if(policy.pages[rel])res.setHeader('Content-Security-Policy',policy.pages[rel]);
  const body=await readFile(file);
  if(res.destroyed||res.writableEnded||res.headersSent)return;
  res.writeHead(200,{'Content-Type':mime[extname(file)],'Cache-Control':rel.startsWith('_next/static/')?'public, max-age=31536000, immutable':'no-cache'});
  res.end(req.method==='HEAD'?undefined:body);
 } catch {
  // A client can abort a lazy photo request while file I/O is pending. Never
  // write a second response, and read the error document before committing headers.
  if(res.destroyed||res.writableEnded||res.headersSent)return;
  const body=await readFile(resolve(root,'404.html')).catch(()=>null);
  if(res.destroyed||res.writableEnded||res.headersSent)return;
  res.setHeader('Content-Security-Policy',policy.pages['404.html']??"default-src 'none'");
  res.writeHead(404,{'Content-Type':body?'text/html; charset=utf-8':'text/plain; charset=utf-8'});
  res.end(req.method==='HEAD'?undefined:body??'Not found');
 }
});
server.listen(port,'127.0.0.1',()=>{
 const address=server.address();
 console.log('Wedding Invitations: http://localhost:'+(typeof address==='object'&&address?address.port:port));
});
