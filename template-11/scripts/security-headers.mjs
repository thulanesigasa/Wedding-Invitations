import { createHash } from 'node:crypto';
import { readdir,readFile,writeFile } from 'node:fs/promises';
import { resolve,relative,join,sep } from 'node:path';
const root=resolve('out');
const headers={
 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'no-referrer',
 'X-Frame-Options':'DENY',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
};
const hash = source=>"'sha256-"+createHash('sha256').update(source).digest('base64')+"'";
const unique = items=>[...new Set(items)];
export function pagePolicy(html){
 const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/(?:^|\s)src\s*=/i.test(m[1])).map(m=>hash(m[2]));
 const styles=[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>hash(m[1]));
 return ["default-src 'self'","script-src 'self' "+unique(scripts).join(' '),"style-src 'self' "+unique(styles).join(' '),"img-src 'self' data:","font-src 'self'","connect-src 'self'","object-src 'none'","form-action 'none'","base-uri 'none'","frame-ancestors 'none'"].map(s=>s.trim()).join('; ');
}
async function* files(directory){
 for(const entry of await readdir(directory,{withFileTypes:true})){
  const filepath=join(directory,entry.name);
  if(entry.isDirectory())yield* files(filepath);
  else if(entry.name.endsWith('.html'))yield filepath;
 }
}
const pages={};
const lines=['/*',...Object.entries(headers).map(([k,v])=>'  '+k+': '+v),''];
for await(const filepath of files(root)){
 const name=relative(root,filepath).split(sep).join('/');
 const url=name==='index.html'?'/':name.endsWith('/index.html')?'/'+name.slice(0,-'index.html'.length):'/'+name;
 const policy=pagePolicy(await readFile(filepath,'utf8'));
 pages[name]=policy;
 lines.push(url,'  Content-Security-Policy: '+policy,'');
}
await writeFile(join(root,'_headers'),lines.join('\n'));
await writeFile(join(root,'security-headers.json'),JSON.stringify({headers,pages},null,2));
console.log('Generated CSP for '+Object.keys(pages).length+' HTML files.');

