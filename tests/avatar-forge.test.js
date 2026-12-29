const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const catalog=JSON.parse(read('docs/avatar-forge-catalog.json'));
const html=read('apps-script/Index.html'),source=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\nsetupAppearance\(\);\s*setupDayRail\(\);\s*load\(\);\s*$/,'');
const ctx=vm.createContext({document:{addEventListener(){}},console});for(let i=1;i<=6;i++){const script=read('apps-script/AvatarForgeArt'+i+'.html').match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];vm.runInContext(script,ctx);}
vm.runInContext(source,ctx);
const run=s=>vm.runInContext(s,ctx),norm=s=>JSON.parse(JSON.stringify(s));
assert.deepEqual(norm(run('FORGE_CATALOG')),catalog);
const server=vm.createContext({});vm.runInContext(read('apps-script/Code.gs'),server);assert.deepEqual(norm(vm.runInContext('FORGE_CATALOG',server)),catalog);
const normalize=v=>{server.value=v;return vm.runInContext('normalizeAvatar_(value)',server)};
const lp='lp1:102110000000000';assert.equal(normalize(lp),lp);
const a=run('decodeForge("'+lp+'")');assert.equal(a.looks.lowpoly,lp);
let count=0;
for(const [id,style] of Object.entries(catalog)){
 const base=run('forgeDefaultLook('+JSON.stringify(id)+')');
 ctx.id=id;ctx.look=base;const svg=run('forgeSvg(id,look)');assert.match(svg,/^<svg/);assert.match(svg,/<\/svg>$/);assert.equal(svg,run('forgeSvg(id,look)'));
 assert.ok(!/<script\b|<foreignObject\b|\b(?:href|src)="https?:/i.test(svg),'SVG has no remote content');
 for(const [key,spec] of Object.entries(style.options)){
  const vals=spec.values?[...spec.values,...(spec.optional?['none']:[])]:spec.colors.filter(v=>/^[a-f0-9]{6}$/i.test(v));
  for(const v of vals){ctx.look={...base,parts:{[key]:v}};const out=run('forgeSvg(id,look)');assert.match(out,/^<svg/);assert.ok(!/<script\b|\bNaN\b|undefined/.test(out),id+':'+key+':'+v);count++}
  if(spec.optional){ctx.look={...base,parts:{[key]:'none'}};assert.equal(run('forgeOptions(id,look)')[key+'Probability'],0);ctx.look={...base,parts:{[key]:spec.values[0]}};assert.equal(run('forgeOptions(id,look)')[key+'Probability'],100);}
 }
 a.looks[id]={seed:'preset-'+id,parts:{}};a.active=id;const code='af2:'+JSON.stringify(a);assert.deepEqual(JSON.parse(normalize(code).slice(4)),norm(a));ctx.value=code;assert.match(run('avatarView(value)'),/data:image\/svg\+xml/);
}
assert.equal(Object.keys(a.looks).length,7);assert.equal(a.looks.lowpoly,lp);
const attack=bad=>assert.throws(()=>normalize('af2:'+JSON.stringify(bad)),/avatar inválida|Configuração/);
attack({...a,active:'unknown'});attack({...a,looks:{...a.looks,adventurer:{seed:'<script>',parts:{}}}});attack({...a,looks:{...a.looks,adventurer:{seed:'good',parts:{hair:'<svg>'}}}});attack({...a,looks:{...a.looks,adventurer:{seed:'good',parts:{hairColor:'url(https://evil.test)'}}}});attack({...a,looks:{...a.looks,adventurer:{seed:'good',parts:{hair:'none',unknown:'x'}}}});
assert.throws(()=>normalize('af2:'+JSON.stringify(a)+'x'));
assert.match(run('avatarEditor("'+lp+'")'),/Estúdio de personagens/);for(const id of Object.keys(catalog))assert.match(run('forgeGallery(forgeDraft)'),new RegExp('data-id="'+id+'"'));
assert.equal(run('forgeDraft.looks.lowpoly'),lp);
assert.match(read('apps-script/Code.gs'),/createTemplateFromFile\('Index'\)\.evaluate\(\)/);
for(let i=1;i<=6;i++)assert.ok(html.includes("createHtmlOutputFromFile('AvatarForgeArt"+i+"')"));
console.log('PASS: Avatar Forge: 7 styles, '+count+' valid variations, local rendering, legacy compatibility, server validation, saved looks and template wiring.');
