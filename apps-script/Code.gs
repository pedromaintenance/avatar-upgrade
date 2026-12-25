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
function cleanTasks_(tasks,attribute){if(!Array.isArray(tasks)||!tasks.length||tasks.length>100)throw new Error('Adicione de 1 a 100 tarefas.');const skill=table_('Habilidades');return tasks.map(t=>{let effects=t.effects?.length?t.effects:[{type:'attribute',id:attribute,difficulty:'M'}];let seen=new Set();effects=effects.map(e=>{if(!(e.difficulty in DIFF)||!(e.type==='attribute'?ATTR.includes(e.id):e.type==='skill'&&skill.some(s=>s.id===e.id&&s.ativo===true)))throw new Error('Efeito inválido.');let k=e.type+e.id;if(seen.has(k))throw new Error('Efeito duplicado.');seen.add(k);return {type:e.type,id:e.id,difficulty:e.difficulty};});if(!effects.some(e=>e.type==='attribute'))throw new Error('Cada tarefa precisa de pelo menos um atributo.');return {id:id_(),title:str_(t.title),effects,measurements:listMeasurements_(t.measurements),sets:t.sets?Math.floor(num_(t.sets,1,100)):0,reps:t.reps?Math.floor(num_(t.reps,1,10000)):0};});}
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
else if(kind==='goal'){let c=requireChar_(email);let m=by_('Caracteristicas',input.caracteristica_id);if(!m||m.tipo!=='number'||!m.ativo)throw new Error('Meta numérica inválida.');old=table_('Metas').find(r=>r.personagem_id===c.id&&r.caracteristica_id===m.id);record={id:old?.id||id_(),personagem_id:c.id,caracteristica_id:m.id,valor_alvo:num_(input.valor_alvo,0,1e9),unidade:m.unidade,atualizado_em:now};write_('Metas',record,old);}else throw new Error('Tipo inválido.');return record.id;});}
function missionSnapshot_(m){return {title:m.titulo,description:m.descricao,attribute:m.atributo,tasks:json_(m.tarefas_json),measurements:json_(m.medicoes_json),references:m.referencias};}
function instance_(id,c,m,camp,order,cycle,due,snap){if(by_('Instancias',id))return;write_('Instancias',{id,personagem_id:c.id,campanha_id:camp?.id||'',missao_id:m,ordem:order,ciclo:cycle,disponivel_em:due,snapshot_json:JSON.stringify(snap),criado_em:now_()});}
function start(kind,id){let email=auth_();return lock_(()=>{let c=requireChar_(email),group=id_();if(kind==='mission'){let m=owned_('Missoes',id,email);if(!m.ativo)throw new Error('Arquivada');instance_(group,c,m.id,null,0,1,now_(),missionSnapshot_(m));}else if(kind==='campaign'){let camp=owned_('Campanhas',id,email);if(!camp.ativo)throw new Error('Arquivada');let missions=json_(camp.missoes_json).map(x=>owned_('Missoes',x,email));if(missions.some(m=>!m.ativo))throw new Error('Missão arquivada na campanha.');let batch=missions.map(m=>({id:m.id,snapshot:missionSnapshot_(m)}));let cfg={id:camp.id,title:camp.titulo,type:camp.tipo,interval:camp.intervalo_dias,measurements:json_(camp.medicoes_json),group,batch};if(batch.some(m=>JSON.stringify({...m.snapshot,campaign:cfg}).length>45000))throw new Error('Campanha longa demais. Divida em campanhas menores.');batch.forEach((m,i)=>instance_(group+':1:'+i,c,m.id,camp,i,1,now_(),{...m.snapshot,campaign:cfg}));}else throw new Error('Tipo inválido');return group;});}
function eventRows_(c){return table_('Eventos').filter(e=>e.personagem_id===c.id).map(e=>({...e,payload:json_(e.payload_json)}));}
function stateFor_(c){let events=eventRows_(c);let instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));let done=new Set(events.filter(e=>e.payload.missionDone).map(e=>e.instancia_id));
for(let r of instances){let a=r.snapshot.campaign;if(!a||a.type!=='open'||r.ordem!==0||!by_('Campanhas',a.id)?.ativo)continue;let last=instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo);if(last.length!==a.batch.length||!last.every(x=>done.has(x.id)))continue;let end=events.filter(e=>last.some(x=>x.id===e.instancia_id)&&e.payload.missionDone).map(e=>e.data_hora).sort().pop();let due=new Date(new Date(end).getTime()+a.interval*86400000).toISOString();a.batch.forEach((m,i)=>instance_(a.group+':'+(r.ciclo+1)+':'+i,c,m.id,a,i,r.ciclo+1,due,{...m.snapshot,campaign:a}));}
instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));return {events,instances,done};}
function measurementValues_(ids,values,scope){let catalog=table_('Caracteristicas');return ids.map(id=>{let m=catalog.find(x=>x.id===id);if(!m)throw new Error('Medição não localizada.');let v=values?.[id];if(m.tipo==='pressure'){v={systolic:num_(v?.systolic,1,500),diastolic:num_(v?.diastolic,1,500)};}else if(m.tipo==='number')v=num_(v,0,1e9);else if(m.tipo==='date'){v=str_(v,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||isNaN(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)throw new Error('Data inválida.');}else v=str_(v,500);return {id,value:v,unit:m.unidade,scope,at:now_()};});}
function complete(instanceId,taskId,input){let email=auth_();return lock_(()=>{let c=requireChar_(email),s=stateFor_(c),r=s.instances.find(x=>x.id===instanceId);if(!r)throw new Error('Instância inválida.');let a=r.snapshot.campaign;if(new Date(r.disponivel_em)>new Date())throw new Error('Missão agendada.');if(a?.type==='closed'&&s.instances.some(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.ordem<r.ordem&&!s.done.has(x.id)))throw new Error('Conclua a missão anterior.');let t=r.snapshot.tasks.find(x=>x.id===taskId);if(!t)throw new Error('Tarefa inválida.');if(s.events.some(e=>e.instancia_id===r.id&&e.alvo_id===t.id&&e.tipo==='task'))return 'Já registrada';let prior=s.events.filter(e=>e.instancia_id===r.id&&e.tipo==='task');let missionDone=prior.length+1===r.snapshot.tasks.length;let campaignDone=missionDone&&a&&s.instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.id!==r.id).every(x=>s.done.has(x.id));let conf=config_();let xp=t.effects.map(e=>({...e,xp:num_(conf.xp_especifico,0,100000)*DIFF[e.difficulty]}));let measures=measurementValues_(t.measurements,input.taskMeasurements,'task');if(missionDone)measures.push(...measurementValues_(r.snapshot.measurements,input.missionMeasurements,'mission'));if(campaignDone)measures.push(...measurementValues_(a.measurements,input.campaignMeasurements,'campaign'));let sets=[];if(t.sets){if(!Array.isArray(input.sets)||input.sets.length!==t.sets)throw new Error('Registre todas as séries.');sets=input.sets.map(x=>({reps:Math.floor(num_(x.reps,0,10000)),load:x.load===''?null:num_(x.load,0,100000)}));}write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'task',alvo_id:t.id,data_hora:now_(),payload_json:JSON.stringify({missionDone,campaignDone:!!campaignDone,general:missionDone?num_(conf.xp_geral,0,100000):0,xp,measures,sets,taskTitle:t.title,missionTitle:r.snapshot.title})});return 'XP registrado';});}
function measure(id,value){let e=auth_();return lock_(()=>{let c=requireChar_(e),measures=measurementValues_([id],{[id]:value},'manual');write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:'',tipo:'measurement',alvo_id:id,data_hora:now_(),payload_json:JSON.stringify({measures})});return true;});}
function getState(){let email=auth_();return lock_(()=>{let c=char_(email),s=c?stateFor_(c):{events:[],instances:[],done:new Set()};let xp={general:0,attribute:{},skill:{}};s.events.forEach(e=>{xp.general+=e.payload.general||0;(e.payload.xp||[]).forEach(x=>{xp[x.type][x.id]=(xp[x.type][x.id]||0)+x.xp;});});return {character:c||null,attributes:SEED.Atributos.slice(1).map(r=>({id:r[0],nome:r[1],icone:r[2]})),difficulties:SEED.Dificuldades.slice(1).map(r=>({id:r[0],nome:r[1],multiplicador:r[2]})),skills:table_('Habilidades'),metrics:table_('Caracteristicas'),missions:table_('Missoes').filter(r=>r.owner===email),campaigns:table_('Campanhas').filter(r=>r.owner===email),instances:s.instances,events:s.events,done:[...s.done],xp,goals:c?table_('Metas').filter(r=>r.personagem_id===c.id):[],config:config_(),social:c?socialState_(c,email):{peers:[],timeline:[]}};});}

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
  return {peers:peers.map(publicCharacter_),timeline};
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
      snap={title:source.title,description:'Desafio recebido de '+c.nome,attribute:source.attribute,tasks:source.tasks.map(t=>({id:id_(),title:t.title,effects:t.effects,measurements:[],sets:0,reps:0})),measurements:[],references:''};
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
