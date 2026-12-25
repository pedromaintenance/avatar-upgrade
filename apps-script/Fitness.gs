// AvatarUpgrade — Mestre de Treino. Deterministic catalog; no medical diagnosis or volume prescription.
// id, title, group, variant family, video id, educator, equipment, prerequisites
const FITNESS_GROUPS={
 strength:{name:'Força — membros superiores e inferiores',attribute:'FOR',skill:'musculacao'},
 core:{name:'Força — centro do corpo',attribute:'FOR',skill:'musculacao'},
 cardio:{name:'Aeróbica e coordenação',attribute:'CON',skill:'aerobica'},
 mobility:{name:'Mobilidade e alongamento',attribute:'DES',skill:'mobilidade'},
 boxing:{name:'Boxe — fundamentos',attribute:'DES',skill:'artes-marciais'},
 muay:{name:'Muay Thai — fundamentos',attribute:'DES',skill:'artes-marciais'},
 karate:{name:'Karatê Shotokan — fundamentos',attribute:'DES',skill:'artes-marciais'},
 bjj:{name:'Jiu-jitsu — fundamentos no tatame',attribute:'DES',skill:'artes-marciais'},
 gym:{name:'Academia — máquinas',attribute:'FOR',skill:'musculacao'}
};
const FITNESS_EQUIPMENT={mat:'Tatame',mitts:'Manoplas',bag:'Saco de pancadas',gloves:'Luvas e bandagens',partner:'Parceiro experiente e instrutor/supervisão qualificada',legpress:'Leg press',pulldown:'Máquina de puxada alta',chestpress:'Máquina de supino sentado'};
const FITNESS_ANSWERS={unknown:'Não conheço, quero aprender',seen:'Conheço, mas não pratico com segurança',ready:'Tenho experiência e consigo fazer',preferred:'Tenho experiência e prefiro esta versão',avoid:'Não consigo / não quero fazer'};
const FITNESS_CATALOG=[
 ['squat','Agachamento livre','strength','squat','74M1nBk1r0U','Dr. O’Donovan e fisioterapeuta Ella Boys — 3:12'],
 ['chair','Sentar e levantar de cadeira firme','strength','squat','JIXkf_i3kG0','Cleveland Clinic — 1:55'],
 ['push','Flexão convencional no chão','strength','push','WDIpL0pjun0','NASM'],
 ['wall','Flexão na parede','strength','push','JIXkf_i3kG0','Cleveland Clinic — 5:46'],
 ['incline','Flexão inclinada em apoio fixo e firme','strength','push','JIXkf_i3kG0','Cleveland Clinic — 6:54'],
 ['lunge','Afundo','strength','lunge','74M1nBk1r0U','Dr. O’Donovan e Ella Boys — 5:31'],
 ['calfraise','Elevação de panturrilhas','strength','calfraise','74M1nBk1r0U','Dr. O’Donovan e Ella Boys — 9:53'],
 ['bridge','Ponte de glúteos','strength','bridge','74M1nBk1r0U','Dr. O’Donovan e Ella Boys — 13:24'],
 ['crunch','Abdominal tradicional (crunch)','core','crunch','shX_Ux6MxvI','Joanna Soh'],
 ['bird','Bird dog (braço e perna opostos)','core','bird','W0viFYI5azE','Maximum Performance Physical Therapy & Fitness'],
 ['deadbug','Dead bug','core','deadbug','W0viFYI5azE','Maximum Performance Physical Therapy & Fitness'],
 ['march','Marcha no lugar','cardio','march','_Ox0N-Ab3Sc','Dr. O’Donovan'],
 ['jack','Polichinelo tradicional','cardio','jack','ttVmvj88Zwc','PureGym — treinador Tom'],
 ['stepjack','Polichinelo sem salto (step jack)','cardio','jack','tAxsjfzsfWc','Prime Fitness'],
 ['jump','Salto vertical com flexão de joelhos','cardio','jump','BRfxI2Es2lE','PureGym — salto com agachamento'],
 ['cheststretch','Alongamento de ombros e peitoral','mobility','cheststretch','WnZ8snlfNec','Bupa Health'],
 ['calfstretch','Alongamento de panturrilhas','mobility','calfstretch','WnZ8snlfNec','Bupa Health'],
 ['quadstretch','Alongamento de quadríceps','mobility','quadstretch','LTzYM-mu_mw','East Cheshire NHS Trust'],
 ['hamstretch','Alongamento de posterior de coxa','mobility','hamstretch','LTzYM-mu_mw','East Cheshire NHS Trust'],
 ['hipankle','Mobilidade de quadril e tornozelos','mobility','hipankle','lDvft86j08E','Ademar Rodrigues Personal'],
 ['catcow','Gato-vaca (mobilidade de coluna)','mobility','catcow','W0viFYI5azE','Maximum Performance Physical Therapy & Fitness'],
 ['boxbase','Boxe: base e deslocamento','boxing','boxbase','D8DouKeOkfI','Tony Jeffries — fundamentos'],
 ['boxshadow','Boxe: sombra sem contato','boxing','boxshadow','fWfsbL2ulj8','Tony Jeffries',[],['boxbase']],
 ['muaibase','Muay Thai: postura e deslocamento','muay','muaibase','vXv6uvrUjKo','fightTIPS — aula introdutória'],
 ['muaishadow','Muay Thai: sombra sem contato','muay','muaishadow','vXv6uvrUjKo','fightTIPS — seção shadowboxing',[],['muaibase']],
 ['karatebase','Karatê: bases e kihon sem contato','karate','karatebase','Zi2TVRFEG6o','Zen-Shin Martial Arts Birmingham'],
 ['taikyoku','Kata Taikyoku Shodan','karate','taikyoku','jH6bv4GDpp0','Sensei Jason Leung',[],['karatebase']],
 ['heian','Kata Heian Shodan','karate','heian','q1Rg8rUpjjw','Sensei Jason Leung',[],['karatebase','taikyoku']],
 ['boxmitt','Boxe: manopla supervisionada','boxing','boxmitt','sosj4UnSeFU','Tony Jeffries — fundamentos de manoplas',['mitts','gloves','partner'],['boxbase','boxshadow']],
 ['muaymitt','Muay Thai: manopla supervisionada','muay','muaymitt','-0WdNhpSRBo','AKA Thailand — introdução',['mitts','gloves','partner'],['muaibase','muaishadow']],
 ['boxbag','Boxe: saco de pancadas supervisionado','boxing','boxbag','7EHSN5T-ZQE','Tony Jeffries',['bag','gloves','partner'],['boxbase','boxshadow']],
 ['muaybag','Muay Thai: saco de pancadas supervisionado','muay','muaybag','vXv6uvrUjKo','fightTIPS — seção heavybag',['bag','gloves','partner'],['muaibase','muaishadow']],
 ['bjjshrimp','Jiu-jitsu: deslocamento de quadril (shrimp)','bjj','bjjshrimp','Zn0FksA3b3w','Jungdohan Martial Arts TV',['mat','partner']],
 ['bjjbridge','Jiu-jitsu: ponte de quadril','bjj','bjjbridge','Zn0FksA3b3w','Jungdohan Martial Arts TV',['mat','partner']],
 ['bjjstand','Jiu-jitsu: levantamento técnico','bjj','bjjstand','Zn0FksA3b3w','Jungdohan Martial Arts TV',['mat','partner']],
 ['legpress','Leg press','gym','legpress','p5dCqF7wWUw','PureGym',['legpress','partner']],
 ['pulldown','Puxada alta na máquina','gym','pulldown','kwJeh3QyhVE','Gold’s Gym',['pulldown','partner']],
 ['chestpress','Supino sentado na máquina','gym','chestpress','CIykDiF4sfg','PureGym',['chestpress','partner']]
].map(([id,title,group,family,videoId,educator,equipment=[],prerequisites=[]])=>({id,title,group,family,videoId,educator,equipment,prerequisites}));
function fitnessClean_(raw){
 if(!raw||!['home','gym'].includes(raw.location))throw Error('Escolha o ambiente.');
 const groups=Object.keys(FITNESS_GROUPS).filter(k=>Array.isArray(raw.groups)&&raw.groups.includes(k));
 if(!groups.length)throw Error('Escolha pelo menos uma área.');
 const equipment=raw.location==='gym'?Object.keys(FITNESS_EQUIPMENT).filter(k=>Array.isArray(raw.equipment)&&raw.equipment.includes(k)):[];
 const answers={};
 FITNESS_CATALOG.forEach(e=>{const a=raw.answers?.[e.id];if(Object.prototype.hasOwnProperty.call(FITNESS_ANSWERS,a))answers[e.id]=a});
 return {location:raw.location,groups,equipment,answers,ready:raw.ready===true};
}
function fitnessPlan_(raw){
 const p=fitnessClean_(raw),groups={},learning={},blocked=[];
 const experienced=id=>['ready','preferred'].includes(p.answers[id]);
 const viable=e=>e.equipment.every(k=>p.equipment.includes(k))&&e.prerequisites.every(experienced);
 const eligible=FITNESS_CATALOG.filter(e=>p.groups.includes(e.group)&&(p.location==='gym'||!e.equipment.length));
 const chosen=new Map();
 eligible.forEach(e=>{
  const a=p.answers[e.id];if(!a||a==='avoid')return;
  if(!viable(e)){blocked.push({id:e.id,reason:e.equipment.some(k=>!p.equipment.includes(k))?'Equipamento ou supervisão não disponível':'Fundamentos ainda não praticados'});return;}
  if(p.ready&&experienced(e.id)){
   const k=e.group+':'+e.family,old=chosen.get(k);
   if(!old||a==='preferred'&&p.answers[old.id]!=='preferred')chosen.set(k,e);
  }else if(!experienced(e.id))(learning[e.group]||(learning[e.group]=[])).push(e);
 });
 // A family is one movement pattern; don't assign multiple push-up/squat variants by default.
 chosen.forEach(e=>(groups[e.group]||(groups[e.group]=[])).push(e));
 return {profile:p,training:groups,learning,blocked};
}
function fitnessProfileSheet_(){
 const ss=db_();let sh=ss.getSheetByName('PerfisTreino');
 if(!sh){sh=ss.insertSheet('PerfisTreino');sh.getRange(1,1,1,3).setValues([['personagem_id','perfil_json','atualizado_em']]);sh.setFrozenRows(1);}
 return sh;
}
function fitnessReadProfile_(c){
 const sh=fitnessProfileSheet_(),last=sh.getLastRow();
 if(last<2)return null;
 const row=sh.getRange(2,1,last-1,3).getValues().find(r=>r[0]===c.id);
 return row?JSON.parse(row[1]):null;
}
function fitnessWriteProfile_(c,p){
 // Do not retain the current medical/readiness response. Keep separate equipment per location.
 const sh=fitnessProfileSheet_(),last=sh.getLastRow(),rows=last>1?sh.getRange(2,1,last-1,3).getValues():[],idx=rows.findIndex(r=>r[0]===c.id);
 let old=idx>=0?JSON.parse(rows[idx][1]):{},record={location:p.location,groups:p.groups,answers:p.answers,equipmentByLocation:{...(old.equipmentByLocation||{}),[p.location]:p.equipment}};
 const row=[c.id,JSON.stringify(record),now_()];
 if(idx>=0)sh.getRange(idx+2,1,1,3).setValues([row]);else sh.appendRow(row);
}
function getFitnessAssistant(){
 const email=auth_();return lock_(()=>{const c=requireChar_(email);return {catalog:FITNESS_CATALOG,groups:FITNESS_GROUPS,equipment:FITNESS_EQUIPMENT,answers:FITNESS_ANSWERS,profile:fitnessReadProfile_(c)};});
}
function previewFitness(input){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),result=fitnessPlan_(input);fitnessWriteProfile_(c,result.profile);return result;});
}
function fitnessTask_(e,learning,activeSkills){
 const g=FITNESS_GROUPS[e.group],effects=[{type:'attribute',id:learning?'INT':g.attribute,difficulty:learning?'F':'M'}];
 if(activeSkills.includes(g.skill))effects.push({type:'skill',id:g.skill,difficulty:learning?'F':'M'});
 return {title:(learning?'Estudar — ':'')+e.title,domain:learning?'study':'physical',
 instruction:learning?'Assista à demonstração e identifique a posição inicial, a execução e os erros comuns. Esta tarefa não exige prática física.':'Execute a variante indicada dentro da sua capacidade já conhecida e das orientações profissionais aplicáveis. Sem meta de séries, repetições, tempo ou carga; pare diante de dor ou mal-estar. Não siga metas do vídeo.'+(e.equipment.length?' Confirme ambiente, equipamentos e supervisão indicados.':''),
 materials:[{type:'youtube',title:e.educator+' — '+e.title,videoId:e.videoId}],effects,measurements:[],sets:0,reps:0,shareTitle:false};
}
function installFitness(input,selected){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),plan=fitnessPlan_(input),groups=FITNESS_GROUPS;
  if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length)throw Error('Selecione os treinamentos ou aulas.');
  const activeSkills=table_('Habilidades').filter(s=>s.ativo===true).map(s=>s.id);
  let records=selected.map(key=>{
   const [type,g,...extra]=String(key).split(':');if(extra.length||!['training','learning'].includes(type)||!Object.prototype.hasOwnProperty.call(groups,g)||!plan[type][g]?.length)throw Error('Seleção indisponível. Revise o questionário.');
   const learn=type==='learning',entries=plan[type][g],a=learn?'INT':groups[g].attribute;
   const id='fitness:'+c.id+':'+type+':'+g+':'+entries.map(e=>e.id).join('.');
   return {id,owner:email,titulo:(learn?'Academia — aprender: ':'Treino — ')+groups[g].name,descricao:learn?'Aula em vídeo sobre movimentos novos. Não exige execução física.':'Treino selecionado pelo perfil pessoal. Sem metas de desempenho. Somente movimentos que você declarou conseguir realizar.',atributo:a,tarefas_json:JSON.stringify(cleanTasks_(entries.map(e=>fitnessTask_(e,learn,activeSkills)),a)),medicoes_json:'[]',referencias:'Mestre de Treino',ativo:true,atualizado_em:now_()};
  });
  const known=new Set(table_('Missoes').filter(m=>m.owner===email).map(m=>m.id));let count=0;
  records.forEach(r=>{if(!known.has(r.id)){write_('Missoes',r);activityLog_(c,'mission',false,r.id);count++;}});
  fitnessWriteProfile_(c,plan.profile);return {created:count,existing:records.length-count};
 });
}
