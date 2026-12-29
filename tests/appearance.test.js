const fs=require('fs'),vm=require('vm'),assert=require('assert');
let source=fs.readFileSync(require('node:path').join(__dirname,'../apps-script/Index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];new Function(source);
source=source.replace(/\nsetupAppearance\(\);\s*setupDayRail\(\);\s*load\(\);\s*$/,'');
const styles={},data={},storage={};const dialog={open:false};let context=vm.createContext({document:{addEventListener(){},getElementById:()=>dialog,documentElement:{style:{setProperty:(k,v)=>styles[k]=v},dataset:data}},localStorage:{setItem:(k,v)=>storage[k]=v,getItem:k=>storage[k]},console});
vm.runInContext(source,context);
let results=vm.runInContext('THEME_PALETTES.flatMap(p=>["dark","light"].map(m=>({id:p.id,mode:m,colors:themeTokens(p.id,m)})))',context);
const lum=c=>{let a=c.slice(1,7).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]};const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
assert.equal(results.length,20);
for(let {id,mode,colors:t} of results){for(let [a,b] of [['ink','card-top'],['muted','card-top'],['accent','card-top'],['on-accent','accent'],['on-accent','accent-hover']]){let q=ratio(t[a],t[b]);if(q<4.5)throw Error(id+' '+mode+' '+a+' '+b+': '+q.toFixed(2));}}
vm.runInContext('appearance={palette:"arcane",mode:"light"};applyAppearance()',context);assert.equal(data.theme,'arcane');assert.equal(styles['color-scheme'],'light');assert.equal(JSON.parse(storage['avatarUpgrade.appearance.v1']).mode,'light');
console.log('PASS: 10 palettes, 20 mode combinations, 100 contrast checks, saved selection and JavaScript syntax.');
