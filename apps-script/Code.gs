const SEED = {
  "Config": [
    [
      "chave",
      "valor",
      "descricao"
    ],
    [
      "schema_version",
      "1",
      "Versão do banco"
    ],
    [
      "xp_geral",
      100,
      "XP fixo por missão concluída"
    ],
    [
      "xp_especifico",
      20,
      "Base por efeito concluído"
    ],
    [
      "xp_nivel",
      100,
      "XP por nível"
    ]
  ],
  "Atributos": [
    [
      "id",
      "nome",
      "icone",
      "descricao"
    ],
    [
      "FOR",
      "Força",
      "⚔️",
      "Potência física"
    ],
    [
      "DES",
      "Destreza",
      "🏹",
      "Coordenação e precisão"
    ],
    [
      "CON",
      "Constituição",
      "🛡️",
      "Resistência e disposição"
    ],
    [
      "INT",
      "Inteligência",
      "📚",
      "Raciocínio e conhecimento"
    ],
    [
      "SAB",
      "Sabedoria",
      "🔮",
      "Discernimento e reflexão"
    ],
    [
      "CAR",
      "Carisma",
      "🎭",
      "Expressão e interação"
    ]
  ],
  "Dificuldades": [
    [
      "id",
      "nome",
      "multiplicador"
    ],
    [
      "MF",
      "Muito Fácil",
      0.25
    ],
    [
      "F",
      "Fácil",
      0.5
    ],
    [
      "M",
      "Médio",
      1
    ],
    [
      "D",
      "Difícil",
      1.5
    ],
    [
      "MD",
      "Muito Difícil",
      2
    ]
  ],
  "Habilidades": [
    [
      "id",
      "nome",
      "categoria",
      "atributo_sugerido",
      "pai_id",
      "descricao",
      "ativo"
    ],
    [
      "musculacao",
      "Musculação",
      "Físico",
      "FOR",
      "",
      "",
      true
    ],
    [
      "aerobica",
      "Aeróbica",
      "Físico",
      "CON",
      "",
      "",
      true
    ],
    [
      "artes-marciais",
      "Artes Marciais",
      "Físico",
      "DES",
      "",
      "",
      true
    ],
    [
      "mobilidade",
      "Mobilidade",
      "Físico",
      "DES",
      "",
      "",
      true
    ],
    [
      "engenharia",
      "Engenharia",
      "Ciências",
      "INT",
      "",
      "",
      true
    ],
    [
      "matematica",
      "Matemática",
      "Ciências",
      "INT",
      "",
      "",
      true
    ],
    [
      "fisica",
      "Física",
      "Ciências",
      "INT",
      "",
      "",
      true
    ],
    [
      "arqueologia",
      "Arqueologia",
      "Humanidades",
      "INT",
      "",
      "",
      true
    ],
    [
      "antropologia",
      "Antropologia",
      "Humanidades",
      "SAB",
      "",
      "",
      true
    ],
    [
      "sociologia",
      "Sociologia",
      "Humanidades",
      "SAB",
      "",
      "",
      true
    ],
    [
      "magia-do-caos",
      "Magia do Caos",
      "Magia",
      "SAB",
      "",
      "",
      true
    ],
    [
      "musica",
      "Música",
      "Arte",
      "CAR",
      "",
      "",
      true
    ],
    [
      "guitarra",
      "Guitarra",
      "Arte",
      "DES",
      "musica",
      "",
      true
    ],
    [
      "bateria",
      "Bateria",
      "Arte",
      "DES",
      "musica",
      "",
      true
    ],
    [
      "contrabaixo",
      "Contrabaixo",
      "Arte",
      "DES",
      "musica",
      "",
      true
    ],
    [
      "canto",
      "Canto",
      "Arte",
      "CAR",
      "musica",
      "",
      true
    ],
    [
      "programacao",
      "Programação",
      "Tecnologia",
      "INT",
      "",
      "",
      true
    ],
    [
      "analise-de-dados",
      "Análise de Dados",
      "Tecnologia",
      "INT",
      "",
      "",
      true
    ],
    [
      "filosofia",
      "Filosofia",
      "Humanidades",
      "SAB",
      "",
      "",
      true
    ],
    [
      "historia",
      "História",
      "Humanidades",
      "INT",
      "",
      "",
      true
    ],
    [
      "escrita",
      "Escrita",
      "Arte",
      "CAR",
      "",
      "",
      true
    ],
    [
      "desenho",
      "Desenho",
      "Arte",
      "DES",
      "",
      "",
      true
    ],
    [
      "idiomas",
      "Idiomas",
      "Comunicação",
      "INT",
      "",
      "",
      true
    ],
    [
      "oratoria",
      "Oratória",
      "Comunicação",
      "CAR",
      "",
      "",
      true
    ],
    [
      "meditacao",
      "Meditação",
      "Magia",
      "SAB",
      "",
      "",
      true
    ],
    [
      "leitura",
      "Leitura",
      "Estudo",
      "INT",
      "",
      "",
      true
    ],
    [
      "culinaria",
      "Culinária",
      "Vida prática",
      "DES",
      "",
      "",
      true
    ],
    [
      "organizacao",
      "Organização",
      "Vida prática",
      "SAB",
      "",
      "",
      true
    ]
  ],
  "Caracteristicas": [
    [
      "id",
      "nome",
      "unidade",
      "tipo",
      "privacidade",
      "ativo"
    ],
    [
      "birth",
      "Data de nascimento",
      "",
      "date",
      "privado",
      true
    ],
    [
      "weight",
      "Peso",
      "kg",
      "number",
      "privado",
      true
    ],
    [
      "height",
      "Altura",
      "cm",
      "number",
      "privado",
      true
    ],
    [
      "waist",
      "Circunferência abdominal",
      "cm",
      "number",
      "privado",
      true
    ],
    [
      "bp",
      "Pressão arterial",
      "mmHg",
      "pressure",
      "privado",
      true
    ],
    [
      "reps",
      "Repetições máximas",
      "reps",
      "number",
      "privado",
      true
    ],
    [
      "sleep",
      "Sono",
      "h",
      "number",
      "privado",
      true
    ],
    [
      "duration",
      "Duração da atividade",
      "min",
      "number",
      "privado",
      true
    ]
  ],
  "Personagens": [
    [
      "id",
      "email",
      "nome",
      "classe",
      "avatar",
      "criado_em",
      "ativo"
    ]
  ],
  "Missoes": [
    [
      "id",
      "owner",
      "titulo",
      "descricao",
      "atributo",
      "tarefas_json",
      "medicoes_json",
      "referencias",
      "ativo",
      "atualizado_em"
    ]
  ],
  "Campanhas": [
    [
      "id",
      "owner",
      "titulo",
      "descricao",
      "atributo",
      "tipo",
      "intervalo_dias",
      "missoes_json",
      "medicoes_json",
      "ativo",
      "atualizado_em"
    ]
  ],
  "Instancias": [
    [
      "id",
      "personagem_id",
      "campanha_id",
      "missao_id",
      "ordem",
      "ciclo",
      "disponivel_em",
      "snapshot_json",
      "criado_em"
    ]
  ],
  "Eventos": [
    [
      "id",
      "personagem_id",
      "instancia_id",
      "tipo",
      "alvo_id",
      "data_hora",
      "payload_json"
    ]
  ],
  "Metas": [
    [
      "id",
      "personagem_id",
      "caracteristica_id",
      "valor_alvo",
      "unidade",
      "atualizado_em"
    ]
  ]
};
// v0.2: new sheet only, existing tables remain untouched.
SEED.Interacoes = [['id','remetente_id','destinatario_id','tipo','mensagem','snapshot_json','status','criado_em','respondido_em','instancia_id']];
const ATTR = SEED.Atributos.slice(1).map(r=>r[0]);
const DIFF = Object.fromEntries(SEED.Dificuldades.slice(1).map(r=>[r[0],r[2]]));
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('AvatarUpgrade').addMetaTag('viewport','width=device-width, initial-scale=1');}
function auth_(){const e=Session.getActiveUser().getEmail().toLowerCase();const allow=(PropertiesService.getScriptProperties().getProperty('ALLOWED_EMAILS')||'').toLowerCase().split(',').map(x=>x.trim());if(!e||!allow.includes(e))throw new Error('Acesso não autorizado. Verifique a conta e a lista de acesso.');return e;}
function db_(){const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');if(!id)throw new Error('Configure SPREADSHEET_ID nas propriedades do script.');return SpreadsheetApp.openById(id);}
function initDatabase(){auth_();return lock_(()=>{const ss=db_();Object.keys(SEED).forEach(n=>{let s=ss.getSheetByName(n);if(!s)s=ss.insertSheet(n);if(!s.getLastRow()){const rows=SEED[n];s.getRange(1,1,rows.length,rows[0].length).setValues(rows);s.setFrozenRows(1);s.getRange(1,1,1,rows[0].length).setFontWeight('bold').setBackground('#e7e9ed');}else{const h=s.getRange(1,1,1,SEED[n][0].length).getValues()[0];if(h.join('|')!==SEED[n][0].join('|'))throw new Error('Cabeçalhos incompatíveis: '+n);}});return 'Banco validado';});}
function lock_(fn){const l=LockService.getScriptLock();l.waitLock(30000);try{const result=fn();SpreadsheetApp.flush();return result;}finally{l.releaseLock();}}
function table_(n){const s=db_().getSheetByName(n);if(!s)throw new Error('Execute initDatabase primeiro.');const h=SEED[n][0];if(s.getLastRow()<2)return [];return s.getRange(2,1,s.getLastRow()-1,h.length).getValues().map((r,i)=>Object.assign({_row:i+2},Object.fromEntries(h.map((k,j)=>[k,r[j] instanceof Date?r[j].toISOString():r[j]])))).filter(r=>r[h[0]]!=='');}
function write_(n,obj,old){if(Object.values(obj).some(v=>typeof v==='string'&&v.length>45000))throw new Error('Registro excede o limite da versão inicial. Divida o conteúdo.');const s=db_().getSheetByName(n),h=SEED[n][0];const r=h.map(k=>{const v=obj[k]??'';return typeof v==='string'&&/^[=+\-@]/.test(v)?"'"+v:v;});if(old)s.getRange(old._row,1,1,r.length).setValues([r]);else s.appendRow(r);}
function id_(){return Utilities.getUuid();}
function now_(){return new Date().toISOString();}
function json_(x){return JSON.parse(x||'[]');}
function str_(x,max=180){let s=String(x??'').trim();if(!s||s.length>max)throw new Error('Texto obrigatório ou longo demais.');return s;}
function num_(x,min,max){if(x===''||x===null||x===undefined)throw new Error('Valor obrigatório.');let n=Number(x);if(!Number.isFinite(n)||n<min||n>max)throw new Error('Número inválido.');return n;}
function by_(n,id){return table_(n).find(r=>r.id===id);}
function char_(email){return table_('Personagens').find(r=>r.email===email&&r.ativo===true);}
function requireChar_(email){let c=char_(email);if(!c)throw new Error('Crie seu personagem primeiro.');return c;}
function owned_(n,id,email){let r=by_(n,id);if(!r||r.owner!==email)throw new Error('Registro indisponível.');return r;}
function attr_(v){if(!ATTR.includes(v))throw new Error('Atributo inválido.');return v;}
function config_(){return Object.fromEntries(table_('Config').map(r=>[r.chave,r.valor]));}
function listMeasurements_(list){let ids=Array.from(new Set(list||[]));let catalog=table_('Caracteristicas');if(ids.some(id=>!catalog.some(r=>r.id===id&&r.ativo===true)))throw new Error('Característica inválida.');return ids;}
function cleanTasks_(tasks,attribute){if(!Array.isArray(tasks)||!tasks.length||tasks.length>100)throw new Error('Adicione de 1 a 100 tarefas.');const skill=table_('Habilidades');return tasks.map(t=>{let effects=t.effects?.length?t.effects:[{type:'attribute',id:attribute,difficulty:'M'}];let seen=new Set();effects=effects.map(e=>{if(!(e.difficulty in DIFF)||!(e.type==='attribute'?ATTR.includes(e.id):e.type==='skill'&&skill.some(s=>s.id===e.id&&s.ativo===true)))throw new Error('Efeito inválido.');let k=e.type+e.id;if(seen.has(k))throw new Error('Efeito duplicado.');seen.add(k);return {type:e.type,id:e.id,difficulty:e.difficulty};});if(!effects.some(e=>e.type==='attribute'))throw new Error('Cada tarefa precisa de pelo menos um atributo.');return {id:id_(),title:str_(t.title),instruction:String(t.instruction||'').slice(0,3000),domain:cleanDomain_(t.domain),materials:cleanMaterials_(t.materials),shareTitle:t.shareTitle===true,effects,measurements:listMeasurements_(t.measurements),sets:t.sets?Math.floor(num_(t.sets,1,100)):0,reps:t.reps?Math.floor(num_(t.reps,1,10000)):0};});}
const AVATAR_LIMITS=[4,4,9,13,13,8,5,6,3,14,12,10,9,14,9];
const AVATAR_DEFAULT_CODE='lp1:102110000000000';
function normalizeAvatar_(value){
 let v=String(value||'');
 if(!v.startsWith('lp1:'))return AVATAR_DEFAULT_CODE;
 if(!/^lp1:[0-9a-z]{15}$/.test(v)||v.slice(4).split('').some((x,i)=>parseInt(x,36)>=AVATAR_LIMITS[i]))throw new Error('Configuração de avatar inválida.');
 return v;
}
function save(kind,input){const email=auth_();return lock_(()=>{let old,record;const now=now_();if(kind==='character'){old=char_(email);record={id:old?.id||id_(),email,nome:str_(input.nome),classe:String(input.classe||'').slice(0,100),avatar:normalizeAvatar_(input.avatar??old?.avatar),criado_em:old?.criado_em||now,ativo:true};write_('Personagens',record,old);}
else if(kind==='skill'){old=input.id?by_('Habilidades',input.id):null;if(input.id&&!old)throw new Error('Habilidade não localizada.');let parent=input.pai_id||'';if(parent&&(!by_('Habilidades',parent)||parent===input.id))throw new Error('Habilidade pai inválida.');for(let p=parent,visited=new Set();p;){if(p===input.id||visited.has(p))throw new Error('Ciclo na árvore.');visited.add(p);p=by_('Habilidades',p)?.pai_id||'';}record={id:old?.id||id_(),nome:str_(input.nome),categoria:str_(input.categoria||'Geral'),atributo_sugerido:attr_(input.atributo_sugerido),pai_id:parent,descricao:String(input.descricao||'').slice(0,1000),ativo:input.ativo!==false};write_('Habilidades',record,old);}
else if(kind==='metric'){old=input.id?by_('Caracteristicas',input.id):null;if(input.id&&!old)throw new Error('Característica não localizada.');if(!['number','pressure','date','text'].includes(input.tipo))throw new Error('Tipo inválido.');if(old&&old.tipo!==input.tipo)throw new Error('Crie outra característica para mudar o tipo.');record={id:old?.id||id_(),nome:str_(input.nome),unidade:String(input.unidade||'').slice(0,30),tipo:input.tipo,privacidade:'privado',ativo:input.ativo!==false};write_('Caracteristicas',record,old);}
else if(kind==='mission'){old=input.id?owned_('Missoes',input.id,email):null;const a=attr_(input.atributo);record={id:old?.id||id_(),owner:email,titulo:str_(input.titulo),descricao:String(input.descricao||'').slice(0,3000),atributo:a,tarefas_json:JSON.stringify(cleanTasks_(input.tasks,a)),medicoes_json:JSON.stringify(listMeasurements_(input.measurements)),referencias:String(input.referencias||'').slice(0,3000),ativo:input.ativo!==false,atualizado_em:now};write_('Missoes',record,old);}
else if(kind==='campaign'){old=input.id?owned_('Campanhas',input.id,email):null;let missions=input.missions||[];if(!missions.length||missions.length>30||new Set(missions).size!==missions.length)throw new Error('Selecione missões distintas.');missions.forEach(id=>{if(!owned_('Missoes',id,email).ativo)throw new Error('Missão arquivada.');});if(!['open','closed'].includes(input.tipo))throw new Error('Tipo inválido.');record={id:old?.id||id_(),owner:email,titulo:str_(input.titulo),descricao:String(input.descricao||'').slice(0,3000),atributo:attr_(input.atributo),tipo:input.tipo,intervalo_dias:input.tipo==='open'?Math.floor(num_(input.intervalo_dias,1,365)):0,missoes_json:JSON.stringify(missions),medicoes_json:JSON.stringify(listMeasurements_(input.measurements)),ativo:input.ativo!==false,atualizado_em:now};write_('Campanhas',record,old);}
else if(kind==='goal'){let c=requireChar_(email);let m=by_('Caracteristicas',input.caracteristica_id);if(!m||m.tipo!=='number'||!m.ativo)throw new Error('Meta numérica inválida.');old=table_('Metas').find(r=>r.personagem_id===c.id&&r.caracteristica_id===m.id);record={id:old?.id||id_(),personagem_id:c.id,caracteristica_id:m.id,valor_alvo:num_(input.valor_alvo,0,1e9),unidade:m.unidade,atualizado_em:now};write_('Metas',record,old);}else throw new Error('Tipo inválido.');const actor=kind==='character'?record:char_(email);if(actor){const changed=!old||Object.keys(record).some(k=>!['atualizado_em','criado_em'].includes(k)&&String(old[k]??'')!==String(record[k]??''));if(changed)activityLog_(actor,kind,!!old,record.id);}return record.id;});}
function missionSnapshot_(m){return {title:m.titulo,description:m.descricao,attribute:m.atributo,tasks:json_(m.tarefas_json),measurements:json_(m.medicoes_json),references:m.referencias,shareTitle:json_(m.tarefas_json).every(t=>t.shareTitle===true)};}
function instance_(id,c,m,camp,order,cycle,due,snap){if(by_('Instancias',id))return;write_('Instancias',{id,personagem_id:c.id,campanha_id:camp?.id||'',missao_id:m,ordem:order,ciclo:cycle,disponivel_em:due,snapshot_json:JSON.stringify(snap),criado_em:now_()});}
function start(kind,id){let email=auth_();return lock_(()=>{let c=requireChar_(email),group=id_();if(kind==='mission'){let m=owned_('Missoes',id,email);if(!m.ativo)throw new Error('Arquivada');instance_(group,c,m.id,null,0,1,now_(),missionSnapshot_(m));}else if(kind==='campaign'){let camp=owned_('Campanhas',id,email);if(!camp.ativo)throw new Error('Arquivada');let missions=json_(camp.missoes_json).map(x=>owned_('Missoes',x,email));if(missions.some(m=>!m.ativo))throw new Error('Missão arquivada na campanha.');let batch=missions.map(m=>({id:m.id,snapshot:missionSnapshot_(m)}));let cfg={id:camp.id,title:camp.titulo,type:camp.tipo,interval:camp.intervalo_dias,measurements:json_(camp.medicoes_json),group,batch};if(batch.some(m=>JSON.stringify({...m.snapshot,campaign:cfg}).length>45000))throw new Error('Campanha longa demais. Divida em campanhas menores.');batch.forEach((m,i)=>instance_(group+':1:'+i,c,m.id,camp,i,1,now_(),{...m.snapshot,campaign:cfg}));}else throw new Error('Tipo inválido');return group;});}
function eventRows_(c){return table_('Eventos').filter(e=>e.personagem_id===c.id).map(e=>({...e,payload:json_(e.payload_json)}));}
function stateFor_(c){let events=eventRows_(c);let instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));let done=new Set(events.filter(e=>e.payload.missionDone).map(e=>e.instancia_id));
for(let r of instances){let a=r.snapshot.campaign;if(!a||a.type!=='open'||r.ordem!==0||!by_('Campanhas',a.id)?.ativo)continue;let last=instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo);if(last.length!==a.batch.length||!last.every(x=>done.has(x.id)))continue;let end=events.filter(e=>last.some(x=>x.id===e.instancia_id)&&e.payload.missionDone).map(e=>e.data_hora).sort().pop();let due=new Date(new Date(end).getTime()+a.interval*86400000).toISOString();a.batch.forEach((m,i)=>instance_(a.group+':'+(r.ciclo+1)+':'+i,c,m.id,a,i,r.ciclo+1,due,{...m.snapshot,campaign:a}));}
instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));return {events,instances,done};}
function measurementValues_(ids,values,scope){let catalog=table_('Caracteristicas');return ids.map(id=>{let m=catalog.find(x=>x.id===id);if(!m)throw new Error('Medição não localizada.');let v=values?.[id];if(m.tipo==='pressure'){v={systolic:num_(v?.systolic,1,500),diastolic:num_(v?.diastolic,1,500)};}else if(m.tipo==='number')v=num_(v,0,1e9);else if(m.tipo==='date'){v=str_(v,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||isNaN(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)throw new Error('Data inválida.');}else v=str_(v,500);return {id,value:v,unit:m.unidade,scope,at:now_()};});}
function complete(instanceId,taskId,input){let email=auth_();return lock_(()=>{let c=requireChar_(email),s=stateFor_(c),r=s.instances.find(x=>x.id===instanceId);if(!r)throw new Error('Instância inválida.');let a=r.snapshot.campaign;if(new Date(r.disponivel_em)>new Date())throw new Error('Missão agendada.');if(a?.type==='closed'&&s.instances.some(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.ordem<r.ordem&&!s.done.has(x.id)))throw new Error('Conclua a missão anterior.');let t=r.snapshot.tasks.find(x=>x.id===taskId);if(!t)throw new Error('Tarefa inválida.');if(t.domain==='physical'&&input.confirmPhysical!==true)throw new Error('Confirme que a atividade é adequada à sua condição ou pause a missão.');if(s.events.some(e=>e.instancia_id===r.id&&e.alvo_id===t.id&&e.tipo==='task'))return 'Já registrada';let prior=s.events.filter(e=>e.instancia_id===r.id&&e.tipo==='task');let missionDone=prior.length+1===r.snapshot.tasks.length;let campaignDone=missionDone&&a&&s.instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.id!==r.id).every(x=>s.done.has(x.id));let conf=config_();let xp=t.effects.map(e=>({...e,xp:num_(conf.xp_especifico,0,100000)*DIFF[e.difficulty]}));let measures=measurementValues_(t.measurements,input.taskMeasurements,'task');if(missionDone)measures.push(...measurementValues_(r.snapshot.measurements,input.missionMeasurements,'mission'));if(campaignDone)measures.push(...measurementValues_(a.measurements,input.campaignMeasurements,'campaign'));let sets=[];if(t.sets){if(!Array.isArray(input.sets)||input.sets.length!==t.sets)throw new Error('Registre todas as séries.');sets=input.sets.map(x=>({reps:Math.floor(num_(x.reps,0,10000)),load:x.load===''?null:num_(x.load,0,100000)}));}write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'task',alvo_id:t.id,data_hora:now_(),payload_json:JSON.stringify({missionDone,campaignDone:!!campaignDone,general:missionDone?num_(conf.xp_geral,0,100000):0,xp,measures,sets,taskTitle:t.title,missionTitle:r.snapshot.title,mentor:missionDone?mentorFor_(r.snapshot,true):null})});return 'XP registrado';});}
function measure(id,value){let e=auth_();return lock_(()=>{let c=requireChar_(e),measures=measurementValues_([id],{[id]:value},'manual');write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:'',tipo:'measurement',alvo_id:id,data_hora:now_(),payload_json:JSON.stringify({measures})});return true;});}
function getState(){let email=auth_();return lock_(()=>{let c=char_(email),s=c?stateFor_(c):{events:[],instances:[],done:new Set()};let myMissions=table_('Missoes').filter(r=>r.owner===email);let xp={general:0,attribute:{},skill:{}};s.events.forEach(e=>{xp.general+=e.payload.general||0;(e.payload.xp||[]).forEach(x=>{xp[x.type][x.id]=(xp[x.type][x.id]||0)+x.xp;});});return {character:c||null,attributes:SEED.Atributos.slice(1).map(r=>({id:r[0],nome:r[1],icone:r[2]})),difficulties:SEED.Dificuldades.slice(1).map(r=>({id:r[0],nome:r[1],multiplicador:r[2]})),skills:table_('Habilidades'),metrics:table_('Caracteristicas'),missions:myMissions,campaigns:table_('Campanhas').filter(r=>r.owner===email),instances:s.instances,events:s.events,done:[...s.done],xp,goals:c?table_('Metas').filter(r=>r.personagem_id===c.id):[],config:config_(),starter:STARTER_MISSIONS.map(m=>({id:m.id,titulo:m.titulo,descricao:m.descricao,physical:m.tasks.some(t=>t.domain==='physical'),count:m.tasks.length,installed:!!c&&myMissions.some(x=>x.id==='starter:'+c.id+':'+m.id)})),social:c?socialState_(c,email):{peers:[],timeline:[],activity:[]}};});}

function socialSheet_(){
  const ss=db_(),name='Interacoes',headers=SEED[name][0];
  let sh=ss.getSheetByName(name);if(!sh)sh=ss.insertSheet(name);
  if(!sh.getLastRow()){sh.getRange(1,1,1,headers.length).setValues([headers]);sh.setFrozenRows(1);sh.getRange(1,1,1,headers.length).setFontWeight('bold').setBackground('#e7e9ed');}
  else if(sh.getRange(1,1,1,headers.length).getValues()[0].join('|')!==headers.join('|'))throw new Error('Cabeçalhos incompatíveis: '+name);
  return sh;
}
function socialPeers_(email){
  const allow=(PropertiesService.getScriptProperties().getProperty('ALLOWED_EMAILS')||'').toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
  return table_('Personagens').filter(c=>c.ativo===true&&c.email!==email&&allow.includes(String(c.email).toLowerCase()));
}
function publicCharacter_(c){return {id:c.id,nome:c.nome,classe:c.classe,avatar:c.avatar};}
function socialState_(c,email){
  socialSheet_();
  let peers=socialPeers_(email), permitted=new Set([c.id,...peers.map(p=>p.id)]);
  let rows=table_('Interacoes').filter(r=>(r.remetente_id===c.id||r.destinatario_id===c.id)&&permitted.has(r.remetente_id)&&permitted.has(r.destinatario_id));
  let completed=new Map(table_('Eventos').filter(e=>e.tipo==='task'&&json_(e.payload_json).missionDone).map(e=>[e.personagem_id+'|'+e.instancia_id,e.data_hora]));
  let timeline=rows.map(r=>{
    let snap=r.snapshot_json?JSON.parse(r.snapshot_json):null;
    let completedAt=r.tipo==='challenge'&&r.status==='accepted'?completed.get(r.destinatario_id+'|'+r.instancia_id)||'':'';
    return {id:r.id,sender:r.remetente_id,recipient:r.destinatario_id,type:r.tipo,message:r.mensagem,status:completedAt?'completed':r.status,created:r.criado_em,responded:r.respondido_em,completed:completedAt,instanceId:r.destinatario_id===c.id?r.instancia_id:'',mission:snap?{title:snap.title,attribute:snap.attribute,tasks:snap.tasks?.map(t=>({title:t.title}))||[]}:null};
  }).sort((a,b)=>String(b.created).localeCompare(String(a.created)));
  return {peers:peers.map(publicCharacter_),timeline,activity:sharedActivity_(permitted)};
}
function sendInteraction(input){
  const email=auth_();return lock_(()=>{
    const c=requireChar_(email),recipient=socialPeers_(email).find(p=>p.id===input.recipient);
    if(!recipient)throw new Error('Personagem indisponível.');
    socialSheet_();const types=['kiss','hug','cheer','message','challenge','achievement'];
    if(!types.includes(input.type))throw new Error('Interação inválida.');
    const message=String(input.message??'').trim();if(message.length>500)throw new Error('Mensagem muito longa.');if(input.type==='message'&&!message)throw new Error('Escreva uma mensagem.');
    let snap=null;
    if(input.type==='challenge'){
      let m=owned_('Missoes',input.missionId,email);if(!m.ativo)throw new Error('Missão arquivada.');
      let source=missionSnapshot_(m);
      // Share only the selected mission's title/tasks and XP effects; omit private notes, references and measurements.
      snap={title:source.title,description:'Desafio recebido de '+c.nome,attribute:source.attribute,tasks:source.tasks.map(t=>({id:id_(),title:t.title,domain:t.domain||'',effects:t.effects,measurements:[],sets:0,reps:0})),measurements:[],references:''};
      if(JSON.stringify(snap).length>45000)throw new Error('Desafio longo demais.');
    }else if(input.type==='achievement'){
      let r=by_('Instancias',input.instanceId);if(!r||r.personagem_id!==c.id||!eventRows_(c).some(e=>e.instancia_id===r.id&&e.payload.missionDone))throw new Error('Conclua uma missão sua antes de compartilhá-la.');
      let source=JSON.parse(r.snapshot_json);snap={title:source.title,attribute:source.attribute,tasks:[]};
      if(table_('Interacoes').some(x=>x.tipo==='achievement'&&x.remetente_id===c.id&&x.destinatario_id===recipient.id&&x.instancia_id===r.id))throw new Error('Conquista já compartilhada.');
    }
    const id=id_();write_('Interacoes',{id,remetente_id:c.id,destinatario_id:recipient.id,tipo:input.type,mensagem:message,snapshot_json:snap?JSON.stringify(snap):'',status:input.type==='challenge'?'pending':'sent',criado_em:now_(),respondido_em:'',instancia_id:input.type==='achievement'?input.instanceId:''});return id;
  });
}
function respondChallenge(id,decision){
  const email=auth_();return lock_(()=>{
    const c=requireChar_(email);socialSheet_();
    const row=by_('Interacoes',id);
    if(!row||row.tipo!=='challenge'||row.destinatario_id!==c.id||!socialPeers_(email).some(p=>p.id===row.remetente_id))throw new Error('Desafio indisponível.');
    if(!['accepted','declined'].includes(decision))throw new Error('Resposta inválida.');
    if(row.status!=='pending')return row.status;
    const instanceId='challenge:'+row.id;
    if(decision==='accepted'){let snap=JSON.parse(row.snapshot_json);instance_(instanceId,c,'challenge:'+row.id,null,0,1,now_(),snap);}
    write_('Interacoes',{...row,status:decision,respondido_em:now_(),instancia_id:decision==='accepted'?instanceId:''},row);return decision;
  });
}

const STARTER_MISSIONS=[{"id":"cuidar-guerreiro","titulo":"Cuidar do Guerreiro","atributo":"CON","descricao":"Prioridade para quem está com pressão elevada: monitorar, registrar e procurar avaliação. Não é uma missão de treino nem um diagnóstico.","tasks":[{"title":"Preparar a aferição","instruction":"Use um aparelho de braço validado, manguito adequado, sem exercício, cafeína ou cigarro nos 30 minutos anteriores. Repouse sentado cinco minutos, pés apoiados e braço na altura do coração.","domain":"care","materials":[{"type":"link","title":"Como medir a pressão em casa — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Primeira aferição","instruction":"Meça em repouso. Anote sistólica e diastólica na ficha privada.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":["bp"],"sets":0,"reps":0,"shareTitle":false},{"title":"Segunda aferição","instruction":"Aguarde pelo menos um minuto, repita e registre. Se valores muito elevados persistirem, contate o serviço de saúde. Com dor no peito, falta de ar ou sintomas neurológicos súbitos, emergência (192).","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":["bp"],"sets":0,"reps":0,"shareTitle":false},{"title":"Organizar avaliação profissional","instruction":"Separe os registros para conversar com um profissional. Até ser avaliado, não comece atividades intensas ou com impacto.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}]},{"id":"mobilidade","titulo":"Despertar das Articulações","atributo":"DES","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Movimentos leves e confortáveis; não force amplitudes.","tasks":[{"title":"Ombros e braços","instruction":"Em pé ou sentado, movimente os ombros lentamente para frente e para trás, sem dor.","domain":"physical","materials":[{"type":"diagram","title":"Mobilidade de ombros","diagram":"shoulders"},{"type":"link","title":"Força e flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Alongamento de panturrilhas","instruction":"Com apoio estável, faça alongamento suave de uma perna por vez, sem insistir se houver desconforto.","domain":"physical","materials":[{"type":"diagram","title":"Alongamento com apoio","diagram":"calf"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Mobilidade de quadril e tornozelos","instruction":"Sentado ou com apoio, faça movimentos confortáveis de tornozelos e quadril, sem movimentos bruscos.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Retorno à calma","instruction":"Descanse e registre como se sentiu. Parar antecipadamente também é uma decisão válida.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"forca-base","titulo":"Fundamentos de Força","atributo":"FOR","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Treino introdutório; escolha variações confortáveis e não treine até a falha.","tasks":[{"title":"Aquecimento gradual","instruction":"Movimente-se de maneira confortável antes de começar.","domain":"physical","materials":[{"type":"link","title":"Atividade física e pressão — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Agachamento assistido","instruction":"Use uma cadeira firme para a variante sentar e levantar. Faça poucas repetições confortáveis; descanse e pare se necessário.","domain":"physical","materials":[{"type":"diagram","title":"Sentar e levantar","diagram":"squat"},{"type":"link","title":"Exercícios de força — NHS","url":"https://www.nhs.uk/live-well/exercise/strength-exercises/"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"MF"},{"type":"skill","id":"musculacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Flexão na parede","instruction":"Mãos na parede, pés estáveis; flexione e estenda os braços lentamente, mantendo respiração regular.","domain":"physical","materials":[{"type":"diagram","title":"Flexão na parede","diagram":"wall_push"},{"type":"link","title":"Exercícios de força — NHS","url":"https://www.nhs.uk/live-well/exercise/strength-exercises/"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"MF"},{"type":"skill","id":"musculacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Alongamento suave","instruction":"Relaxe e alongue o peitoral e as pernas dentro de amplitude confortável.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"core-base","titulo":"Centro de Equilíbrio","atributo":"FOR","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Introdução à estabilidade do tronco, sem prender a respiração.","tasks":[{"title":"Aprender o papel do abdômen","instruction":"Leia sobre força, flexibilidade e estabilidade. Abdominais fortalecem musculatura, mas não são um método de redução localizada de gordura.","domain":"study","materials":[{"type":"link","title":"Força e flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Abdominal adaptado","instruction":"Somente se liberado e confortável: deitado, joelhos dobrados, eleve levemente a cabeça e os ombros. Evite puxar a cabeça ou prender o ar. Pare quando quiser.","domain":"physical","materials":[{"type":"diagram","title":"Abdominal de amplitude curta","diagram":"crunch"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"MF"},{"type":"skill","id":"musculacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Movimento de quadril suave","instruction":"Em posição confortável, movimente suavemente a pelve sem sustentar o esforço.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"cardio-base","titulo":"Ritmo dos Viajantes","atributo":"CON","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Caminhada e coordenação; saltos são opcionais e reservados a quem já está liberado para impacto.","tasks":[{"title":"Caminhar em ritmo confortável","instruction":"Escolha um local plano e uma duração que já seja confortável, sem meta de velocidade.","domain":"physical","materials":[{"type":"link","title":"Guia de atividade física — Ministério da Saúde","url":"https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Polichinelo sem salto","instruction":"Se liberado, alterne passos laterais e braços em amplitude confortável. Não há obrigação de saltar.","domain":"physical","materials":[{"type":"diagram","title":"Polichinelo de baixo impacto","diagram":"step_jack"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Pulos e progressão do impacto","instruction":"Estude o movimento. Prática com saltos apenas depois de liberação profissional e adaptação prévia; se não for adequada, faça a alternativa sem salto ou pause.","domain":"physical","materials":[{"type":"link","title":"Guia de atividade física","url":"https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Desacelerar","instruction":"Reduza o ritmo progressivamente e descanse.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"alimentos","titulo":"Alquimia dos Alimentos I","atributo":"INT","descricao":"Mini curso: compreender os alimentos sem dietas restritivas nem metas de peso.","tasks":[{"title":"Conhecer o Guia Alimentar","instruction":"Leia a seção sobre escolhas alimentares. Escreva três aprendizados úteis para a sua rotina.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar para a População Brasileira — Ministério da Saúde","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Identificar grupos de processamento","instruction":"Assista ao vídeo da Secretaria de Atenção Primária e diferencie alimentos in natura, processados e ultraprocessados.","domain":"study","materials":[{"type":"youtube","title":"Alimentos ultraprocessados — Ministério da Saúde","videoId":"36F0fwY3VCk"},{"type":"link","title":"Guia Alimentar","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Montar uma ideia de refeição","instruction":"Imagine uma refeição variada, culturalmente familiar, acessível e saborosa; sem contar calorias ou compensar refeições.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"culinaria","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"rotulos","titulo":"Alquimia dos Alimentos II — Rótulos","atributo":"INT","descricao":"Aprender rotulagem e fazer escolhas informadas sem demonizar alimentos.","tasks":[{"title":"Comparar rótulos","instruction":"Escolha dois produtos da mesma categoria e observe ingredientes, porções e informação de sódio por 100 g ou 100 ml.","domain":"study","materials":[{"type":"link","title":"Orientações nutricionais — Ministério da Saúde","url":"https://www.gov.br/saude/pt-br/composicao/saps/ecv/publicacoes/orientacao-nutricional-para-controle-e-prevencao-da-hipertensao-arterial-sistemica"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Planejar uma compra","instruction":"Liste ingredientes acessíveis para preparar uma refeição em casa. Não é uma dieta ou prescrição.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"organizacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"educacao-fisica","titulo":"Academia dos Heróis I — Teoria do Treino","atributo":"INT","descricao":"Mini curso de educação física: capacidades físicas, progressão e recuperação.","tasks":[{"title":"Atividade física versus exercício","instruction":"Leia a introdução do guia e explique a diferença com exemplos do seu cotidiano.","domain":"study","materials":[{"type":"link","title":"Guia de Atividade Física — Ministério da Saúde","url":"https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Força, resistência e mobilidade","instruction":"Compare as três capacidades e escreva um exemplo de cada; não é necessário executar.","domain":"study","materials":[{"type":"link","title":"Força e flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/"}],"effects":[{"type":"attribute","id":"INT","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Progressão e segurança","instruction":"Explique por que começar no nível adequado, recuperar-se, respirar durante os movimentos e aumentar gradualmente importa.","domain":"study","materials":[{"type":"link","title":"AHA — atividade física e pressão","url":"https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/"}],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"leitura","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"descanso","titulo":"A Taverna — Recuperação","atributo":"CON","descricao":"Cuidar do descanso e organizar uma rotina sustentável.","tasks":[{"title":"Planejar o descanso","instruction":"Organize um horário realista para dormir e respeite o cansaço. Não compense descanso com treino extra.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Revisar os próximos passos","instruction":"Identifique um hábito que ficou fácil e outro que pode ser adaptado; não transforme dias de repouso em falhas.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}]},{"id":"magia-diario","titulo":"Primeira página do Grimório","atributo":"SAB","descricao":"Prática simbólica e reflexiva, sem alegações sobrenaturais ou obrigação de esforço.","tasks":[{"title":"Intenção do dia","instruction":"Escreva uma intenção realizável e os meios concretos de agir sobre ela.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"magia-do-caos","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Observação consciente","instruction":"Faça uma breve pausa tranquila, anotando pensamentos e percepções. Pare se não se sentir confortável.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"meditacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisão crítica","instruction":"Anote o que aconteceu e se a prática ajudou a orientar suas ações.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"magia-do-caos","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]}];
function cleanDomain_(x){return ['physical','magic','study','care'].includes(x)?x:'';}
function cleanMaterials_(input){
 if(input===undefined||input===null)return [];
 if(!Array.isArray(input)||input.length>8)throw new Error('Até 8 materiais por subitem.');
 return input.map(m=>{
  let title=str_(m.title||'Material',150),type=m.type;
  if(type==='youtube'){let videoId=String(m.videoId||'');if(!/^[A-Za-z0-9_-]{11}$/.test(videoId))throw new Error('ID YouTube inválido.');return {type,title,videoId};}
  if(type==='diagram'){let diagram=String(m.diagram||'');if(!['squat','wall_push','crunch','step_jack','shoulders','calf'].includes(diagram))throw new Error('Diagrama não reconhecido.');return {type,title,diagram};}
  if(type==='image'||type==='link'){let url=String(m.url||'');if(url.length>2000||!/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:[/?#][^\s<>"']*)?$/.test(url))throw new Error('Use um endereço HTTPS válido.');return {type,title,url};}
  if(type==='text')return {type,title,text:str_(m.text,3000)};
  throw new Error('Tipo de material inválido. Use text, link, image, youtube ou diagram.');
 });
}
function activityLog_(c,kind,updated,id){
 if(!c)return;write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:'',tipo:'activity',alvo_id:id,data_hora:now_(),payload_json:JSON.stringify({kind,action:updated?'updated':'created'})});
}
function installStarter(ids){const email=auth_();return lock_(()=>{
 let c=requireChar_(email);if(!Array.isArray(ids)||!ids.length||ids.length>STARTER_MISSIONS.length||new Set(ids).size!==ids.length||ids.some(id=>!STARTER_MISSIONS.some(m=>m.id===id)))throw new Error('Seleção inválida.');
 let n=0;for(let m of STARTER_MISSIONS.filter(x=>ids.includes(x.id))){let id='starter:'+c.id+':'+m.id;if(by_('Missoes',id))continue;write_('Missoes',{id,owner:email,titulo:m.titulo,descricao:m.descricao,atributo:m.atributo,tarefas_json:JSON.stringify(cleanTasks_(m.tasks,m.atributo)),medicoes_json:'[]',referencias:'',ativo:true,atualizado_em:now_()});activityLog_(c,'mission',false,id);n++;}return n;
 });}
const MENTOR_MESSAGES={
 magic:{full:{name:'Sagoru Tojo',text:'Excelente, aprendiz! Sua prática uniu intenção e ação. Registre o que aprendeu.'},partial:{name:'Sujito Kimiyami',text:'Ei, aprendiz! O treino ficou pela metade. Descubra o obstáculo, ajuste o plano e retome quando estiver pronto. Superar um limite também é saber quando parar.'}},
 physical:{full:{name:'Americano Desu',text:'Bravo, broto maravilhoso! Você cumpriu a missão no seu ritmo. Recuperar-se também faz parte do treino.'},partial:{name:'Clube de Bodybuilding',text:'Estamos com você! Respeite seus limites, descanse e tente novamente quando estiver bem. Não há punição por interromper uma sessão.'}}
};
function mentorFor_(snapshot,full){
 let tasks=snapshot.tasks||[],domains=tasks.map(t=>t.domain);
 let domain=domains.includes('physical')?'physical':domains.includes('magic')?'magic':'';
 if(!domain&&!domains.some(Boolean)){let catalog=table_('Habilidades');let ids=tasks.flatMap(t=>(t.effects||[]).filter(e=>e.type==='skill').map(e=>e.id));let cats=catalog.filter(x=>ids.includes(x.id)).map(x=>String(x.categoria).toLowerCase());if(cats.includes('físico'))domain='physical';else if(cats.includes('magia'))domain='magic';}
 return domain?MENTOR_MESSAGES[domain][full?'full':'partial']:null;
}
function pauseMission(instanceId){
 const email=auth_();return lock_(()=>{let c=requireChar_(email),r=by_('Instancias',instanceId);if(!r||r.personagem_id!==c.id||new Date(r.disponivel_em)>new Date())throw new Error('Missão indisponível.');
 let snap=JSON.parse(r.snapshot_json),ev=eventRows_(c).filter(e=>e.instancia_id===r.id),count=ev.filter(e=>e.tipo==='task').length;if(count>=snap.tasks.length)return 'Já concluída';
 if(snap.campaign?.type==='closed'&&snap.campaign&&r.ordem>0){let all=table_('Instancias').filter(x=>x.personagem_id===c.id&&x.ciclo===r.ciclo&&x.ordem<r.ordem&&JSON.parse(x.snapshot_json).campaign?.group===snap.campaign.group);let done=new Set(eventRows_(c).filter(e=>e.payload.missionDone).map(e=>e.instancia_id));if(all.some(x=>!done.has(x.id)))throw new Error('Missão ainda bloqueada.');}
 if(ev.some(e=>e.tipo==='attempt'&&e.payload.count===count))return 'Pausa já registrada';
 write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'attempt',alvo_id:'',data_hora:now_(),payload_json:JSON.stringify({count,total:snap.tasks.length,mentor:mentorFor_(snap,false)})});return 'Pausa registrada; retome quando quiser.';
 });}
function sharedActivity_(permitted){
 const instances=table_('Instancias').filter(r=>permitted.has(r.personagem_id)),map=new Map(instances.map(r=>[r.id,{...r,snapshot:JSON.parse(r.snapshot_json)}])),events=table_('Eventos').filter(e=>permitted.has(e.personagem_id)&&['activity','task','attempt'].includes(e.tipo));let out=[];
 for(let r of instances){if(new Date(r.disponivel_em)>new Date())continue;let sn=map.get(r.id).snapshot;out.push({id:'start:'+r.id,actor:r.personagem_id,type:'start',created:r.criado_em,title:sn.shareTitle===true?sn.title:'',xp:0});}
 for(let e of events){let p=json_(e.payload_json),r=map.get(e.instancia_id),sn=r?.snapshot;if(e.tipo==='activity'){
   if(!['character','mission','campaign','skill','metric','goal'].includes(p.kind))continue;out.push({id:e.id,actor:e.personagem_id,type:'activity',created:e.data_hora,kind:p.kind,action:p.action});continue;
  }
  if(!r||r.personagem_id!==e.personagem_id)continue;
  if(e.tipo==='task'){out.push({id:e.id,actor:e.personagem_id,type:p.missionDone?'missionDone':'taskDone',created:e.data_hora,title:sn.shareTitle===true?sn.title:'',xp:Number(p.general)||0,tasks:1,missions:p.missionDone?1:0,mentor:p.mentor||null});}
  else if(e.tipo==='attempt')out.push({id:e.id,actor:e.personagem_id,type:'paused',created:e.data_hora,title:sn.shareTitle===true?sn.title:'',mentor:p.mentor||null});
 }
 // Keep every event needed for the calendar month/week plus the most recent feed entries.
 out.sort((a,b)=>String(b.created).localeCompare(String(a.created)));let cutoff=Date.now()-35*86400000;return out.filter((x,i)=>i<120||Date.parse(x.created)>=cutoff);
}
