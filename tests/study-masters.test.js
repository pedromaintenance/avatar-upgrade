const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const source=read('apps-script/Code.gs')+'\n'+read('apps-script/StudyCatalog.gs')+'\n'+read('apps-script/StudyMasters.gs');
const catalog=JSON.parse(read('docs/masters/principia-discordia.json'));
const fixture=`
let uid=0,email='p@example.test';const data={};
const Utilities={getUuid:()=>String(++uid)},Session={getActiveUser:()=>({getEmail:()=>email})},
PropertiesService={getUserProperties:()=>({getProperty:()=>null}),getScriptProperties:()=>({getProperty:k=>k==='SPREADSHEET_ID'?'mock':'p@example.test,c@example.test'})},
LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})},
SpreadsheetApp={flush(){},openById:()=>({getSheetByName:n=>data[n]?sheet(n):null,insertSheet:n=>(data[n]=[],sheet(n))})};
function sheet(n){return {getLastRow:()=>data[n].length,appendRow:r=>data[n].push(r),setFrozenRows(){},getRange:(r,c,h,w)=>({getValues:()=>data[n].slice(r-1,r-1+h).map(x=>x.slice(c-1,c-1+w)),setValues:rows=>rows.forEach((x,i)=>data[n][r-1+i]=x),setFontWeight(){return this},setBackground(){return this}})}}
`;
new Function('assert','catalog',fixture+'\n'+source+'\n'+`
const t=STUDY_MASTER_CATALOG.find(t=>t.id==='principia-discordia');
assert.deepEqual(t,catalog,'catalog and versioned JSON match');
assert.equal(t.topics.length,9);
assert.equal(new Set(t.topics.map(x=>x.id)).size,t.topics.length);
let seen=new Set();for(const e of t.topics){
 assert(e.requires.every(x=>seen.has(x)),'prerequisites topologically ordered');
 seen.add(e.id);assert(e.sources.every(s=>s.url.startsWith('https://')));
 for(const part of ['read','check','apply','practice'])assert(e[part].length>50);
}
const allNew={track:t.id,mode:'practice',reviewApplied:false,answers:Object.fromEntries(t.topics.map(x=>[x.id,'new']))};
const learned={...allNew,mode:'study',answers:{...allNew.answers,eris:'applied',pentabarf:'applied',fives:'read',chao:'understand'}};
let a=studyMasterPlan_(allNew),b=studyMasterPlan_(learned);
assert.equal(a.missions.length,9);assert.equal(a.missions.reduce((x,m)=>x+m.parts.length,0),36);
assert.equal(b.missions.length,7);assert.deepEqual(b.missions.find(x=>x.id==='fives').parts,['check','apply']);
assert.deepEqual(b.missions.find(x=>x.id==='chao').parts,['apply']);
assert(b.missions.every(x=>!x.parts.includes('practice')));assert.equal(b.blocked.length,0);
const blocked=studyMasterPlan_({...allNew,answers:{...allNew.answers,chao:'exclude'}});
assert(blocked.blocked.some(x=>x.id==='greyface'));assert(blocked.blocked.some(x=>x.id==='synthesis'));
assert.throws(()=>studyMasterPlan_({...allNew,answers:{}}),/Responda/);
assert.throws(()=>studyMasterPlan_({...allNew,mode:'bad'}),/modo/);
assert.throws(()=>studyMasterPlan_({...allNew,track:'bad'}),/Trilha/);
const review=studyMasterPlan_({...learned,reviewApplied:true});assert.equal(review.missions.length,9);
initDatabase();save('character',{nome:'Pedro'});
const c=getState().character;assert.deepEqual(getStudyMasters().profiles,{});
let r=previewStudyMaster(allNew);assert.equal(r.missions.length,9);assert.deepEqual(getStudyMasters().profiles[t.id],allNew);
assert.equal(getState().missions.length,0);assert.equal(getState().xp.general,0);
let created=installStudyMaster(allNew);assert.equal(created.created,9);assert.equal(created.campaignCreated,true);
let s=getState(),campaign=s.campaigns.find(x=>x.id===created.campaignId);assert.equal(campaign.tipo,'closed');
assert.equal(s.missions.length,9);assert.equal(s.instances.length,0);assert.equal(s.xp.general,0);
for(const m of s.missions){const tasks=JSON.parse(m.tarefas_json);assert(tasks.every(x=>x.effects.some(y=>y.type==='attribute')&&x.sets===0&&x.reps===0&&x.shareTitle===false));assert(tasks[0].materials.some(x=>x.type==='link'))}
let again=installStudyMaster(allNew);assert.equal(again.created,0);assert.equal(again.campaignCreated,false);assert.equal(getState().campaigns.length,1);
const group=start('campaign',created.campaignId);s=getState();
assert.equal(s.instances.filter(x=>x.id.startsWith(group)).length,9);
const next=s.instances.find(x=>x.id===group+':1:1'),first=s.instances.find(x=>x.id===group+':1:0');
assert.throws(()=>complete(next.id,next.snapshot.tasks[0].id,{}),/anterior/);
for(const task of first.snapshot.tasks)complete(first.id,task.id,{});
assert.equal(getState().xp.general,100);
complete(first.id,first.snapshot.tasks[0].id,{});assert.equal(getState().xp.general,100);
email='c@example.test';save('character',{nome:'Cacau'});
assert.deepEqual(getStudyMasters().profiles,{});
assert.equal(getState().missions.length,0);previewStudyMaster(learned);const other=installStudyMaster(learned);
assert.equal(other.created,7);assert.notEqual(other.campaignId,created.campaignId);assert.equal(getState().missions.length,7);
assert(getState().missions.every(m=>JSON.parse(m.tarefas_json).every(x=>x.domain==='study')));
assert.throws(()=>start('campaign',created.campaignId),/indisponível/);
email='p@example.test';assert.deepEqual(getStudyMasters().profiles[t.id],allNew);assert.equal(getState().campaigns.length,1);
const psych=STUDY_MASTER_CATALOG.filter(t=>t.series==='Manual do Psiconauta');
assert.deepEqual(psych.map(t=>t.topics.length),[5,4,5,6]);
assert.deepEqual(psych.flatMap(t=>t.topics.map(e=>e.id)),Array.from({length:20},(_,i)=>'nivel-'+String(i+1).padStart(2,'0')));
const canonical='https://www.deviantart.com/bluefluke/art/The-Psychonaut-Field-Manual-FOURTH-PDF-EDITION-530005584';
let total=0;
for(const chapter of psych){
 assert.equal(chapter.source,canonical);
 const all={track:chapter.id,mode:'practice',reviewApplied:false,answers:Object.fromEntries(chapter.topics.map(x=>[x.id,'new']))};
 const plan=studyMasterPlan_(all); assert.equal(plan.missions.length,chapter.topics.length);
 total+=plan.missions.reduce((a,m)=>a+m.parts.length,0);
 const skipped=studyMasterPlan_({...all,answers:{...all.answers,[chapter.topics[0].id]:'applied'}});
 assert.equal(skipped.missions.length,chapter.topics.length-1);
 const res=installStudyMaster(all);assert.equal(res.created,chapter.topics.length);
 assert.equal(installStudyMaster(all).created,0);
 const group=start('campaign',res.campaignId);
 const instances=getState().instances.filter(x=>x.id.startsWith(group+':'));
 assert.equal(instances.length,chapter.topics.length);
 for(const inst of instances){
  assert(inst.snapshot.tasks.every(task=>task.materials.some(ref=>ref.url===canonical)));
  assert(inst.snapshot.tasks.every(task=>task.effects.some(effect=>effect.type==='skill'&&effect.id==='magia-do-caos')));
  assert(JSON.stringify(inst.snapshot).length<44000);
 }
 assert.deepEqual(getStudyMasters().profiles[chapter.id],all);
}
assert.equal(total,80);assert.equal(getState().xp.general,100);
assert.equal(getState().campaigns.length,5);
email='c@example.test';assert(!getStudyMasters().profiles[psych[0].id]);
const allC={track:psych[0].id,mode:'study',reviewApplied:false,answers:Object.fromEntries(psych[0].topics.map(x=>[x.id,'new']))};
assert.equal(installStudyMaster(allC).created,5);
assert(getState().missions.filter(m=>m.id.includes('psiconauta')).every(m=>JSON.parse(m.tarefas_json).every(task=>task.domain==='study')));
console.log('PASS: Manual completo, 4 campanhas, 20 níveis, 80 tarefas, referências em todas as tarefas, XP e isolamento.');
email='x@example.test';assert.throws(()=>getStudyMasters(),/Acesso não autorizado/);
console.log('PASS: 9 módulos, 36 tarefas; perfis, pré-requisitos, XP, campanha fechada, reimportação, isolamento e fontes.');
`)(assert,catalog);
const html=read('apps-script/Index.html');
for(const x of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new Function(x[1]);
assert(html.includes("if(tab==='Mestres de Estudo')h=studyView()"));
assert(html.includes("studyHandle(a)"));
console.log('PASS: interface integrada e sintaxe JavaScript.');
// Exercise actual view construction in a minimal DOM-free harness.
const ui=html.slice(html.indexOf('// Mestres de Estudo — declarative'),html.lastIndexOf('setupAppearance();'));
new Function('assert','catalog',`
 const s={character:{id:'test'}},tab='Mestres de Estudo',document={addEventListener(){}};
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const button=(name,action)=>'<button data-action="'+action+'">'+esc(name)+'</button>';
 const el=(label,h)=>'<label>'+esc(label)+h+'</label>',sel=(name,opts,v)=>'<select name="'+name+'">'+opts.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===v?'selected':'')+'>'+esc(x.nome)+'</option>').join('')+'</select>';
 function render(){};function call(){throw Error('No server call expected');}
 `+read('apps-script/StudyCatalog.gs')+read('apps-script/StudyMasters.gs')+ui+`
 studyOwner='test';studyData={catalog:[catalog],answers:STUDY_MASTER_ANSWERS,modes:STUDY_MASTER_MODES,profiles:{}};studyInit(catalog.id);
 let form=studyView();assert(form.includes('Mestre de Magia'));assert(form.includes('0/9 respondidos'));assert(form.includes('Começar do zero em todos'));assert.equal((form.match(/data-study-answer=/g)||[]).length,9);
 studyInput.answers=Object.fromEntries(catalog.topics.map(t=>[t.id,'new']));studyResult=studyMasterPlan_(studyInput);
 let preview=studyView();assert(preview.includes('36 tarefas'));assert(preview.includes('Criar campanha e missões'));assert(preview.includes('Pré')||preview.includes('Campanha fechada'));assert(preview.includes('múltiplos de cinco e de sete'));
 studyInput.mode='study';studyResult=studyMasterPlan_(studyInput);preview=studyView();assert(preview.includes('27 tarefas'));assert(!preview.includes('Prática simbólica'));
 `)(assert,catalog);
const panel=read('docs/masters/index.html');for(const x of panel.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new Function(x[1]);
console.log('PASS: questionário, prévia de 36/27 tarefas, links, ações e sintaxe da Oficina.');

const manifest=JSON.parse(read('docs/masters/catalog-index.json'));assert.equal(manifest.length,5);for(const item of manifest)assert.equal(JSON.parse(read('docs/masters/'+item.file)).id,item.id);
