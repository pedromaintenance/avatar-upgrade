const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../apps-script/Index.html'),'utf8').split('<script>')[1].split('</script>')[0].replace(/setupAppearance\(\);\s*load\(\);/,'');
const mock=`const document={addEventListener(){}};const assert=(v,m)=>{if(!v)throw Error(m)};`;
const test=`
s={attributes:[{id:'INT',nome:'Inteligência'}],missions:[{id:'m',titulo:'Álgebra',ativo:true}],instances:[{id:'i',disponivel_em:'2027-01-01T12:00:00.000Z',snapshot:{title:'Álgebra'}}],done:[],planning:{emailEnabled:true,rows:[{id:'p000000000001',instancia_id:'i',title:'Álgebra <x>',attribute:'INT',inicio:'2027-01-13T22:00:00.000Z',fim:'2027-01-13T23:00:00.000Z',status:'active',agenda:true,popup:30,email_min:60,sync:'ok',complete:false}]}};
planDay='2027-01-13';planView='day';
assert(planIso('2027-01-13T19:00')==='2027-01-13T22:00:00.000Z','timezone conversion');
assert(planLocal('2027-01-13T22:00:00.000Z')==='2027-01-13T19:00','timezone local');
assert(planningView().includes('Álgebra &lt;x&gt;')&&planningView().includes('19:00 – 20:00'),'day view escaped title and hour');
planView='week';assert(planRange().start==='2027-01-11'&&planRange().end==='2027-01-18','week Monday to Sunday');
planView='month';assert(planRange().start==='2027-01-01'&&planRange().end==='2027-02-01','month range');
assert((planningView().match(/class="plan-day"/g)||[]).length===31,'month renders 31 dates');
assert(remindersView().includes('1 h antes')&&remindersView().includes('Agenda sincronizada'),'reminders and state');
assert(planOffsetField('emailLead',90).includes('value="90"'),'custom offset preserved');
assert(planOffsetField('emailLead',0).includes('value="0"'),'zero offset preserved');
console.log('PASS: planning UI functions, date ranges, timezone, escaping and offset selection');
`;
new Function(mock+'\n'+source+'\n'+test)();
