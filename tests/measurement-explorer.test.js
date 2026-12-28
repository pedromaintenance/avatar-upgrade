const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../apps-script/Index.html'),'utf8');
const js=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('function metricExplorerModel'));
new Function(js);
const section=(start,end)=>js.slice(js.indexOf(start),js.indexOf(end,js.indexOf(start)));
const test=new Function('assert','document',
 section('const PRESSURE_SETTINGS=','function measurementInputs(')+
 section('function measurementHistory(', 'function completeForm(')+
 section('const METRIC_EXPLORER_DEFAULTS=','function performanceView(')+
 section('const dayKey=', 'function dayBuckets(')+
 section('function planLocal(', '// Day rail uses')+
 section('function libNorm(', 'function libSource(')+
 `
const RealDate=globalThis.Date, fixed='2026-12-28T17:00:00Z';
const Date=class extends RealDate{constructor(...args){super(...(args.length?args:[fixed]))}static now(){return Date.parse(fixed)}};
const active=x=>x.ativo===true,fmt=x=>String(x),date=x=>String(x);
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(label,act,id='',extra='')=>'<button data-action="'+act+'" data-id="'+esc(id)+'" '+extra+'>'+esc(label)+'</button>';
const pressure={id:'bp',nome:'Pressão arterial',tipo:'pressure',ativo:true,unidade:'mmHg'};
const weight={id:'weight',nome:'Peso',tipo:'number',ativo:true,unidade:'kg'};
const distance={id:'dist',nome:'Distância',tipo:'number',ativo:true,unidade:'km'};
const text={id:'note',nome:'<Notas>',tipo:'text',ativo:true,unidade:''};
const archived={id:'old',nome:'Antiga',tipo:'number',ativo:false,unidade:'m'};
const rec=(id,value,at,unit='')=>({id,value,at,unit});
const event=(...measures)=>({data_hora:measures[0]?.at,tipo:'measure',payload:{measures}});
const s={metrics:[pressure,weight,distance,text,archived],events:[
 event(rec('bp',{systolic:140,diastolic:90,setting:'home',device:'arm_electronic',arm:'left'},'2026-12-27T12:00:00Z','mmHg')),
 event(rec('weight',80,'2026-12-28T12:00:00Z','kg')),
 event(rec('bp',{systolic:120,diastolic:80,setting:'professional',device:'arm_manual',arm:'right'},'2026-12-28T16:00:00Z','mmHg')),
 event(rec('bp',{systolic:130,diastolic:85,setting:'home',device:'arm_electronic',arm:'left'},'2026-12-28T14:00:00Z','mmHg')),
 event(rec('bp',{systolic:110,diastolic:70},'2026-12-26T02:00:00Z','mmHg')),
 event(rec('bp',{systolic:150,diastolic:95},'2026-10-01T10:00:00Z','mmHg')),
 event(rec('note','<privado>','2026-12-28T11:00:00Z')),
 event(rec('old',1,'2026-12-25T12:00:00Z'))
]};
let draft,modal,perfMetric='',chartJobs=[];
const openModal=(title,body)=>modal={title,body};
const measurementInputs=(ids,scope)=>'<input data-scope="'+scope+'" value="'+ids[0]+'">';
const chartPanel=(title,description,type,labels,sets,opts)=>{chartJobs.push({title,description,type,labels,sets,opts});return '<article>'+esc(title)+'</article>'};
const qs=quickMeasureModel(s);
assert.deepEqual(qs.recent.map(x=>x.record.value),[{systolic:120,diastolic:80,setting:'professional',device:'arm_manual',arm:'right'},{systolic:130,diastolic:85,setting:'home',device:'arm_electronic',arm:'left'},80]);
assert.equal(qs.results.length,4);assert.equal(quickMeasureModel(s,'pressao').results.length,1);assert.equal(quickMeasureModel(s,'km').results[0].metric.id,'dist');
assert.equal(measurementValue(qs.recent[0].record,pressure),'120/80 mmHg');
assert.equal(measurementValue(null,distance),'Sem registro');
assert.match(quickMeasureResults(qs),/&lt;Notas&gt;/);
assert.match(quickMeasureResults(qs),/&lt;privado&gt;/);
quickMeasureOpen();assert.equal(modal.title,'Registrar medição');assert.match(modal.body,/Últimas 3 medições/);assert.match(modal.body,/Pesquisar característica/);
quickMeasureQuery='pressao';openManualMeasurement('bp',true);assert.equal(draft.id,'bp');assert.match(modal.body,/data-action="quickMeasureBack"/);quickMeasureOpen(false);assert.match(modal.body,/value="pressao"/);
assert.throws(()=>openManualMeasurement('old',true),/indisponível/);
const prefs={...METRIC_EXPLORER_DEFAULTS};
const model=metricExplorerModel(s,pressure,prefs);
assert.equal(model.rows.length,4);
assert.deepEqual(model.sets[0].data,[110,140,130,120]);assert.deepEqual(model.sets[1].data,[70,90,85,80]);
assert.equal(metricExplorerModel(s,pressure,{...prefs,range:'all'}).rows.length,5);
assert.deepEqual(metricExplorerModel(s,pressure,{...prefs,arm:'left',device:'arm_electronic',setting:'home',series:'systolic'}).sets[0].data,[140,130]);
assert.equal(metricExplorerModel(s,pressure,{...prefs,arm:'unknown'}).rows.length,1);
assert.equal(metricExplorerModel(s,pressure,{...prefs,hour:'5'}).rows.length,1);
const daily=metricExplorerModel(s,pressure,{...prefs,group:'day',aggregate:'mean'});
assert.deepEqual(daily.labels,['25/12/2026','27/12/2026','28/12/2026']);
assert.deepEqual(daily.sets[0].data,[110,140,125]);assert.deepEqual(daily.sets[1].data,[70,90,82.5]);
assert.deepEqual(metricExplorerModel(s,pressure,{...prefs,group:'day',aggregate:'max'}).sets[0].data,[110,140,130]);
assert.deepEqual(metricExplorerModel(s,pressure,{...prefs,group:'day',aggregate:'min'}).sets[0].data,[110,140,120]);
assert.deepEqual(metricExplorerModel(s,pressure,{...prefs,group:'day',aggregate:'last'}).sets[0].data,[110,140,120]);
assert.equal(metricExplorerModel(s,pressure,{...prefs,group:'month'}).labels.length,1);
const radar=metricExplorerModel(s,pressure,{...prefs,view:'radar'});
assert.equal(radar.type,'radar');assert.equal(radar.labels.length,7);assert.equal(radar.sets[0].data[0],125);assert.equal(radar.sets[0].data[1],null);
const pie=metricExplorerModel(s,pressure,{...prefs,view:'pie'});
assert.equal(pie.type,'pie');assert.equal(pie.sets[0].data.reduce((a,b)=>a+b,0),4);assert.equal(pie.heat.flat().reduce((a,b)=>a+b,0),4);
assert.match(metricHeatmapView('Pressão',pie),/quantidade de registros/);
assert.equal(metricExplorerModel(s,pressure,{...prefs,view:'points'}).opts.points,true);
assert.equal(metricExplorerModel(s,pressure,{...prefs,view:'area'}).sets[0].fill,true);
assert.equal(metricExplorerModel(s,weight,{...prefs,arm:'left',series:'diastolic'}).sets[0].data[0],80);
assert.equal(metricExplorerModel(s,pressure,{...prefs,range:'custom',from:'2026-12-28',to:'2026-12-28'}).rows.length,2);
assert.ok(metricExplorerModel(s,pressure,{...prefs,range:'custom',from:'2026-12-29',to:'2026-12-28'}).error);
const out=metricExplorerView();
assert.ok(out.indexOf('<article>Pressão arterial</article>')<out.indexOf('Personalizar gráfico'));
for(const id of ['metricRange','metricView','metricGroup','metricAggregate','metricSeries','metricSetting','metricDevice','metricArm','metricHour'])assert.ok(out.includes('id="'+id+'"'));
assert.equal(chartJobs.length,1);
console.log('PASS: recent measurements, search, registration routing, chronological series, date/pressure filters, aggregations, radar, pie/heatmap counts and explorer controls');
`);
test(assert,{addEventListener(){}});
assert.ok(js.includes("return metricExplorerView()+'<div class=\"row between\"><h2>Desempenho</h2>"));
assert.ok(!js.includes('<h2>Medições privadas</h2>'));
assert.ok(!js.includes('<section class="home-attributes"><h3>Atributos</h3>'));
