import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
const root=process.argv[2]||path.resolve(import.meta.dirname,'../..');
const ids=['adventurer','lorelei','avataaars','open-peeps','pixel-art','bottts'];
const labels={adventurer:'Adventurer',lorelei:'Lorelei',avataaars:'Avataaars','open-peeps':'Open Peeps','pixel-art':'Pixel Art',bottts:'Bottts'};
const descriptions={adventurer:'Retrato de aventura',lorelei:'Traço ilustrado',avataaars:'Cartoon contemporâneo','open-peeps':'Ilustração expressiva','pixel-art':'Retrato retrô',bottts:'Autômato e robô'};
const catalog={};
for(const [i,id] of ids.entries()){
 const s=await import('@dicebear/'+id);
 const options={};
 for(const [key,p] of Object.entries(s.schema.properties)){
  if(p.type!=='array')continue;
  if(p.items?.enum){const values=p.items.enum;if(values.length>1||s.schema.properties[key+'Probability'])options[key]={values,optional:!!s.schema.properties[key+'Probability']};}
  else if(p.items?.pattern?.includes('a-fA-F0-9'))options[key]={colors:p.default||[]};
 }
 if(!options.backgroundColor)options.backgroundColor={colors:['18121d','38242c','6e343d','253754','29453e','ede1d1']};
 catalog[id]={name:labels[id],description:descriptions[id],creator:s.meta.creator,source:s.meta.source,license:s.meta.license.name,licenseUrl:s.meta.license.url,options};
 const source=`import {createAvatar} from '@dicebear/core';import * as style from '@dicebear/${id}';globalThis.AU_FORGE_ART??={};globalThis.AU_FORGE_ART[${JSON.stringify(id)}]=(options)=>createAvatar(style,options).toString();`;
 const result=await build({stdin:{contents:source,resolveDir:import.meta.dirname,sourcefile:id+'.js'},bundle:true,minify:true,format:'iife',platform:'browser',write:false,legalComments:'inline'});
 const notice=['core',id].map(n=>fs.readFileSync(path.join(import.meta.dirname,'node_modules','@dicebear',n,'LICENSE'),'utf8')).join('\n\n');
 const body=('/*! DiceBear 9.4.3; bundled license notices\n'+notice.replace(/\*\//g,'* /')+'\n*/\n'+result.outputFiles[0].text).replace(/<\/script/gi,'<\\/script');
 fs.writeFileSync(path.join(root,'apps-script','AvatarForgeArt'+(i+1)+'.html'),'<script type="text/javascript">\n'+body+'\n</script>\n');
}
const json=JSON.stringify(catalog,null,2)+'\n';
fs.writeFileSync(path.join(root,'docs','avatar-forge-catalog.json'),json);
for(const file of ['Index.html','Code.gs']){
 const p=path.join(root,'apps-script',file);
 let s=fs.readFileSync(p,'utf8');
 const marker='/* FORGE_CATALOG_START */';
 const end='/* FORGE_CATALOG_END */';
 const block=marker+'\nconst FORGE_CATALOG='+JSON.stringify(catalog)+';\n'+end;
 if(s.includes(marker))s=s.slice(0,s.indexOf(marker))+block+s.slice(s.indexOf(end)+end.length);
 else {const pos=file==='Index.html'?s.indexOf('const AVATAR_SPEC='):s.indexOf('const AVATAR_LIMITS=');if(pos<0)throw Error(file);s=s.slice(0,pos)+block+'\n'+s.slice(pos);}
 fs.writeFileSync(p,s);
}
console.log('Catalog styles:',Object.keys(catalog).length,'options',Object.values(catalog).reduce((n,s)=>n+Object.values(s.options).reduce((n,o)=>n+(o.values?.length||o.colors?.length||0),0),0));
