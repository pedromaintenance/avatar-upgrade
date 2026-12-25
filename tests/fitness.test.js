const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'../apps-script/Fitness.gs'),'utf8');
const result=new Function('assert',code+`
const home={location:'home',groups:['strength','core','boxing','karate','gym','bjj'],equipment:['mat','partner','legpress','mitts','gloves'],ready:true,answers:{squat:'ready',chair:'ready',push:'ready',wall:'preferred',crunch:'avoid',boxbase:'ready',boxshadow:'ready',boxmitt:'ready',legpress:'ready',bjjshrimp:'ready',karatebase:'unknown',heian:'ready'}};
let p=fitnessPlan_(home);
assert.deepEqual(p.training.strength.map(x=>x.id),['squat','wall']);
assert.deepEqual(p.training.boxing.map(x=>x.id),['boxbase','boxshadow']);
assert(!p.training.gym&&!p.training.bjj&&!p.training.core);
assert(p.learning.karate.some(x=>x.id==='karatebase'));
assert(p.blocked.some(x=>x.id==='heian'));
assert.deepEqual(fitnessPlan_({...home,ready:false}).training,{});
let gym=fitnessPlan_({...home,location:'gym'});
assert(gym.training.gym.some(x=>x.id==='legpress'));
assert(gym.training.bjj.some(x=>x.id==='bjjshrimp'));
assert(gym.training.boxing.some(x=>x.id==='boxmitt'));
assert(!fitnessPlan_({...home,location:'gym',equipment:['mitts','gloves']}).training.boxing.some(x=>x.id==='boxmitt'));
assert(!fitnessPlan_({...home,location:'gym',equipment:[],answers:{boxshadow:'ready'}}).training.boxing);
const c=FITNESS_CATALOG;
assert.equal(c.length,new Set(c.map(x=>x.id)).size);assert(c.every(x=>/^[A-Za-z0-9_-]{11}$/.test(x.videoId)));
for(const e of c){for(const k of e.equipment)assert(k in FITNESS_EQUIPMENT);for(const k of e.prerequisites)assert(c.some(x=>x.id===k)); for(const learning of [true,false]){let t=fitnessTask_(e,learning,['musculacao','aerobica','mobilidade','artes-marciais']);assert.equal(t.sets,0);assert.equal(t.reps,0);assert.equal(t.domain,learning?'study':'physical');assert(t.materials[0].videoId);assert(t.effects.some(x=>x.type==='attribute'));}}
return c.length;
`)(assert);
let html=fs.readFileSync(path.join(__dirname,'../apps-script/Index.html'),'utf8');
let scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];for(const s of scripts)new Function(s[1]);
assert(html.includes("if(tab==='Mestre de Treino')h=fitView()"));
console.log('PASS: '+result+' exercícios, variantes, autoavaliação, equipamento, pré-requisitos, estudo sem prática, metas zero, sintaxe da UI.');
