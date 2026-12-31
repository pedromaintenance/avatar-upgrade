const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../apps-script/Code.gs'),'utf8');
const mock=`
let uid=0,email='p@example.test',failInsert=false,failPatch=false;const data={},prefs={},triggers={},events={},sent=[],counts={inserts:0,patches:0,deletes:0};
const assert=(v,m)=>{if(!v)throw Error(m)};
const Utilities={getUuid:()=>String(++uid).padStart(32,'0'),formatDate:d=>d.toISOString().slice(0,16)};
const Session={getActiveUser:()=>({getEmail:()=>email}),getEffectiveUser:()=>({getEmail:()=>email})};
const PropertiesService={getScriptProperties:()=>({getProperty:k=>k==='SPREADSHEET_ID'?'mock':'p@example.test,c@example.test'}),getUserProperties:()=>({getProperty:k=>prefs[email]?.[k]??null,setProperty:(k,v)=>(prefs[email]??={})[k]=v})};
const LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})};
const SpreadsheetApp={flush(){},openById:()=>({getSheetByName:n=>data[n]?sheet(n):null,insertSheet:n=>(data[n]=[],sheet(n))})};
function sheet(n){return {getLastRow:()=>data[n].length,appendRow:r=>data[n].push(r),setFrozenRows(){},getRange:(r,c,h,w)=>({getValues:()=>data[n].slice(r-1,r-1+h).map(x=>x.slice(c-1,c-1+w)),setValues:rows=>rows.forEach((x,i)=>data[n][r-1+i]=x),setFontWeight(){return this},setBackground(){return this}})}}
const Calendar={Calendars:{insert:()=>{let id='cal-'+email;events[id]={};return {id}}},Events:{get:(cal,id)=>{if(!events[cal][id])throw Error('404 Not Found');return structuredClone(events[cal][id])},insert:(p,cal)=>{if(events[cal][p.id])throw Error('409 conflict');events[cal][p.id]=structuredClone(p);counts.inserts++;if(failInsert){failInsert=false;throw Error('timeout')}return p},patch:(p,cal,id)=>{if(failPatch){failPatch=false;throw Error('temporary')}Object.assign(events[cal][id],structuredClone(p));counts.patches++;return p},remove:(cal,id)=>{delete events[cal][id];counts.deletes++}}};
const ScriptApp={getProjectTriggers:()=>triggers[email]||[],newTrigger:n=>({timeBased(){return this},everyMinutes(x){assert(x===5,'5 min timer');return this},create(){(triggers[email]??=[]).push({getHandlerFunction:()=>n})}}),deleteTrigger:t=>triggers[email]=triggers[email].filter(x=>x!==t)};
const MailApp={getRemainingDailyQuota:()=>100,sendEmail:m=>sent.push(m)};
`;
const test=`
initDatabase();save('character',{nome:'Pedro'});let mission=save('mission',{titulo:'Álgebra <x>',atributo:'INT',tasks:[{title:'Ler <conteúdo>'}]});
const minute=60000,base=Math.floor(Date.now()/minute)*minute;const iso=n=>new Date(base+n*minute).toISOString();
let payload={id:'p000000000001',missionId:mission,inicio:iso(30),fim:iso(75),agenda:true,popup:30,email_min:30};
assert(savePlanning(payload).sync==='ok','calendar created');
let p=getState().planning.rows[0],inst=p.instancia_id,cid=prefs[email].plan_calendar_id,eid=p.event_id;
assert(counts.inserts===1&&events[cid][eid].reminders.overrides[0].method==='popup','native popup only');
assert(getState().instances.filter(x=>x.id===inst).length===1,'one instance');
savePlanning(payload);assert(counts.inserts===1&&counts.patches===0,'unchanged save no call');
savePlanning({...payload,inicio:iso(31),fim:iso(76)});assert(counts.patches===1&&events[cid][eid].start.dateTime===iso(31),'edit patches existing event');
failPatch=true;assert(savePlanning({...payload,inicio:iso(30),fim:iso(75)}).sync==='error','failure visible');retryPlanning();assert(getState().planning.rows[0].sync==='ok'&&counts.inserts===1,'retry no duplicate');
setPlanningEmail(true);setPlanningEmail(true);assert(triggers[email].length===1,'one trigger per user');
planningTick_();planningTick_();assert(sent.length===1&&sent[0].to===email,'mail only once to own account');assert(sent[0].subject.startsWith('Álgebra')&&sent[0].body.startsWith('Álgebra')&&sent[0].htmlBody.includes('&lt;conteúdo&gt;'),'mail preview and escaping');
email='c@example.test';save('character',{nome:'Cacau'});assert(getState().planning.rows.length===0,'private planning');let denied=false;try{cancelPlanning(payload.id)}catch(e){denied=true}assert(denied,'other cannot cancel');denied=false;try{savePlanning(payload)}catch(e){denied=true}assert(denied,'other cannot modify');
email='p@example.test';let t=getState().instances.find(x=>x.id===inst).snapshot.tasks[0];complete(inst,t.id,{});assert(getState().planning.rows[0].complete&&events[cid][eid].reminders.overrides.length===0,'completion removes reminder');planningTick_();assert(sent.length===1,'done no mail');
let payload2={...payload,id:'p000000000002'};failInsert=true;assert(savePlanning(payload2).sync==='error','uncertain insert recorded');let p2=getState().planning.rows.find(x=>x.id===payload2.id);retryPlanning();assert(counts.inserts===2&&getState().planning.rows.find(x=>x.id===payload2.id).sync==='ok','uncertain insert recovered without duplicate');
cancelPlanning(payload2.id);assert(!events[cid][p2.event_id]&&counts.deletes===1,'cancel removes event');planningTick_();assert(sent.length===1,'cancel no mail');
let payload3={...payload,id:'p000000000003',agenda:false};savePlanning(payload3);assert(counts.inserts===2,'email only no calendar');setPlanningEmail(false);planningTick_();assert(sent.length===1&&triggers[email].length===0,'off stops mail');setPlanningEmail(true);planningTick_();assert(sent.length===2,'independent email');
let invalid=false;try{savePlanning({...payload,id:'p000000000004',email_min:40321})}catch(e){invalid=true}assert(invalid,'range validation');
let fresh=save('mission',{titulo:'Avulsa de teste',atributo:'INT',tasks:[{title:'Fazer'}]});const tomorrow=new Date(Math.floor(Date.now()/60000)*60000+36*3600000);savePlanning({id:'pqueue000000001',missionId:fresh,inicio:tomorrow.toISOString(),fim:new Date(+tomorrow+3600000).toISOString(),agenda:false});const futureId=getState().planning.rows.find(p=>p.id==='pqueue000000001').instancia_id;const standalone=start('mission',fresh);assert(standalone!==futureId,'future schedule does not hijack standalone start');assert(start('mission',fresh)===standalone,'standalone idempotent');
console.log('PASS: planning, calendar insert/patch/cancel/retry, native reminder, email idempotency, completion, consent and ownership');
`;
new Function(mock+'\n'+source+'\n'+test)();
