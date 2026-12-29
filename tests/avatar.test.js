const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const h=fs.readFileSync(path.join(__dirname,'../apps-script/Index.html'),'utf8');
let source=h.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(source);
source=source.replace(/\nsetupAppearance\(\);\s*setupDayRail\(\);\s*load\(\);\s*$/,'');
const context=vm.createContext({document:{addEventListener(){}},console});
vm.runInContext(source,context);
const run=x=>vm.runInContext(x,context);
const defaults=run('encodeAvatar(AVATAR_DEFAULT)');assert.match(defaults,/^lp1:[0-9a-z]{15}$/);
assert.equal(run('encodeAvatar(decodeAvatar("⚔️"))'),defaults);
const keys=run('AVATAR_KEYS.slice()'),counts=run('AVATAR_KEYS.map(k=>AVATAR_SPEC[k].length)');
const old=run('avatarView("gi:magic")');assert.match(old,/<svg/);assert.ok(!old.includes('gi:magic'));
const rendered=run('avatarSVG(AVATAR_DEFAULT)');assert.match(rendered,/viewBox="0 0 240 320"/);
for(let i=0;i<keys.length;i++){
 let variants=new Set();for(let j=0;j<counts[i];j++){let k=keys[i];let svg=run('avatarSVG({...AVATAR_DEFAULT,'+k+':'+j+'})');assert.match(svg,/<\/svg>$/);assert.ok(!/undefined|NaN|<script/.test(svg));let code=run('encodeAvatar({...AVATAR_DEFAULT,'+k+':'+j+'})');assert.equal(run('encodeAvatar(decodeAvatar("'+code+'"))'),code);variants.add(svg);}
 if(keys[i]!=='hairColor')assert.equal(variants.size,counts[i],keys[i]+' has distinct variants');
}
let maxCode=run('encodeAvatar(Object.fromEntries(AVATAR_KEYS.map(k=>[k,AVATAR_SPEC[k].length-1])))');assert.equal(run('encodeAvatar(decodeAvatar("'+maxCode+'"))'),maxCode);assert.equal(run('encodeAvatar(decodeAvatar("lp1:zzzzzzzzzzzzzzz"))'),defaults);
let editor=run('avatarEditor(AVATAR_DEFAULT)');assert.match(editor,/Personalizar|avatar-customizer/);for(let key of keys)assert.ok(editor.includes('data-avatar-key="'+key+'"'));
assert.ok(!editor.includes('Emblema (emoji)'));assert.match(run('avatarView("gi:magic")'),/lowpoly-svg/);
console.log('PASS: '+keys.length+' avatar controls, '+counts.reduce((a,b)=>a+b,0)+' options; legacy migration, encoding, SVG and editor.');
