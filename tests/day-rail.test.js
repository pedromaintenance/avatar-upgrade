const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../apps-script/Index.html'), 'utf8');
const source = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x => x[1]).find(x => x.includes('function dayRailModel'));
new Function(source); // Full frontend syntax check.
const planning = source.slice(source.indexOf('let planView='), source.indexOf('function planRange(){'));
const editor = source.slice(source.indexOf('function planEditor('), source.indexOf('function planSaveForm(){'));
const test = new Function('assert', planning + editor + source.slice(source.indexOf('function missionCanComplete('),source.indexOf('function render(){')) + `
 const RealDate = globalThis.Date;
 let fixed = '2026-12-28T17:35:00Z';
 function current() { return new RealDate(fixed); }
 const Date = class extends RealDate { constructor(...args) { super(...(args.length ? args : [fixed])); } static now() { return +current(); } };
 const row = (id,inicio,fim,complete=false,status='active',title=id) => ({id,inicio,fim,complete,status,title,instancia_id:'i'+id});
 const rows = [
  row('done','2026-12-28T12:00:00Z','2026-12-28T13:00:00Z',true),
  row('overdue','2026-12-28T12:00:00Z','2026-12-28T14:00:00Z'),
  row('ongoing','2026-12-28T15:30:00Z','2026-12-28T18:00:00Z'),
  row('future','2026-12-28T19:00:00Z','2026-12-28T20:00:00Z',false,'active','<Caminhada>'),
  row('future2','2026-12-28T19:30:00Z','2026-12-28T20:30:00Z'),
  row('cancel','2026-12-28T20:00:00Z','2026-12-28T21:00:00Z',false,'cancelled'),
  row('tomorrow','2026-12-29T03:00:00Z','2026-12-29T04:00:00Z'),
  row('carryover','2026-12-28T02:00:00Z','2026-12-28T04:00:00Z')
 ];
 const s={character:{id:'c'},instances:[{id:'ioverdue',snapshot:{title:'Missão pendente'},disponivel_em:'2026-12-28T10:00:00Z'}],done:[],missions:[{id:'m1',titulo:'Nova missão',ativo:true}],planning:{rows}};
 const rail={hidden:true,innerHTML:'',scrollTop:0,contains:()=>false,querySelectorAll:()=>[]};
 const nodes={dayRail:rail,workspace:{classList:{toggle(){}}}};
 const $=id=>nodes[id];
 const document={activeElement:null};
 let desktop=true;const matchMedia=()=>({matches:desktop});
 const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const button=(text,action,id='',extra='')=>'<button data-action="'+action+'" data-id="'+id+'" '+extra+'>'+esc(text)+'</button>';
 const routinePref=()=>({});const missionPicker=(name,options,value)=>'<input name="'+name+'" value="'+value+'">';
 const planDateLabel=d=>d;
 const active=o=>o.ativo;
 const planId=()=> 'new-id';
 const dayKey=d=>planLocal(d).slice(0,10);
 let draft,modal;
 const el=(label,input)=>input,sel=(name,options,value)=>'<select name="'+name+'"></select>',inp=(name,value,type)=>'<input name="'+name+'" value="'+value+'">',planOffsetField=()=>'',openModal=(title,body)=>modal={title,body};
 // Date conversion, chronological order, exclusive slot boundaries, ongoing missions.
 let model=dayRailModel(current(),rows);
 assert.equal(model.day,'2026-12-28');assert.equal(model.minute,875);assert.equal(model.current,7);
 assert.equal(model.slots.length+1,6);assert.deepEqual(model.past.map(x=>x.id),['carryover','done','overdue']);
 assert.deepEqual(model.slots[0].rows.map(x=>x.id),['ongoing']);
 assert.deepEqual(model.slots[1].rows.map(x=>x.id),['future','future2']);
 assert.equal(model.today.length,6);assert.equal(new Set([...model.past,...model.slots.flatMap(x=>x.rows)].map(x=>x.id)).size,6);
 assert.equal(dayRailStatus(rows[2],current()),'Em horário');
 assert.equal(dayRailStatus(rows[1],current()),'Pendente · horário passado');
 // All 12 blocks at midnight; exactly two (past/current) at end of day.
 assert.equal(dayRailModel(new RealDate('2026-12-28T03:00:00Z'),rows).slots.length,12);
 assert.equal(dayRailModel(new RealDate('2026-12-29T02:59:00Z'),rows).slots.length,1);
 assert.equal(dayRailTime(1440),'24:00');
 // Rendering: collapsed by default; one past block; cancel excluded; titles escaped.
 renderDayRail(current());
 assert.equal((rail.innerHTML.match(/class="day-rail-block /g)||[]).length,6);
 assert.match(rail.innerHTML,/Períodos anteriores · 3/);
 assert.match(rail.innerHTML,/id="day-rail-items-past" hidden/);
 assert.match(rail.innerHTML,/&lt;Caminhada&gt;/);assert.match(rail.innerHTML,/data-action="completeAll" data-id="ioverdue"/);
 assert.doesNotMatch(rail.innerHTML,/Cancelada|data-id="cancel"/);
 dayRailOpen.add('8');renderDayRail(current());assert.doesNotMatch(rail.innerHTML,/id="day-rail-items-8" hidden/);
 // Actual editor reuses the chosen date and hour; current slot cannot prefill elapsed time.
 planRailSchedule('8');assert.match(modal.body,/name="planStart" value="2026-12-28T16:00"/);
 planRailSchedule('7');assert.match(modal.body,/name="planStart" value="2026-12-28T14:35"/);
 assert.throws(()=>planRailSchedule('6'),/já passou/);
 assert.throws(()=>planRailSchedule('99'),/já passou/);
 // Day rollover resets disclosures and uses the new date.
 fixed='2026-12-29T03:00:00Z';renderDayRail(current());assert.equal(dayRailOpen.size,0);
 assert.doesNotMatch(rail.innerHTML,/day-rail-past/);planRailSchedule('0');assert.match(modal.body,/name="planStart" value="2026-12-29T00:00"/);
 desktop=false;renderDayRail(current());assert.match(rail.innerHTML,/aria-expanded="false"/);assert.match(rail.innerHTML,/id="mobileAgendaBody" hidden/);
mobileDayRailExpanded=true;renderDayRail(current());assert.match(rail.innerHTML,/aria-expanded="true"/);assert.doesNotMatch(rail.innerHTML,/id="mobileAgendaBody" hidden/);
desktop=true;renderDayRail(current());assert.doesNotMatch(rail.innerHTML,/mobileAgendaBody/);
console.log('PASS: mobile rail expands and collapses without changing desktop');
console.log('PASS: day rail, time zone, rollover, grouping, privacy escaping, schedule editor');
`);
test(assert);
