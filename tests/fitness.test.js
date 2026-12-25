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
assert.equal(c.length,96);assert.equal(Object.keys(FITNESS_GROUPS).length,16);
assert.equal(Object.keys(FITNESS_PRESETS).length,7);
for(const e of c){assert(e.cue&&e.cue.length>30);assert(e.locations.length);assert(e.locations.every(l=>FITNESS_GROUPS[e.group].locations.includes(l)&&e.equipment.every(k=>FITNESS_LOCATION_EQUIPMENT[l].includes(k))));}
for(const preset of Object.values(FITNESS_PRESETS))assert(preset.groups.every(g=>g in FITNESS_GROUPS));
const outdoor={location:'outdoor',groups:['outdoor','gym','balance'],equipment:['route','bike','helmet','legpress'],ready:true,answers:{walkout:'ready',cycleout:'ready',tandem:'ready',singlebalance:'ready',legpress:'ready'}};
let op=fitnessPlan_(outdoor);assert.deepEqual(op.training.outdoor.map(e=>e.id),['walkout','cycleout']);assert(!op.training.gym);assert(!op.profile.equipment.includes('legpress'));
assert.deepEqual(fitnessPlan_({...outdoor,equipment:['route','bike']}).training.outdoor.map(e=>e.id),['walkout']);
assert(!fitnessPlan_({...outdoor,ready:false}).training.outdoor);
const mind={location:'home',groups:['pilates','yoga','taichi','dance','balance','strength'],equipment:[],ready:true,answers:{pelvictilt:'ready',chairyoga:'ready',cloudhands:'ready',taiintro:'unknown',steptap:'ready',boxstep:'unknown',tandem:'ready',singlebalance:'ready',stepup:'unknown'}};
let mp=fitnessPlan_(mind);assert(mp.training.pilates.some(e=>e.id==='pelvictilt'));assert(mp.training.yoga.some(e=>e.id==='chairyoga'));assert(mp.learning.taichi.some(e=>e.id==='taiintro'));assert(mp.blocked.some(e=>e.id==='cloudhands'));assert(mp.learning.strength.some(e=>e.id==='stepup'));
assert(!fitnessPlan_({...mind,answers:{stepup:'ready'}}).training.strength);assert(fitnessPlan_({...mind,equipment:['step'],answers:{stepup:'ready'}}).training.strength.some(e=>e.id==='stepup'));
assert(fitnessTask_(c.find(e=>e.id==='cycleout'),false,['aerobica']).materials.length===2);
assert.equal(Object.keys(FITNESS_METHODS).length,14);assert.equal(FITNESS_PATHS.length,16);
for(const ids of Object.values(FITNESS_PATTERNS))assert(ids.every(id=>c.some(e=>e.id===id)));
for(const path of FITNESS_PATHS)assert(path.ids.every(id=>c.some(e=>e.id===id&&e.group===path.group)));
for(const method of Object.values(FITNESS_METHODS)){
 assert(method.groups.every(g=>g in FITNESS_GROUPS));
 if(method.perExercise)assert(method.perExercise in FITNESS_PATTERNS);
 for(const session of method.sessions||[]){
  assert(['FOR','DES','CON','INT','SAB','CAR'].includes(session.attribute));
  if(session.slots)for(const slot of session.slots)assert(slot[1].every(k=>k in FITNESS_PATTERNS));
  if(session.entries)assert(session.entries.every(id=>c.some(e=>e.id===id)));
 }
}
const full={location:'home',groups:['strength','core','gym'],equipment:[],method:'fullbody',ready:true,answers:{wall:'preferred',push:'ready',squat:'ready',hiphinge:'ready',bird:'ready',pronew:'ready',rowmachine:'ready'}};
let fp=fitnessPlan_(full);assert.equal(fp.sessions.length,1);assert.deepEqual(fp.sessions[0].entries.map(e=>e.id),['wall','squat','hiphinge','bird','pronew']);assert(fp.sessions[0].missing.includes('Puxar'));assert(!fp.sessions[0].entries.some(e=>e.id==='rowmachine'));
assert.equal(fitnessPlan_({...full,ready:false}).sessions.length,0);
const all={location:'gym',groups:Object.keys(FITNESS_GROUPS),equipment:FITNESS_LOCATION_EQUIPMENT.gym,ready:true,answers:Object.fromEntries(c.map(e=>[e.id,'ready']))};
for(const id of Object.keys(FITNESS_METHODS).filter(x=>!['free','path'].includes(x))){
 const plan=fitnessPlan_({...all,method:id});
 assert(plan.sessions.length>0,id);
 assert.equal(new Set(plan.sessions.flatMap(s=>s.entries.map(e=>e.id))).size,plan.sessions.flatMap(s=>s.entries).length,id);
 assert(plan.sessions.every(s=>s.entries.length>0));
}
const ppl=fitnessPlan_({...all,method:'ppl'});assert.deepEqual(ppl.sessions.map(s=>s.id),['push','pull','legs']);assert(ppl.sessions.find(s=>s.id==='pull').entries.some(e=>e.id==='rowmachine'));
const kata=fitnessPlan_({location:'home',method:'martial',groups:['karate'],equipment:[],ready:true,answers:{karatebase:'ready',heian3:'ready',heian2:'unknown'}});assert(kata.blocked.some(b=>b.id==='heian3'));assert(kata.learning.karate.some(e=>e.id==='heian2'));
assert.throws(()=>fitnessPlan_({...full,method:'forged'}),/inválido/);
assert.equal(FITNESS_SKILLS.length,44);
assert(c.every(e=>e.skillIds.length===2&&e.skillIds.every(id=>FITNESS_SKILLS.some(s=>s.id===id))));
assert(c.every(e=>FITNESS_SKILLS.find(s=>s.id===e.skillIds[1]).pai_id===e.skillIds[0]));
const pathPlan=fitnessPlan_({location:'home',method:'path',pathId:'flexoes',groups:['strength'],equipment:[],ready:true,answers:{wall:'ready',incline:'unknown',kneepush:'unknown',push:'ready'}});
assert(pathPlan.sessions.some(x=>x.id==='wall'));
assert(pathPlan.learningSessions.some(x=>x.id==='incline'));
const godan=fitnessPlan_({...all,method:'path',pathId:'karate'});
assert(godan.learningSessions.some(x=>x.id==='heian5'));assert(!godan.sessions.some(x=>x.id==='heian5'));
assert.throws(()=>fitnessPlan_({...full,method:'path',pathId:'fake'}),/trilha/);
return c.length;
`)(assert);
let html=fs.readFileSync(path.join(__dirname,'../apps-script/Index.html'),'utf8');
let scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];for(const s of scripts)new Function(s[1]);
assert(html.includes("if(tab==='Mestre de Treino')h=fitView()"));
assert(html.includes('fitPreset')&&html.includes('d.locationEquipment[p.location]')&&html.includes('e.locations.includes(p.location)'));
console.log('PASS: '+result+' exercícios, variantes, autoavaliação, equipamento, pré-requisitos, estudo sem prática, metas zero, sintaxe da UI.');

const engine=fs.readFileSync(path.join(__dirname,'../apps-script/Code.gs'),'utf8');
const fixture=`
let uid=0,email='p@example.test';const data={};
const Utilities={getUuid:()=>String(++uid)},Session={getActiveUser:()=>({getEmail:()=>email})},
PropertiesService={getUserProperties:()=>({getProperty:()=>null}),getScriptProperties:()=>({getProperty:k=>k==='SPREADSHEET_ID'?'mock':'p@example.test,c@example.test'})},
LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})},
SpreadsheetApp={flush(){},openById:()=>({getSheetByName:n=>data[n]?sheet(n):null,insertSheet:n=>(data[n]=[],sheet(n))})};
function sheet(n){return {getLastRow:()=>data[n].length,appendRow:r=>data[n].push(r),setFrozenRows(){},getRange:(r,c,h,w)=>({getValues:()=>data[n].slice(r-1,r-1+h).map(x=>x.slice(c-1,c-1+w)),setValues:rows=>rows.forEach((x,i)=>data[n][r-1+i]=x),setFontWeight(){return this},setBackground(){return this}})}}
`;
new Function('assert',fixture+engine+'\n'+code+`
initDatabase();save('character',{nome:'Pedro'});
let q={location:'home',groups:['strength','yoga'],equipment:[],answers:{wall:'preferred',squat:'ready',chairyoga:'unknown'},ready:true};let res=previewFitness(q);
assert.equal(res.training.strength.length,2);assert.equal(res.learning.yoga.length,1);
assert.equal(getFitnessAssistant().profile.ready,undefined);
assert.equal(getFitnessAssistant().catalog.length,96);
assert.equal(installFitness(q,['training:strength','learning:yoga']).created,2);
assert.equal(installFitness(q,['training:strength','learning:yoga']).created,0);
assert.throws(()=>installFitness({...q,ready:false},['training:strength']),/indisponível/);
let state=getState();assert.equal(state.instances.length,0);assert.equal(state.xp.general,0);
const m=state.missions.find(x=>x.titulo.includes('Força'));
assert(JSON.parse(m.tarefas_json).every(x=>x.materials[0].type==='youtube'&&x.sets===0&&x.reps===0));
assert(JSON.parse(m.tarefas_json).some(x=>x.instruction.includes('parede firme')));
assert.equal(JSON.parse(state.missions.find(x=>x.titulo.includes('Yoga')).tarefas_json)[0].domain,'study');
const outdoor={location:'outdoor',groups:['outdoor'],equipment:['route','bike','helmet'],answers:{walkout:'ready',cycleout:'ready'},ready:true};
assert.equal(installFitness(outdoor,['training:outdoor']).created,1);assert.equal(getFitnessAssistant().profile.equipmentByLocation.outdoor.length,3);
assert.deepEqual(getFitnessAssistant().profile.equipmentByLocation.home,[]);
email='c@example.test';save('character',{nome:'Cacau'});assert.equal(getFitnessAssistant().profile,null);assert.equal(getState().missions.length,0);
email='p@example.test';assert.equal(getState().missions.length,3);
console.log('PASS: integração de missões reais, referências, perfis por personagem, idempotência e nenhuma iniciação automática.');
const structured={location:'gym',method:'ppl',groups:['strength','core','gym','pilates'],equipment:['partner','rowmachine','pulldown','shoulderpress','chestpress','legpress','legcurl'],ready:true,answers:{chestpress:'ready',rowmachine:'ready',pulldown:'ready',shoulderpress:'ready',legpress:'ready',legcurl:'ready',hiphinge:'ready',bird:'ready',pelvictilt:'unknown'}};
const sp=previewFitness(structured);assert.equal(sp.sessions.length,3);assert.equal(getFitnessAssistant().profile.method,'ppl');assert.equal(getFitnessAssistant().profile.ready,undefined);
const selection=sp.sessions.map(x=>'session:'+x.id).concat('learning:pilates');
const before=getState().missions.length;
assert.throws(()=>installFitness(structured,selection,{trainingCampaign:'open',interval:0}),/intervalo/);
assert.equal(getState().missions.length,before);
assert.throws(()=>installFitness(structured,['training:gym']),/indisponível/);
const ins=installFitness(structured,selection,{trainingCampaign:'closed',studyCampaign:true});
assert.equal(ins.created,4);assert.equal(ins.campaignsCreated,2);
const repeat=installFitness(structured,selection,{trainingCampaign:'closed',studyCampaign:true});assert.equal(repeat.created,0);assert.equal(repeat.campaignsCreated,0);assert.equal(repeat.campaignsExisting,2);
assert.equal(getState().instances.length,0);assert.equal(getState().xp.general,0);
const camp=getState().campaigns.find(x=>x.id===ins.campaignIds[0]);assert.equal(camp.tipo,'closed');assert.equal(JSON.parse(camp.missoes_json).length,3);
const mids=JSON.parse(camp.missoes_json);assert(mids[0].includes(':push:'));assert(mids[1].includes(':pull:'));assert(mids[2].includes(':legs:'));
const open=installFitness(structured,selection.slice(0,3),{trainingCampaign:'open',interval:7});assert.equal(open.created,0);assert.equal(open.campaignsCreated,1);assert.equal(getState().campaigns.find(x=>x.id===open.campaignIds[0]).intervalo_dias,7);
const firstMission=getState().missions.find(x=>x.id===mids[0]);assert(JSON.parse(firstMission.tarefas_json)[0].materials.some(m=>m.type==='link'&&m.url.includes('acsm.org')));
const group=start('campaign',camp.id);const instances=getState().instances.filter(x=>x.id.startsWith(group+':'));assert.equal(instances.length,3);assert.throws(()=>complete(instances[1].id,instances[1].snapshot.tasks[0].id,{}),/anterior/);
email='c@example.test';assert.equal(getState().campaigns.length,0);assert.throws(()=>start('campaign',camp.id),/indisponível/);
email='p@example.test';
const sk=installFitnessSkills();assert.equal(sk.created,44);assert.equal(sk.status.available,44);assert.equal(installFitnessSkills().created,0);
const leaf=table_('Habilidades').find(x=>x.id===FITNESS_CATALOG.find(e=>e.id==='wall').skillIds[1]);
assert(leaf);write_('Habilidades',{...leaf,nome:'Nome personalizado'},leaf);
assert.equal(installFitnessSkills().created,0);assert.equal(table_('Habilidades').find(x=>x.id===leaf.id).nome,'Nome personalizado');
const pq={location:'home',method:'path',pathId:'flexoes',groups:['strength'],equipment:[],ready:true,answers:{wall:'preferred',incline:'unknown',kneepush:'unknown'}};
const pp=previewFitness(pq);assert.equal(pp.sessions.length,1);assert.equal(pp.learningSessions.length,2);
const prev=getState().instances.length;
const run=installFitness(pq,['learn-session:kneepush','learn-session:incline','session:wall'],{pathCampaign:true});
assert.equal(run.created,3);assert.equal(run.campaignsCreated,1);assert.equal(getState().instances.length,prev);
const pc=getState().campaigns.find(x=>x.id===run.campaignIds[0]);const stages=JSON.parse(pc.missoes_json);assert(stages[0].endsWith(':wall'));assert(stages[1].endsWith(':incline'));assert(stages[2].endsWith(':kneepush'));
const tasks=stages.map(id=>JSON.parse(getState().missions.find(m=>m.id===id).tarefas_json));assert(tasks.every(t=>t.length===1));assert(tasks[0][0].effects.some(e=>e.id===leaf.id));assert.equal(tasks[1][0].domain,'study');
assert.equal(installFitness(pq,['session:wall','learn-session:incline','learn-session:kneepush'],{pathCampaign:true}).created,0);
assert.throws(()=>installFitness(pq,['session:wall'],{pathCampaign:true,studyCampaign:true}),/apenas/);
write_('Habilidades',{...table_('Habilidades').find(x=>x.id===leaf.id),ativo:false},table_('Habilidades').find(x=>x.id===leaf.id));assert.equal(installFitnessSkills().status.archived,1);
email='c@example.test';assert.equal(getFitnessAssistant().skillStatus.archived,1);assert.equal(getState().xp.general,0);assert(!getState().campaigns.some(x=>x.id===pc.id));
console.log('PASS: árvore compartilhada idempotente, preservação de edições, trilha mista fechada e XP separado.');
console.log('PASS: 12 métodos, sessões estruturadas, lacunas, campanha fechada e aberta, aulas separadas, idempotência, prontidão e XP.');

`)(assert);
const ui=html.slice(html.indexOf('// Mestre de Treino — questionário'),html.indexOf('// Mestres de Estudo — declarative'));
new Function('assert',`
const s={character:{id:'test'}},tab='Mestre de Treino',document={addEventListener(){}};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(title,action)=>'<button data-action="'+action+'">'+esc(title)+'</button>',el=(label,h)=>'<label>'+esc(label)+h+'</label>',sel=(name,opts,v)=>'<select name="'+name+'">'+opts.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===v?'selected':'')+'>'+esc(o.nome)+'</option>').join('')+'</select>';
function render(){};function call(){throw Error('Unexpected server call');}
`+code+ui+`
fitOwner='test';fitData={catalog:FITNESS_CATALOG,groups:FITNESS_GROUPS,equipment:FITNESS_EQUIPMENT,locations:FITNESS_LOCATIONS,locationEquipment:FITNESS_LOCATION_EQUIPMENT,presets:FITNESS_PRESETS,methods:FITNESS_METHODS,paths:FITNESS_PATHS,skillTree:FITNESS_SKILLS,skillStatus:{available:0,missing:44,total:44,archived:0},answers:FITNESS_ANSWERS};
fitInput={location:'home',groups:['strength','yoga','pilates'],equipment:[],answers:{wall:'preferred'},ready:true};
let form=fitView();assert(form.includes('Flexão na parede'));assert(form.includes('Yoga sentado'));assert(form.includes('Atalho por modalidade'));assert(!form.includes('Cadeira extensora'));assert(!form.includes('data-fit-answer="walkout"'));
fitInput={location:'outdoor',groups:['outdoor'],equipment:['route'],answers:{walkout:'ready',cycleout:'ready'},ready:true};form=fitView();assert(form.includes('Caminhada em percurso seguro'));assert(form.includes('Capacete de ciclismo'));assert(!form.includes('data-fit-answer="legpress"'));
fitResult=fitnessPlan_(fitInput);assert(fitView().includes('Caminhe em um trajeto'));assert(fitView().includes('Equipamento ou supervisão não disponível'));
fitInput={location:'home',method:'fullbody',groups:['strength','core'],equipment:[],answers:{wall:'preferred',squat:'ready'},ready:true};
fitResult=null;form=fitView();assert(form.includes('Método de organização'));assert(form.includes('Full Body'));assert(form.includes('Progressões técnicas recomendadas'));
fitResult=fitnessPlan_(fitInput);let view=fitView();assert(view.includes('Sessão parcial'));assert(view.includes('Puxar'));assert(view.includes('Organizar em campanhas'));assert(view.includes('session:total'));
fitInput={location:'home',method:'path',pathId:'flexoes',groups:['strength'],equipment:[],answers:{wall:'ready',incline:'unknown'},ready:true};fitResult=null;
form=fitView();assert(form.includes('fitPath'));assert(form.includes('fitSkillsInstall'));assert(!form.includes('data-fit-answer="squat"'));assert(form.includes('data-fit-answer="wall"'));
fitResult=fitnessPlan_(fitInput);view=fitView();assert(view.includes('fitPathCampaign'));assert(view.includes('learn-session:incline'));
console.log('PASS: renderização do formulário para casa e ar livre, filtros e prévia específica.');
`)(assert);
const page=fs.readFileSync(path.join(__dirname,'../docs/fitness/index.html'),'utf8');for(const x of page.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(x[1]);
const generated=JSON.parse(fs.readFileSync(path.join(__dirname,'../docs/fitness/catalog.json'),'utf8'));assert.equal(generated.exercises.length,result);assert(generated.exercises.every(x=>x.materials.length));
assert.equal(Object.keys(generated.methods).length,14);assert.equal(generated.paths.length,16);

assert.equal(generated.skillTree.length,44);assert(generated.exercises.every(e=>e.skillIds.length===2));
