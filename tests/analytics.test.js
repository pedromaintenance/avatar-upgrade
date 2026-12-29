const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../apps-script/Index.html'),'utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\nsetupAppearance\(\);\s*setupDayRail\(\);\s*load\(\);\s*$/,'');
const context=vm.createContext({document:{addEventListener(){}},console});vm.runInContext(source,context);
const result=vm.runInContext(`(()=>{
 const days=[{day:'2026-12-24',xp:0,tasks:0,missions:0},{day:'2026-12-25',xp:0,tasks:0,missions:0}],prev=[{day:'2026-12-22',xp:0,tasks:0,missions:0},{day:'2026-12-23',xp:0,tasks:0,missions:0}];
 const instances=[{id:'i',snapshot:{tasks:[{id:'t',domain:'study'},{id:'t2',domain:'care'}]}}],attributes=[{id:'INT',nome:'Intelecto'}];
 const events=[{tipo:'task',instancia_id:'i',alvo_id:'t',data_hora:'2026-12-23T02:00:00Z',payload:{general:100,missionDone:true,xp:[{type:'attribute',id:'INT',xp:20}]}},{tipo:'task',instancia_id:'i',alvo_id:'t',data_hora:'2026-12-25T02:00:00Z',payload:{general:0,xp:[{type:'attribute',id:'INT',xp:20}],sets:[{reps:8}]}},{tipo:'task',instancia_id:'i',alvo_id:'t2',data_hora:'2026-12-25T12:00:00Z',payload:{general:100,missionDone:true,xp:[{type:'skill',id:'s',xp:10}]}},{tipo:'attempt',data_hora:'2026-12-25T12:00:00Z',payload:{}},{tipo:'measure',data_hora:'2026-12-25T12:00:00Z',payload:{measures:[{value:123}]}}];
 return analyticsModel(events,instances,attributes,days,prev);
})()`,context);
assert.equal(result.totals.tasks,2);assert.equal(result.prior.tasks,1);assert.equal(result.totals.xp,100);assert.equal(result.prior.xp,100);assert.equal(result.totals.missions,1);assert.equal(result.active,2);assert.equal(result.best,2);assert.equal(result.attr.INT,20);assert.equal(result.skills.s,10);assert.equal(result.domains.study,1);assert.equal(result.domains.care,1);assert.equal(result.hours[5],1);assert.equal(result.hours[2],1);assert.equal(result.reps,8);assert.equal(result.sets,1);assert.equal(result.pauses,1);
assert.match(html,/sha384-4W8gMhOY/);assert.match(html,/renderMobileNav/);
console.log('PASS: period isolation, Sao Paulo timezone, XP, activity, domains, hours, series, voluntary pauses and streak.');
