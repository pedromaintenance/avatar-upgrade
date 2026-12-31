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
      "XP inicial para alcançar o nível 2 (curva exponencial)"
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
    ],
    [
      "mecanica",
      "Mecânica",
      "Ciências",
      "INT",
      "engenharia",
      "Princípios de sistemas mecânicos.",
      true
    ],
    [
      "termodinamica",
      "Termodinâmica",
      "Ciências",
      "INT",
      "engenharia",
      "Energia, calor e transformações.",
      true
    ],
    [
      "tribologia",
      "Tribologia",
      "Ciências",
      "INT",
      "engenharia",
      "Atrito, desgaste e lubrificação.",
      true
    ],
    [
      "engenharia-manutencao",
      "Engenharia de Manutenção",
      "Ciências",
      "INT",
      "engenharia",
      "Planejamento e confiabilidade de ativos.",
      true
    ],
    [
      "gestao-projetos",
      "Gestão de Projetos",
      "Vida prática",
      "SAB",
      "engenharia",
      "Concepção, execução e avaliação de projetos.",
      true
    ],
    [
      "mecanica-fluidos",
      "Mecânica dos Fluidos",
      "Ciências",
      "INT",
      "engenharia",
      "Comportamento de fluidos.",
      true
    ],
    [
      "resistencia-materiais",
      "Resistência dos Materiais",
      "Ciências",
      "INT",
      "engenharia",
      "Comportamento mecânico de materiais e estruturas.",
      true
    ],
    [
      "arqueologia-campo",
      "Arqueologia de Campo",
      "Humanidades",
      "DES",
      "arqueologia",
      "Práticas de observação e registro de campo.",
      true
    ],
    [
      "cultura-material",
      "Cultura Material",
      "Humanidades",
      "INT",
      "arqueologia",
      "Interpretação de objetos e contextos.",
      true
    ],
    [
      "documentacao-arqueologica",
      "Documentação Arqueológica",
      "Humanidades",
      "INT",
      "arqueologia",
      "Registro e organização de evidências.",
      true
    ],
    [
      "patrimonio-cultural",
      "Patrimônio Cultural",
      "Humanidades",
      "SAB",
      "arqueologia",
      "Preservação e interpretação do patrimônio.",
      true
    ],
    [
      "composicao",
      "Composição",
      "Arte",
      "CAR",
      "musica",
      "Criação de obras musicais originais.",
      true
    ],
    [
      "teoria-musical",
      "Teoria Musical",
      "Arte",
      "INT",
      "musica",
      "Ritmo, harmonia e estrutura musical.",
      true
    ],
    [
      "producao-musical",
      "Produção Musical",
      "Arte",
      "INT",
      "musica",
      "Arranjos, captação e edição.",
      true
    ],
    [
      "tecnica-vocal",
      "Técnica Vocal",
      "Arte",
      "CAR",
      "canto",
      "Desenvolvimento da expressão vocal.",
      true
    ],
    [
      "sigilizacao",
      "Sigilização",
      "Magia",
      "SAB",
      "magia-do-caos",
      "Experimentação simbólica pessoal.",
      true
    ],
    [
      "simbolismo",
      "Simbolismo",
      "Magia",
      "INT",
      "magia-do-caos",
      "Estudo e interpretação de símbolos.",
      true
    ],
    [
      "pratica-ritualistica",
      "Prática Ritualística",
      "Magia",
      "SAB",
      "magia-do-caos",
      "Práticas simbólicas e contemplativas.",
      true
    ],
    [
      "mitologia",
      "Mitologia",
      "Humanidades",
      "INT",
      "historia",
      "Estudo de narrativas míticas.",
      true
    ],
    [
      "desenvolvimento-web",
      "Desenvolvimento Web",
      "Tecnologia",
      "INT",
      "programacao",
      "Interfaces e aplicações web.",
      true
    ],
    [
      "automacao",
      "Automação",
      "Tecnologia",
      "INT",
      "programacao",
      "Melhoria de processos com sistemas automáticos.",
      true
    ],
    [
      "desenvolvimento-jogos",
      "Desenvolvimento de Jogos",
      "Tecnologia",
      "INT",
      "programacao",
      "Criação de jogos e experiências.",
      true
    ],
    [
      "pesquisa",
      "Pesquisa Científica",
      "Estudo",
      "INT",
      "",
      "Método, fontes e análise de evidências.",
      true
    ],
    [
      "planejamento",
      "Planejamento",
      "Vida prática",
      "SAB",
      "organizacao",
      "Priorização e estruturação de atividades.",
      true
    ],
    [
      "autocuidado",
      "Autocuidado",
      "Vida prática",
      "SAB",
      "",
      "Cuidado pessoal e reconhecimento de limites.",
      true
    ],
    [
      "parentalidade",
      "Parentalidade",
      "Vida prática",
      "SAB",
      "",
      "Presença, cuidado e aprendizado em família.",
      true
    ],
    [
      "relacionamento",
      "Relacionamento",
      "Comunicação",
      "CAR",
      "",
      "Escuta, afeto e cooperação.",
      true
    ],
    [
      "manutencao-domestica",
      "Manutenção Doméstica",
      "Vida prática",
      "DES",
      "",
      "Cuidado e organização do ambiente doméstico.",
      true
    ],
    [
      "fotografia",
      "Fotografia",
      "Arte",
      "DES",
      "",
      "Composição e registro visual.",
      true
    ],
    [
      "jardinagem",
      "Jardinagem",
      "Vida prática",
      "DES",
      "",
      "Cultivo e cuidado de plantas.",
      true
    ],
    [
      "nutricao",
      "Nutrição",
      "Ciências",
      "INT",
      "autocuidado",
      "Alimentação, composição e leitura de rótulos.",
      true
    ],
    [
      "educacao-fisica",
      "Educação Física",
      "Ciências",
      "INT",
      "autocuidado",
      "Capacidades físicas, biomecânica e conhecimento sobre atividade física.",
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
    ],
    [
      "distance",
      "Distância percorrida",
      "km",
      "number",
      "privado",
      true
    ],
    [
      "walking-distance",
      "Distância caminhada",
      "km",
      "number",
      "privado",
      true
    ],
    [
      "load",
      "Carga utilizada",
      "kg",
      "number",
      "privado",
      true
    ],
    [
      "study-time",
      "Tempo de estudo",
      "min",
      "number",
      "privado",
      true
    ],
    [
      "pages",
      "Páginas lidas",
      "páginas",
      "number",
      "privado",
      true
    ],
    [
      "exercises",
      "Exercícios resolvidos",
      "unidades",
      "number",
      "privado",
      true
    ],
    [
      "assessment",
      "Aproveitamento em avaliações",
      "%",
      "number",
      "privado",
      true
    ],
    [
      "music-time",
      "Tempo de prática musical",
      "min",
      "number",
      "privado",
      true
    ],
    [
      "works",
      "Obras concluídas",
      "unidades",
      "number",
      "privado",
      true
    ],
    [
      "meditation-time",
      "Tempo de meditação",
      "min",
      "number",
      "privado",
      true
    ],
    [
      "projects",
      "Projetos concluídos",
      "unidades",
      "number",
      "privado",
      true
    ],
    [
      "energy",
      "Disposição percebida",
      "escala 1–5",
      "number",
      "privado",
      true
    ],
    [
      "mood",
      "Humor percebido",
      "escala 1–5",
      "number",
      "privado",
      true
    ],
    [
      "stress",
      "Estresse percebido",
      "escala 1–5",
      "number",
      "privado",
      true
    ],
    [
      "practice-time",
      "Tempo de prática técnica",
      "min",
      "number",
      "privado",
      true
    ],
    [
      "reps-realizadas",
      "Repetições realizadas",
      "reps",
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
function doGet(){return HtmlService.createTemplateFromFile('Index').evaluate().setTitle('AvatarUpgrade').addMetaTag('viewport','width=device-width, initial-scale=1');}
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
function config_(){return {...Object.fromEntries(table_('Config').map(r=>[r.chave,r.valor])),xp_nivel_fator:1.35};}
function levelForXp_(value,base=100,factor=1.35){
 const raw=Number(value),b=Number(base),f=Number(factor);
 const xp=Number.isFinite(raw)?Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,raw)):0;
 base=Number.isFinite(b)&&b>0?Math.min(Number.MAX_SAFE_INTEGER,Math.max(1,Math.round(b))):100;
 factor=Number.isFinite(f)&&f>1&&f<=3?f:1.35;
 let level=1,start=0,cost=base;
 while(xp>=start+cost){
  start+=cost;level++;cost=Math.ceil(base*Math.pow(factor,level-1));
 }
 const earned=xp-start;
 return {level,start,cost,next:start+cost,remaining:cost-earned,progress:earned/cost*100};
}
function xpLevels_(xp,config){const calc=x=>levelForXp_(x,config.xp_nivel,config.xp_nivel_fator),map=values=>Object.fromEntries(Object.entries(values).map(([id,x])=>[id,calc(x)]));return {general:calc(xp.general),attribute:map(xp.attribute),skill:map(xp.skill)};}
function listMeasurements_(list){let ids=Array.from(new Set(list||[]));let catalog=table_('Caracteristicas');if(ids.some(id=>!catalog.some(r=>r.id===id&&r.ativo===true)))throw new Error('Característica inválida.');return ids;}
function repetitionMode(t){
 const metrics=t.measurements||[];
 if(t.sets>0)return 'sets';
 if(metrics.includes('reps-realizadas'))return 'reps-realizadas';
 if(metrics.includes('reps'))return 'reps';
 if(t.trackReps===true)return 'free';
 if(t.trackReps===false||t.domain!=='physical')return '';
 // Compatibility with existing physical missions installed before tracking was introduced.
 return /^(agachamento|flexão|abdominal|polichinelo|pulos? vertica|elevação de panturrilha|afundo|ponte de glúteos|sentar e levantar|bird dog|dead bug|leg press|puxada alta|supino|extensão de joelho|abdução de quadril|subida em degrau|remada|cadeira extensora|cadeira flexora|desenvolvimento de ombros|dobradiça de quadril|retração escapular|rosca direta|tríceps na polia)/i.test(t.title||'')?'free':'';
}
function cleanTasks_(tasks,attribute){if(!Array.isArray(tasks)||!tasks.length||tasks.length>100)throw new Error('Adicione de 1 a 100 tarefas.');const skill=table_('Habilidades');return tasks.map(t=>{let effects=t.effects?.length?t.effects:[{type:'attribute',id:attribute,difficulty:'M'}];let seen=new Set();effects=effects.map(e=>{if(!(e.difficulty in DIFF)||!(e.type==='attribute'?ATTR.includes(e.id):e.type==='skill'&&skill.some(s=>s.id===e.id&&s.ativo===true)))throw new Error('Efeito inválido.');let k=e.type+e.id;if(seen.has(k))throw new Error('Efeito duplicado.');seen.add(k);return {type:e.type,id:e.id,difficulty:e.difficulty};});if(!effects.some(e=>e.type==='attribute'))throw new Error('Cada tarefa precisa de pelo menos um atributo.');return {id:id_(),title:str_(t.title),instruction:String(t.instruction||'').slice(0,3000),domain:cleanDomain_(t.domain),materials:cleanMaterials_(t.materials),shareTitle:t.shareTitle===true,...(typeof t.trackReps==='boolean'?{trackReps:t.trackReps}:{}),effects,measurements:listMeasurements_(t.measurements),sets:t.sets?Math.floor(num_(t.sets,1,100)):0,reps:t.reps?Math.floor(num_(t.reps,1,10000)):0};});}
/* FORGE_CATALOG_START */
const FORGE_CATALOG={"adventurer":{"name":"Adventurer","description":"Retrato de aventura","creator":"Lisa Wischofsky","source":"https://www.figma.com/community/file/1184595184137881796","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","options":{"earrings":{"values":["variant06","variant01","variant02","variant03","variant04","variant05"],"optional":true},"eyebrows":{"values":["variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01","variant15","variant14","variant13","variant12","variant11"],"optional":false},"eyes":{"values":["variant26","variant25","variant24","variant23","variant22","variant21","variant20","variant19","variant18","variant17","variant16","variant15","variant14","variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"features":{"values":["mustache","blush","birthmark","freckles"],"optional":true},"glasses":{"values":["variant01","variant02","variant03","variant04","variant05"],"optional":true},"hair":{"values":["short16","short15","short14","short13","short12","short11","short10","short09","short08","short07","short06","short05","short04","short03","long20","short02","short01","long19","long18","long17","long16","long15","long14","long13","long12","long11","long10","long09","long08","long07","long06","long05","long04","long03","long02","long01","short19","long26","long25","short18","long24","long23","long22","short17","long21"],"optional":true},"hairColor":{"colors":["ac6511","cb6820","ab2a18","e5d7a3","b9a05f","796a45","6a4e35","562306","0e0e0e","afafaf","3eac2c","85c2c6","dba3be","592454"]},"mouth":{"values":["variant30","variant29","variant28","variant27","variant26","variant25","variant24","variant23","variant22","variant21","variant20","variant19","variant18","variant17","variant16","variant15","variant14","variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"skinColor":{"colors":["f2d3b1","ecad80","9e5622","763900"]},"backgroundColor":{"colors":["18121d","38242c","6e343d","253754","29453e","ede1d1"]}}},"lorelei":{"name":"Lorelei","description":"Traço ilustrado","creator":"Lisa Wischofsky","source":"https://www.figma.com/community/file/1198749693280469639","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","options":{"beard":{"values":["variant01","variant02"],"optional":true},"earrings":{"values":["variant01","variant02","variant03"],"optional":true},"earringsColor":{"colors":["000000"]},"eyebrows":{"values":["variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"eyebrowsColor":{"colors":["000000"]},"eyes":{"values":["variant24","variant23","variant22","variant21","variant20","variant19","variant18","variant17","variant16","variant15","variant14","variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"eyesColor":{"colors":["000000"]},"freckles":{"values":["variant01"],"optional":true},"frecklesColor":{"colors":["000000"]},"glasses":{"values":["variant01","variant02","variant03","variant04","variant05"],"optional":true},"glassesColor":{"colors":["000000"]},"hair":{"values":["variant48","variant47","variant46","variant45","variant44","variant43","variant42","variant41","variant40","variant39","variant38","variant37","variant36","variant35","variant34","variant33","variant32","variant31","variant30","variant29","variant28","variant27","variant26","variant25","variant24","variant23","variant22","variant21","variant20","variant19","variant18","variant17","variant16","variant15","variant14","variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"hairAccessories":{"values":["flowers"],"optional":true},"hairAccessoriesColor":{"colors":["000000"]},"hairColor":{"colors":["000000"]},"head":{"values":["variant04","variant03","variant02","variant01"],"optional":false},"mouth":{"values":["happy01","happy02","happy03","happy04","happy05","happy06","happy07","happy08","happy18","happy09","happy10","happy11","happy12","happy13","happy14","happy17","happy15","happy16","sad01","sad02","sad03","sad04","sad05","sad06","sad07","sad08","sad09"],"optional":false},"mouthColor":{"colors":["000000"]},"nose":{"values":["variant01","variant02","variant03","variant04","variant05","variant06"],"optional":false},"noseColor":{"colors":["000000"]},"skinColor":{"colors":["ffffff"]},"backgroundColor":{"colors":["18121d","38242c","6e343d","253754","29453e","ede1d1"]}}},"avataaars":{"name":"Avataaars","description":"Cartoon contemporâneo","creator":"Pablo Stanley","source":"https://avataaars.com/","license":"Free for personal and commercial use","licenseUrl":"https://avataaars.com/","options":{"accessories":{"values":["kurt","prescription01","prescription02","round","sunglasses","wayfarers","eyepatch"],"optional":true},"accessoriesColor":{"colors":["262e33","65c9ff","5199e4","25557c","e6e6e6","929598","3c4f5c","b1e2ff","a7ffc4","ffdeb5","ffafb9","ffffb1","ff488e","ff5c5c","ffffff"]},"backgroundColor":{"colors":["65c9ff"]},"clothesColor":{"colors":["262e33","65c9ff","5199e4","25557c","e6e6e6","929598","3c4f5c","b1e2ff","a7ffc4","ffafb9","ffffb1","ff488e","ff5c5c","ffffff"]},"clothing":{"values":["blazerAndShirt","blazerAndSweater","collarAndSweater","graphicShirt","hoodie","overall","shirtCrewNeck","shirtScoopNeck","shirtVNeck"],"optional":false},"clothingGraphic":{"values":["bat","bear","cumbia","deer","diamond","hola","pizza","resist","skull","skullOutline"],"optional":false},"eyebrows":{"values":["angryNatural","defaultNatural","flatNatural","frownNatural","raisedExcitedNatural","sadConcernedNatural","unibrowNatural","upDownNatural","angry","default","raisedExcited","sadConcerned","upDown"],"optional":false},"eyes":{"values":["closed","cry","default","eyeRoll","happy","hearts","side","squint","surprised","winkWacky","wink","xDizzy"],"optional":false},"facialHair":{"values":["beardLight","beardMajestic","beardMedium","moustacheFancy","moustacheMagnum"],"optional":true},"facialHairColor":{"colors":["a55728","2c1b18","b58143","d6b370","724133","4a312c","f59797","ecdcbf","c93305","e8e1e1"]},"hairColor":{"colors":["a55728","2c1b18","b58143","d6b370","724133","4a312c","f59797","ecdcbf","c93305","e8e1e1"]},"hatColor":{"colors":["262e33","65c9ff","5199e4","25557c","e6e6e6","929598","3c4f5c","b1e2ff","a7ffc4","ffdeb5","ffafb9","ffffb1","ff488e","ff5c5c","ffffff"]},"mouth":{"values":["concerned","default","disbelief","eating","grimace","sad","screamOpen","serious","smile","tongue","twinkle","vomit"],"optional":false},"skinColor":{"colors":["614335","d08b5b","ae5d29","edb98a","ffdbb4","fd9841","f8d25c"]},"style":{"values":["circle","default"],"optional":false},"top":{"values":["hat","hijab","turban","winterHat1","winterHat02","winterHat03","winterHat04","bob","bun","curly","curvy","dreads","frida","fro","froBand","longButNotTooLong","miaWallace","shavedSides","straight02","straight01","straightAndStrand","dreads01","dreads02","frizzle","shaggy","shaggyMullet","shortCurly","shortFlat","shortRound","shortWaved","sides","theCaesar","theCaesarAndSidePart","bigHair"],"optional":true}}},"open-peeps":{"name":"Open Peeps","description":"Ilustração expressiva","creator":"Pablo Stanley","source":"https://www.openpeeps.com/","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","options":{"accessories":{"values":["eyepatch","glasses","glasses2","glasses3","glasses4","glasses5","sunglasses","sunglasses2"],"optional":true},"clothingColor":{"colors":["e78276","ffcf77","fdea6b","78e185","9ddadb","8fa7df","e279c7"]},"face":{"values":["angryWithFang","awe","blank","calm","cheeky","concerned","concernedFear","contempt","cute","cyclops","driven","eatingHappy","explaining","eyesClosed","fear","hectic","lovingGrin1","lovingGrin2","monster","old","rage","serious","smile","smileBig","smileLOL","smileTeethGap","solemn","suspicious","tired","veryAngry"],"optional":false},"facialHair":{"values":["chin","full","full2","full3","full4","goatee1","goatee2","moustache1","moustache2","moustache3","moustache4","moustache5","moustache6","moustache7","moustache8","moustache9"],"optional":true},"head":{"values":["afro","bangs","bangs2","bantuKnots","bear","bun","bun2","buns","cornrows","cornrows2","dreads1","dreads2","flatTop","flatTopLong","grayBun","grayMedium","grayShort","hatBeanie","hatHip","hijab","long","longAfro","longBangs","longCurly","medium1","medium2","medium3","mediumBangs","mediumBangs2","mediumBangs3","mediumStraight","mohawk","mohawk2","noHair1","noHair2","noHair3","pomp","shaved1","shaved2","shaved3","short1","short2","short3","short4","short5","turban","twists","twists2"],"optional":false},"headContrastColor":{"colors":["2c1b18","e8e1e1","ecdcbf","d6b370","f59797","b58143","a55728","724133","4a312c","c93305"]},"mask":{"values":["medicalMask","respirator"],"optional":true},"skinColor":{"colors":["ffdbb4","edb98a","d08b5b","ae5d29","694d3d"]},"backgroundColor":{"colors":["18121d","38242c","6e343d","253754","29453e","ede1d1"]}}},"pixel-art":{"name":"Pixel Art","description":"Retrato retrô","creator":"DiceBear","source":"https://www.figma.com/community/file/1198754108850888330","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","options":{"accessories":{"values":["variant04","variant03","variant02","variant01"],"optional":true},"accessoriesColor":{"colors":["daa520","ffd700","fafad2","d3d3d3","a9a9a9"]},"beard":{"values":["variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":true},"clothing":{"values":["variant23","variant22","variant21","variant20","variant19","variant18","variant17","variant16","variant15","variant14","variant13","variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"clothingColor":{"colors":["5bc0de","428bca","03396c","88d8b0","44c585","00b159","ff6f69","d11141","ae0001","ffeead","ffd969","ffc425"]},"eyes":{"values":["variant12","variant11","variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":false},"eyesColor":{"colors":["76778b","697b94","647b90","5b7c8b","588387","876658"]},"glasses":{"values":["light07","light06","light05","light04","light03","light02","light01","dark07","dark06","dark05","dark04","dark03","dark02","dark01"],"optional":true},"glassesColor":{"colors":["4b4b4b","323232","191919","43677d","5f705c","a04b5d"]},"hair":{"values":["short24","short23","short22","short21","short20","short19","short18","short17","short16","short15","short14","short13","short12","short11","short10","short09","short08","short07","short06","short05","short04","short03","short02","short01","long21","long20","long19","long18","long17","long16","long15","long14","long13","long12","long11","long10","long09","long08","long07","long06","long05","long04","long03","long02","long01"],"optional":false},"hairColor":{"colors":["cab188","603a14","83623b","a78961","611c17","603015","612616","28150a","009bbd","bd1700","91cb15"]},"hat":{"values":["variant10","variant09","variant08","variant07","variant06","variant05","variant04","variant03","variant02","variant01"],"optional":true},"hatColor":{"colors":["2e1e05","2663a3","989789","3d8a6b","cc6192","614f8a","a62116"]},"mouth":{"values":["sad10","sad09","sad08","sad07","sad06","sad05","sad04","sad03","sad02","sad01","happy13","happy12","happy11","happy10","happy09","happy08","happy07","happy06","happy05","happy04","happy03","happy02","happy01"],"optional":false},"mouthColor":{"colors":["d29985","c98276","e35d6a","de0f0d"]},"skinColor":{"colors":["ffdbac","f5cfa0","eac393","e0b687","cb9e6e","b68655","a26d3d","8d5524"]},"backgroundColor":{"colors":["18121d","38242c","6e343d","253754","29453e","ede1d1"]}}},"bottts":{"name":"Bottts","description":"Autômato e robô","creator":"Pablo Stanley","source":"https://bottts.com/","license":"Free for personal and commercial use","licenseUrl":"https://bottts.com/","options":{"baseColor":{"colors":["ffb300","1e88e5","546e7a","6d4c41","00acc1","f4511e","5e35b1","43a047","757575","3949ab","039be5","7cb342","c0ca33","fb8c00","d81b60","8e24aa","e53935","00897b","fdd835"]},"eyes":{"values":["bulging","dizzy","eva","frame1","frame2","glow","happy","hearts","robocop","round","roundFrame01","roundFrame02","sensor","shade01"],"optional":false},"face":{"values":["round01","round02","square01","square02","square03","square04"],"optional":false},"mouth":{"values":["bite","diagram","grill01","grill02","grill03","smile01","smile02","square01","square02"],"optional":true},"sides":{"values":["antenna01","antenna02","cables01","cables02","round","square","squareAssymetric"],"optional":true},"texture":{"values":["camo01","camo02","circuits","dirty01","dirty02","dots","grunge01","grunge02"],"optional":true},"top":{"values":["antenna","antennaCrooked","bulb01","glowingBulb01","glowingBulb02","horns","lights","pyramid","radar"],"optional":true},"backgroundColor":{"colors":["18121d","38242c","6e343d","253754","29453e","ede1d1"]}}}};
/* FORGE_CATALOG_END */
const AVATAR_LIMITS=[4,4,9,13,13,8,5,6,3,14,12,10,9,14,9];
const AVATAR_DEFAULT_CODE='lp1:102110000000000';
function normalizeAvatar_(value){
 let v=String(value||'');
 if(v.startsWith('af2:'))return normalizeForge_(v);
 if(!v.startsWith('lp1:'))return AVATAR_DEFAULT_CODE;
 if(!/^lp1:[0-9a-z]{15}$/.test(v)||v.slice(4).split('').some((x,i)=>parseInt(x,36)>=AVATAR_LIMITS[i]))throw new Error('Configuração de avatar inválida.');
 return v;
}
function normalizeForge_(value){
 const fail=()=>{throw new Error('Configuração do estúdio de avatar inválida.');};
 if(value.length>12000)fail();
 let a;try{a=JSON.parse(value.slice(4));}catch(_){fail()}
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const allowed=['lowpoly',...Object.keys(FORGE_CATALOG)];
 if(!object(a)||Object.keys(a).some(k=>!['active','looks'].includes(k))||!allowed.includes(a.active)||!object(a.looks)||Object.keys(a.looks).some(k=>!allowed.includes(k)))fail();
 const looks={};
 for(const id of allowed){if(!Object.prototype.hasOwnProperty.call(a.looks,id))continue;const look=a.looks[id];
  if(id==='lowpoly'){if(typeof look!=='string'||!look.startsWith('lp1:'))fail();looks.lowpoly=normalizeAvatar_(look);continue;}
  if(!object(look)||Object.keys(look).some(k=>!['seed','parts'].includes(k))||typeof look.seed!=='string'||!/^[A-Za-z0-9-]{1,64}$/.test(look.seed)||!object(look.parts))fail();
  const opts=FORGE_CATALOG[id].options,parts={};
  for(const [key,v] of Object.entries(look.parts)){if(!Object.prototype.hasOwnProperty.call(opts,key)||typeof v!=='string')fail();const spec=opts[key];if(spec.values?!(spec.values.includes(v)||spec.optional&&v==='none'):!(/^[a-fA-F0-9]{6}$/.test(v)))fail();parts[key]=v;}
  looks[id]={seed:look.seed,parts};
 }
 if(!looks.lowpoly||!looks[a.active])fail();
 return 'af2:'+JSON.stringify({active:a.active,looks});
}
function save(kind,input){const email=auth_();return lock_(()=>{let old,record;const now=now_();if(kind==='character'){old=char_(email);record={id:old?.id||id_(),email,nome:str_(input.nome),classe:String(input.classe||'').slice(0,100),avatar:normalizeAvatar_(input.avatar??old?.avatar),criado_em:old?.criado_em||now,ativo:true};write_('Personagens',record,old);}
else if(kind==='skill'){old=input.id?by_('Habilidades',input.id):null;if(input.id&&!old)throw new Error('Habilidade não localizada.');let parent=input.pai_id||'';if(parent&&(!by_('Habilidades',parent)||parent===input.id))throw new Error('Habilidade pai inválida.');for(let p=parent,visited=new Set();p;){if(p===input.id||visited.has(p))throw new Error('Ciclo na árvore.');visited.add(p);p=by_('Habilidades',p)?.pai_id||'';}record={id:old?.id||id_(),nome:str_(input.nome),categoria:str_(input.categoria||'Geral'),atributo_sugerido:attr_(input.atributo_sugerido),pai_id:parent,descricao:String(input.descricao||'').slice(0,1000),ativo:input.ativo!==false};write_('Habilidades',record,old);}
else if(kind==='metric'){old=input.id?by_('Caracteristicas',input.id):null;if(input.id&&!old)throw new Error('Característica não localizada.');if(!['number','pressure','date','text'].includes(input.tipo))throw new Error('Tipo inválido.');if(old&&old.tipo!==input.tipo)throw new Error('Crie outra característica para mudar o tipo.');record={id:old?.id||id_(),nome:str_(input.nome),unidade:String(input.unidade||'').slice(0,30),tipo:input.tipo,privacidade:'privado',ativo:input.ativo!==false};write_('Caracteristicas',record,old);}
else if(kind==='mission'){old=input.id?owned_('Missoes',input.id,email):null;const a=attr_(input.atributo);record={id:old?.id||id_(),owner:email,titulo:str_(input.titulo),descricao:String(input.descricao||'').slice(0,3000),atributo:a,tarefas_json:JSON.stringify(cleanTasks_(input.tasks,a)),medicoes_json:JSON.stringify(listMeasurements_(input.measurements)),referencias:String(input.referencias||'').slice(0,3000),ativo:input.ativo!==false,atualizado_em:now};const pref=input.schedule!==undefined?routinePref_(input.schedule):null;write_('Missoes',record,old);if(pref)routineSavePref_(email,'mission',record.id,pref);}
else if(kind==='campaign'){old=input.id?owned_('Campanhas',input.id,email):null;let missions=input.missions||[];if(!missions.length||missions.length>30||new Set(missions).size!==missions.length)throw new Error('Selecione missões distintas.');missions.forEach(id=>{if(!owned_('Missoes',id,email).ativo)throw new Error('Missão arquivada.');});if(!['open','closed'].includes(input.tipo))throw new Error('Tipo inválido.');record={id:old?.id||id_(),owner:email,titulo:str_(input.titulo),descricao:String(input.descricao||'').slice(0,3000),atributo:attr_(input.atributo),tipo:input.tipo,intervalo_dias:input.tipo==='open'?Math.floor(num_(input.intervalo_dias,1,365)):0,missoes_json:JSON.stringify(missions),medicoes_json:JSON.stringify(listMeasurements_(input.measurements)),ativo:input.ativo!==false,atualizado_em:now};const pref=input.schedules!==undefined?routineCampaignPrefs_(input.schedules,missions):null;write_('Campanhas',record,old);if(pref)routineSavePref_(email,'campaign',record.id,pref);}
else if(kind==='goal'){let c=requireChar_(email);let m=by_('Caracteristicas',input.caracteristica_id);if(!m||m.tipo!=='number'||!m.ativo)throw new Error('Meta numérica inválida.');old=table_('Metas').find(r=>r.personagem_id===c.id&&r.caracteristica_id===m.id);record={id:old?.id||id_(),personagem_id:c.id,caracteristica_id:m.id,valor_alvo:num_(input.valor_alvo,0,1e9),unidade:m.unidade,atualizado_em:now};write_('Metas',record,old);}else throw new Error('Tipo inválido.');const actor=kind==='character'?record:char_(email);if(actor){const changed=!old||Object.keys(record).some(k=>!['atualizado_em','criado_em'].includes(k)&&String(old[k]??'')!==String(record[k]??''));if(changed)activityLog_(actor,kind,!!old,record.id);}return record.id;});}
function missionSnapshot_(m){return {title:m.titulo,description:m.descricao,attribute:m.atributo,tasks:json_(m.tarefas_json),measurements:json_(m.medicoes_json),references:m.referencias,shareTitle:json_(m.tarefas_json).every(t=>t.shareTitle===true)};}
function instance_(id,c,m,camp,order,cycle,due,snap){if(by_('Instancias',id))return;write_('Instancias',{id,personagem_id:c.id,campanha_id:camp?.id||'',missao_id:m,ordem:order,ciclo:cycle,disponivel_em:due,snapshot_json:JSON.stringify(snap),criado_em:now_()});}
function start(kind,id){let email=auth_();return lock_(()=>{let c=requireChar_(email),group=id_();if(kind==='mission'){let m=owned_('Missoes',id,email);if(!m.ativo)throw new Error('Arquivada');let st=stateFor_(c),now=new Date(),today=routineLocal_(now.toISOString()).slice(0,10),plans=new Map(planRows_(c).filter(p=>p.status==='active').map(p=>[p.instancia_id,p]));let candidates=st.instances.filter(r=>r.missao_id===m.id&&!r.campanha_id&&!r.snapshot.campaign&&!st.done.has(r.id)&&new Date(r.disponivel_em)<=now).map(r=>({r,p:plans.get(r.id)})).filter(({p})=>!p||(routineLocal_(p.inicio).slice(0,10)<=today&&routineLocal_(new Date(Date.parse(p.fim)-1).toISOString()).slice(0,10)>=today));candidates.sort((a,b)=>Number(!!b.p)-Number(!!a.p)||(a.p&&b.p?String(a.p.inicio).localeCompare(String(b.p.inicio)):String(b.r.criado_em).localeCompare(String(a.r.criado_em))));if(candidates.length)return candidates[0].r.id;instance_(group,c,m.id,null,0,1,now_(),missionSnapshot_(m));}else if(kind==='campaign'){let camp=owned_('Campanhas',id,email);if(!camp.ativo)throw new Error('Arquivada');let missions=json_(camp.missoes_json).map(x=>owned_('Missoes',x,email));if(missions.some(m=>!m.ativo))throw new Error('Missão arquivada na campanha.');let batch=missions.map(m=>({id:m.id,snapshot:missionSnapshot_(m)}));let cfg={id:camp.id,title:camp.titulo,type:camp.tipo,interval:camp.intervalo_dias,measurements:json_(camp.medicoes_json),group,batch};if(batch.some(m=>JSON.stringify({...m.snapshot,campaign:cfg}).length>45000))throw new Error('Campanha longa demais. Divida em campanhas menores.');batch.forEach((m,i)=>instance_(group+':1:'+i,c,m.id,camp,i,1,now_(),{...m.snapshot,campaign:cfg}));}else throw new Error('Tipo inválido');return group;});}
function eventRows_(c){return table_('Eventos').filter(e=>e.personagem_id===c.id).map(e=>({...e,payload:json_(e.payload_json)}));}
// Durable cancellation without deleting snapshots, task records or XP.
function cancellationMap_(events){
 const rows=new Map(),groups=new Set();
 for(const e of events){if(e.tipo!=='cancel')continue;if(e.payload.campaignGroup)groups.add(e.payload.campaignGroup);
  for(const id of (e.payload.instanceIds||[e.instancia_id]))rows.set(id,e.data_hora);
 }
 return {rows,groups};
}
function stateFor_(c){let events=eventRows_(c);const cancelled=cancellationMap_(events);let instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));let done=new Set(events.filter(e=>e.payload.missionDone).map(e=>e.instancia_id));
for(let r of instances){let a=r.snapshot.campaign;if(!a||a.type!=='open'||a.calendarManaged||r.ordem!==0||cancelled.groups.has(a.group)||!by_('Campanhas',a.id)?.ativo)continue;let last=instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo);if(last.length!==a.batch.length||!last.every(x=>done.has(x.id)))continue;let end=events.filter(e=>last.some(x=>x.id===e.instancia_id)&&e.payload.missionDone).map(e=>e.data_hora).sort().pop();let due=new Date(new Date(end).getTime()+a.interval*86400000).toISOString();a.batch.forEach((m,i)=>instance_(a.group+':'+(r.ciclo+1)+':'+i,c,m.id,a,i,r.ciclo+1,due,{...m.snapshot,campaign:a}));}
instances=table_('Instancias').filter(r=>r.personagem_id===c.id).map(r=>({...r,snapshot:JSON.parse(r.snapshot_json)}));const cancelledInstances=instances.filter(r=>!done.has(r.id)&&cancelled.rows.has(r.id)).map(r=>({...r,cancelled_em:cancelled.rows.get(r.id)}));
return {events,instances:instances.filter(r=>done.has(r.id)||!cancelled.rows.has(r.id)),done,cancelledInstances,cancelled:cancelled.rows};}
function cancelMission(instanceId,scope='mission'){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),st=stateFor_(c),r=st.instances.find(x=>x.id===instanceId)||st.cancelledInstances.find(x=>x.id===instanceId);
  if(!r)throw Error('Missão indisponível.');
  if(st.done.has(r.id))throw Error('Missão já concluída; o histórico não pode ser cancelado.');
  const group=r.snapshot.campaign?.group||'';
  if(group&&scope!=='campaign')throw Error('Esta missão pertence a uma campanha. Confirme o cancelamento da execução da campanha.');
  if(!group&&scope!=='mission')throw Error('Escopo de cancelamento inválido.');
  const targets=group?st.instances.filter(x=>x.snapshot.campaign?.group===group&&!st.done.has(x.id)):[r].filter(x=>!st.cancelled.has(x.id));
  if(targets.length){write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'cancel',alvo_id:'',data_hora:now_(),payload_json:JSON.stringify({instanceIds:targets.map(x=>x.id),campaignGroup:group})});SpreadsheetApp.flush();}
  const ids=new Set([...targets.map(x=>x.id),...st.cancelledInstances.filter(x=>group?x.snapshot.campaign?.group===group:x.id===r.id).map(x=>x.id)]);
  let sync='off';try{sync=cancelledPlans_(c,ids);}catch(e){sync='error';console.warn('AvatarUpgrade: cancelamento registrado; agenda pendente.');}
  return {status:'cancelled',count:targets.length,sync};
 });
}
function measurementValues_(ids,values,scope){if(!ids.length)return [];let catalog=table_('Caracteristicas');return ids.map(id=>{let m=catalog.find(x=>x.id===id);if(!m)throw new Error('Medição não localizada.');let v=values?.[id];if(m.tipo==='pressure'){const setting=v?.setting,device=v?.device,arm=v?.arm;if(!['home','professional'].includes(setting))throw new Error('Selecione o tipo de aferição da pressão arterial.');if(!['wrist_electronic','arm_electronic','arm_manual'].includes(device))throw new Error('Selecione o aparelho de aferição da pressão arterial.');if(!['left','right'].includes(arm))throw new Error('Selecione o braço utilizado na aferição.');v={systolic:num_(v?.systolic,1,500),diastolic:num_(v?.diastolic,1,500),setting,device,arm};}else if(m.tipo==='number')v=num_(v,0,1e9);else if(m.tipo==='date'){v=str_(v,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||isNaN(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)throw new Error('Data inválida.');}else v=str_(v,500);return {id,value:v,unit:m.unidade,scope,at:now_()};});}
function completionContext_(instanceId,email){
 const c=requireChar_(email),s=stateFor_(c),r=s.instances.find(x=>x.id===instanceId);
 if(!r)throw new Error('Instância inválida.');
 const a=r.snapshot.campaign;
 if(new Date(r.disponivel_em)>new Date())throw new Error('Missão agendada.');
 if(a?.type==='closed'&&s.instances.some(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.ordem<r.ordem&&!s.done.has(x.id)))throw new Error('Conclua a missão anterior.');
 const done=new Set(s.events.filter(e=>e.instancia_id===r.id&&e.tipo==='task').map(e=>e.alvo_id));
 const pending=r.snapshot.tasks.filter(t=>!done.has(t.id));
 return {c,s,r,a,done,pending};
}
function repetitionInteger_(v){const n=num_(v,0,10000);if(!Number.isInteger(n))throw Error('Informe repetições inteiras.');return n;}
function recordedSeries_(events,rid,tid){return events.filter(e=>e.tipo==='series'&&e.instancia_id===rid&&e.alvo_id===tid);}
function recordSeries(instanceId,taskId,input){
 const email=auth_();return lock_(()=>{
  const ctx=completionContext_(instanceId,email),{c,s,r,done}=ctx,t=r.snapshot.tasks.find(x=>x.id===taskId);
  if(!t||!repetitionMode(t))throw Error('Esta tarefa não registra séries.');
  const requestId=String(input?.requestId||'');
  if(!/^[a-zA-Z0-9-]{12,100}$/.test(requestId))throw Error('Identificador de série inválido.');
  const previous=recordedSeries_(s.events,r.id,t.id);
  if(previous.some(e=>e.payload.requestId===requestId))return {count:previous.length,alreadySaved:true};
  if(done.has(t.id))throw Error('Tarefa já concluída.');
  if(t.domain==='physical'&&input.confirmPhysical!==true)throw Error('Confirme que a atividade foi realizada em condições adequadas.');
  const reps=repetitionInteger_(input.reps),load=input.load===''||input.load==null?null:num_(input.load,0,100000),effort=input.effort||'';
  if(!['','comfortable','challenging'].includes(effort))throw Error('Esforço inválido.');
  if(previous.length>=1000)throw Error('Limite de registros nesta execução atingido.');
  write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'series',alvo_id:t.id,data_hora:now_(),payload_json:JSON.stringify({requestId,reps,load,repEffort:effort,taskTitle:t.title,missionTitle:r.snapshot.title})});
  return {count:previous.length+1,alreadySaved:false};
 });
}
function completionEvent_(ctx,t,input,missionDone,conf){
 const {c,s,r,a}=ctx;
 if(t.domain==='physical'&&input.confirmPhysical!==true)throw new Error('Confirme que a atividade é adequada à sua condição ou pause a missão.');
 const campaignDone=missionDone&&a&&!a.partial&&s.instances.filter(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===r.ciclo&&x.id!==r.id).every(x=>s.done.has(x.id));
 const xp=t.effects.map(e=>({...e,xp:num_(conf.xp_especifico,0,100000)*DIFF[e.difficulty]}));
 const recorded=recordedSeries_(s.events,r.id,t.id),mode=repetitionMode(t);
 const total=recorded.reduce((n,e)=>n+e.payload.reps,0);
 const taskMeasurements={...(input.taskMeasurements||{})};
 if(recorded.length)for(const id of t.measurements||[])if(['reps','reps-realizadas'].includes(id))taskMeasurements[id]=total;
 const measures=measurementValues_(t.measurements,taskMeasurements,'task');
 if(missionDone)measures.push(...measurementValues_(r.snapshot.measurements,input.missionMeasurements,'mission'));
 if(campaignDone)measures.push(...measurementValues_(a.measurements,input.campaignMeasurements,'campaign'));
 let sets=[];
 if(t.sets&&!recorded.length){
  if(!Array.isArray(input.sets)||input.sets.length!==t.sets)throw new Error('Registre todas as séries.');
  sets=input.sets.map(x=>({reps:repetitionInteger_(x.reps),load:x.load===''||x.load==null?null:num_(x.load,0,100000)}));
 }
 const repEffort=input.repEffort||'';
 if(!['','comfortable','challenging'].includes(repEffort))throw Error('Esforço inválido.');
 let actualReps=null,actualLoad=null;
 if(mode==='free'&&recorded.length)actualReps=total;
 else if(mode==='free'&&input.actualReps!==''&&input.actualReps!=null){actualReps=repetitionInteger_(input.actualReps);if(input.actualLoad!==''&&input.actualLoad!=null)actualLoad=num_(input.actualLoad,0,100000);}
 if((mode==='reps'||mode==='reps-realizadas')&&!recorded.length){const m=measures.find(x=>x.scope==='task'&&x.id===mode);if(m)repetitionInteger_(m.value);}
 return {id:id_(),personagem_id:c.id,instancia_id:r.id,tipo:'task',alvo_id:t.id,data_hora:now_(),payload_json:JSON.stringify({...(mode?{repEffort,actualReps,actualLoad,seriesCount:recorded.length}:{}),missionDone,campaignDone:!!campaignDone,general:missionDone?num_(conf.xp_geral,0,100000):0,xp,measures,sets,taskTitle:t.title,missionTitle:r.snapshot.title,mentor:missionDone?mentorFor_(r.snapshot,true):null})};
}
function complete(instanceId,taskId,input){
 const email=auth_();return lock_(()=>{
  const ctx=completionContext_(instanceId,email),{r,c,done,pending}=ctx,t=r.snapshot.tasks.find(x=>x.id===taskId);
  if(!t)throw new Error('Tarefa inválida.');
  if(done.has(t.id))return 'Já registrada';
  const missionDone=pending.length===1;
  write_('Eventos',completionEvent_(ctx,t,input||{},missionDone,config_()));
  if(missionDone)planningComplete_(c,r);
  return 'XP registrado';
 });
}
function completeMission(instanceId,input){
 const email=auth_();return lock_(()=>{
  const ctx=completionContext_(instanceId,email),{c,r,pending}=ctx;
  if(!pending.length)return {completed:0,alreadyDone:true};
  if(input?.confirmed!==true)throw new Error('Confirme a realização de todas as tarefas pendentes.');
  const entries=new Map();
  if(input.tasks!==undefined&&!Array.isArray(input.tasks))throw Error('Dados das tarefas inválidos.');
  for(const item of input.tasks||[]){
   if(!item||!r.snapshot.tasks.some(t=>t.id===item.id)||entries.has(item.id))throw Error('Dados das tarefas inválidos.');
   entries.set(item.id,item);
  }
  const conf=config_();
  // Valide todas as tarefas e medições antes de gravar qualquer XP.
  const rows=pending.map((t,i)=>completionEvent_(ctx,t,{...(entries.get(t.id)||{}),confirmPhysical:input.confirmPhysical,missionMeasurements:input.missionMeasurements,campaignMeasurements:input.campaignMeasurements},i===pending.length-1,conf));
  const sh=db_().getSheetByName('Eventos'),headers=SEED.Eventos[0],first=sh.getLastRow()+1;
  const values=rows.map(row=>{
   if(Object.values(row).some(v=>typeof v==='string'&&v.length>45000))throw Error('Registro excede o limite. Divida o conteúdo.');
   return headers.map(k=>{const v=row[k]??'';return typeof v==='string'&&/^[=+\-@]/.test(v)?"'"+v:v;});
  });
  if(typeof sh.getMaxRows==='function'&&first+values.length-1>sh.getMaxRows())sh.insertRowsAfter(sh.getMaxRows(),first+values.length-1-sh.getMaxRows());
  sh.getRange(first,1,values.length,headers.length).setValues(values);
  planningComplete_(c,r);
  return {completed:rows.length,alreadyDone:false};
 });
}
function measure(id,value){let e=auth_();return lock_(()=>{let c=requireChar_(e),measures=measurementValues_([id],{[id]:value},'manual');write_('Eventos',{id:id_(),personagem_id:c.id,instancia_id:'',tipo:'measurement',alvo_id:id,data_hora:now_(),payload_json:JSON.stringify({measures})});return true;});}
function getState(){let email=auth_();return lock_(()=>{let c=char_(email),s=c?stateFor_(c):{events:[],instances:[],done:new Set(),cancelledInstances:[]};let myMissions=table_('Missoes').filter(r=>r.owner===email),myCampaigns=table_('Campanhas').filter(r=>r.owner===email);let xp={general:0,attribute:{},skill:{}},config=config_();s.events.forEach(e=>{xp.general+=e.payload.general||0;(e.payload.xp||[]).forEach(x=>{xp[x.type][x.id]=(xp[x.type][x.id]||0)+x.xp;});});const routine=c?routineState_(email,c):{prefs:{},invites:[]},planning=c?planningState_(c,s):{rows:[],emailEnabled:false},social=c?socialState_(c,email):{peers:[],timeline:[],activity:[]};return {rpg:c?rpgState_(c,s,xp,config,social,routine,planning):null,routine,planning,character:c||null,attributes:SEED.Atributos.slice(1).map(r=>({id:r[0],nome:r[1],icone:r[2]})),difficulties:SEED.Dificuldades.slice(1).map(r=>({id:r[0],nome:r[1],multiplicador:r[2]})),skills:table_('Habilidades'),metrics:table_('Caracteristicas'),missions:myMissions,campaigns:myCampaigns,instances:s.instances,cancelledInstances:s.cancelledInstances||[],events:s.events,done:[...s.done],xp,levels:xpLevels_(xp,config),goals:c?table_('Metas').filter(r=>r.personagem_id===c.id):[],config,starter:STARTER_MISSIONS.map(m=>({id:m.id,titulo:m.titulo,descricao:m.descricao,physical:m.tasks.some(t=>t.domain==='physical'),count:m.tasks.length,school:m.school||'Introdução',installed:!!c&&myMissions.some(x=>x.id==='starter:'+c.id+':'+m.id)})),starterCampaigns:STARTER_CAMPAIGNS.map(camp=>({id:camp.id,titulo:camp.titulo,descricao:camp.descricao,tipo:camp.tipo,intervalo:camp.intervalo_dias,count:camp.missions.length,installed:!!c&&myCampaigns.some(x=>x.id==='starter-campaign:'+c.id+':'+camp.id)})),social};});}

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
  let events=table_('Eventos'),completed=new Map(events.filter(e=>e.tipo==='task'&&json_(e.payload_json).missionDone).map(e=>[e.personagem_id+'|'+e.instancia_id,e.data_hora])),cancelled=new Set(events.filter(e=>e.tipo==='cancel').flatMap(e=>(json_(e.payload_json).instanceIds||[e.instancia_id]).map(id=>e.personagem_id+'|'+id)));
  let timeline=rows.map(r=>{
    let snap=r.snapshot_json?JSON.parse(r.snapshot_json):null;
    let completedAt=r.tipo==='challenge'&&r.status==='accepted'?completed.get(r.destinatario_id+'|'+r.instancia_id)||'':'';
    return {id:r.id,sender:r.remetente_id,recipient:r.destinatario_id,type:r.tipo,message:r.mensagem,status:completedAt?'completed':r.tipo==='challenge'&&r.status==='accepted'&&cancelled.has(r.destinatario_id+'|'+r.instancia_id)?'cancelled':r.status,created:r.criado_em,responded:r.respondido_em,completed:completedAt,instanceId:r.destinatario_id===c.id?r.instancia_id:'',mission:snap?{title:snap.title,attribute:snap.attribute,tasks:snap.tasks?.map(t=>({title:t.title}))||[]}:null};
  }).sort((a,b)=>String(b.created).localeCompare(String(a.created)));
  return {peers:peers.map(publicCharacter_),timeline,activity:sharedActivity_(permitted),emailEnabled:socialEmailEnabled_(c)};
}
// Recipient preferences are shared server-side, but only the owner can change them.
function socialEmailEnabled_(c){
  return PropertiesService.getScriptProperties().getProperty('social_email_'+c.id)!=='0';
}
function setSocialEmail(enabled){
  const email=auth_();
  if(typeof enabled!=='boolean')throw new Error('Preferência inválida.');
  return lock_(()=>{const c=requireChar_(email);PropertiesService.getScriptProperties().setProperty('social_email_'+c.id,enabled?'1':'0');return enabled;});
}
function socialNotify_(sender,recipient,type){
  try{
    const labels={kiss:'enviou um beijo',hug:'enviou um abraço',cheer:'enviou um incentivo',message:'enviou uma mensagem',challenge:'enviou um desafio',achievement:'compartilhou uma conquista',accepted:'aceitou seu desafio',declined:'recusou seu desafio',routine:'enviou um convite de rotina',gift:'enviou um presente simbólico'};
    const to=String(recipient.email||'').trim().toLowerCase();
    const allow=(PropertiesService.getScriptProperties().getProperty('ALLOWED_EMAILS')||'').toLowerCase().split(',').map(x=>x.trim());
    if(!labels[type]||!to||!allow.includes(to)||recipient.ativo!==true||to===String(sender.email).toLowerCase()||!socialEmailEnabled_(recipient))return 'skipped';
    if(MailApp.getRemainingDailyQuota()<1)throw new Error('Quota de e-mail.');
    const name=String(sender.nome||'Seu companheiro').replace(/[\r\n]+/g,' ').trim();
    MailApp.sendEmail({to,subject:'AvatarUpgrade — '+name+' '+labels[type],body:name+' '+labels[type]+'.\n\nConfira na aba Companhia do AvatarUpgrade:\n'+PLAN_URL,name:'AvatarUpgrade'});
    return 'sent';
  }catch(e){console.warn('Falha no envio de notificação de Companhia.');return 'error';}
}
function sendInteraction(input){
  const email=auth_();let notification=null;
  const result=lock_(()=>{
    const c=requireChar_(email),recipient=socialPeers_(email).find(p=>p.id===input.recipient);
    if(!recipient)throw new Error('Personagem indisponível.');
    socialSheet_();const types=['kiss','hug','cheer','message','challenge','achievement','gift'];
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
    const id=id_();write_('Interacoes',{id,remetente_id:c.id,destinatario_id:recipient.id,tipo:input.type,mensagem:message,snapshot_json:snap?JSON.stringify(snap):'',status:input.type==='challenge'?'pending':'sent',criado_em:now_(),respondido_em:'',instancia_id:input.type==='achievement'?input.instanceId:''});
    notification={sender:c,recipient,type:input.type};return id;
  });
  const delivery=socialNotify_(notification.sender,notification.recipient,notification.type);
  return input.reportDelivery===true?{id:result,notification:delivery==='error'?'error':'none'}:result;
}
function respondChallenge(id,decision,reportDelivery=false){
  const email=auth_();let notification=null;
  const result=lock_(()=>{
    const c=requireChar_(email);socialSheet_();
    const row=by_('Interacoes',id);
    const peer=row&&socialPeers_(email).find(p=>p.id===row.remetente_id);
    if(!row||row.tipo!=='challenge'||row.destinatario_id!==c.id||!peer)throw new Error('Desafio indisponível.');
    if(!['accepted','declined'].includes(decision))throw new Error('Resposta inválida.');
    if(row.status!=='pending')return row.status;
    const instanceId='challenge:'+row.id;
    if(decision==='accepted'){let snap=JSON.parse(row.snapshot_json);instance_(instanceId,c,'challenge:'+row.id,null,0,1,now_(),snap);}
    write_('Interacoes',{...row,status:decision,respondido_em:now_(),instancia_id:decision==='accepted'?instanceId:''},row);
    notification={sender:c,recipient:peer,type:decision};return decision;
  });
  const delivery=notification?socialNotify_(notification.sender,notification.recipient,notification.type):'none';
  return reportDelivery===true?{status:result,notification:delivery==='error'?'error':'none'}:result;
}

const STARTER_MISSIONS=[{"id":"cuidar-guerreiro","titulo":"Cuidar do Guerreiro","atributo":"CON","descricao":"Prioridade para quem está com pressão elevada: monitorar, registrar e procurar avaliação. Não é uma missão de treino nem um diagnóstico.","tasks":[{"title":"Preparar a aferição","instruction":"Use um aparelho de braço validado, manguito adequado, sem exercício, cafeína ou cigarro nos 30 minutos anteriores. Repouse sentado cinco minutos, pés apoiados e braço na altura do coração.","domain":"care","materials":[{"type":"link","title":"Como medir a pressão em casa — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Primeira aferição","instruction":"Meça em repouso. Anote sistólica e diastólica na ficha privada.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":["bp"],"sets":0,"reps":0,"shareTitle":false},{"title":"Segunda aferição","instruction":"Aguarde pelo menos um minuto, repita e registre. Se valores muito elevados persistirem, contate o serviço de saúde. Com dor no peito, falta de ar ou sintomas neurológicos súbitos, emergência (192).","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":["bp"],"sets":0,"reps":0,"shareTitle":false},{"title":"Organizar avaliação profissional","instruction":"Separe os registros para conversar com um profissional. Até ser avaliado, não comece atividades intensas ou com impacto.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}]},{"id":"mobilidade","titulo":"Despertar das Articulações","atributo":"DES","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Movimentos leves e confortáveis; não force amplitudes.","tasks":[{"title":"Ombros e braços","instruction":"Em pé ou sentado, movimente os ombros lentamente para frente e para trás, sem dor.","domain":"physical","materials":[{"type":"diagram","title":"Mobilidade de ombros","diagram":"shoulders"},{"type":"link","title":"Força e flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Alongamento de panturrilhas","instruction":"Com apoio estável, faça alongamento suave de uma perna por vez, sem insistir se houver desconforto.","domain":"physical","materials":[{"type":"diagram","title":"Alongamento com apoio","diagram":"calf"},{"type":"youtube","videoId":"WnZ8snlfNec","title":"Panturrilhas — Bupa Health"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Mobilidade de quadril e tornozelos","instruction":"Sentado ou com apoio, faça movimentos confortáveis de tornozelos e quadril, sem movimentos bruscos.","domain":"physical","materials":[{"type":"youtube","videoId":"lDvft86j08E","title":"Mobilidade de quadril e tornozelos — Ademar Rodrigues Personal"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Retorno à calma","instruction":"Descanse e registre como se sentiu. Parar antecipadamente também é uma decisão válida.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"forca-base","titulo":"Fundamentos de Força","atributo":"FOR","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Treino introdutório; escolha variações confortáveis e não treine até a falha.","tasks":[{"title":"Aquecimento gradual","instruction":"Movimente-se de maneira confortável antes de começar.","domain":"physical","materials":[{"type":"link","title":"Atividade física e pressão — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Agachamento assistido","instruction":"Use uma cadeira firme para a variante sentar e levantar. Faça poucas repetições confortáveis; descanse e pare se necessário.","domain":"physical","materials":[{"type":"diagram","title":"Sentar e levantar","diagram":"squat"},{"type":"link","title":"Exercícios de força — NHS","url":"https://www.nhs.uk/live-well/exercise/strength-exercises/"},{"type":"youtube","videoId":"JIXkf_i3kG0","title":"Sentar e levantar — Cleveland Clinic (1:55)"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"MF"},{"type":"skill","id":"musculacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Flexão na parede","instruction":"Mãos na parede, pés estáveis; flexione e estenda os braços lentamente, mantendo respiração regular.","domain":"physical","materials":[{"type":"diagram","title":"Flexão na parede","diagram":"wall_push"},{"type":"link","title":"Exercícios de força — NHS","url":"https://www.nhs.uk/live-well/exercise/strength-exercises/"},{"type":"youtube","videoId":"JIXkf_i3kG0","title":"Flexão na parede — Cleveland Clinic (5:46)"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"MF"},{"type":"skill","id":"musculacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Alongamento suave","instruction":"Relaxe e alongue o peitoral e as pernas dentro de amplitude confortável.","domain":"physical","materials":[{"type":"youtube","videoId":"WnZ8snlfNec","title":"Alongamentos — Bupa Health"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"mobilidade","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"core-base","titulo":"Centro de Equilíbrio — Abdominais","atributo":"FOR","descricao":"Abdominal no chão na versão convencional. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","tasks":[{"title":"Abdominal tradicional (crunch)","instruction":"Abdominal convencional deitado no chão, joelhos dobrados, usando a musculatura abdominal para elevar cabeça e ombros. Registre as repetições efetivamente realizadas.","domain":"physical","materials":[{"type":"link","title":"Abdominal convencional — demonstração Mayo Clinic","url":"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/abdominal-crunch/vid-20084664"},{"type":"diagram","title":"Abdominal no chão","diagram":"crunch"},{"type":"youtube","videoId":"shX_Ux6MxvI","title":"Abdominal tradicional — Joanna Soh"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"M"},{"type":"skill","id":"musculacao","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"cardio-base","titulo":"Ritmo dos Viajantes","atributo":"CON","descricao":"Atividade opcional para adultos sem restrições, já liberados para esse esforço. Se houver suspeita de hipertensão, sintomas ou outra condição não avaliada, adie o treino e procure avaliação. Pare se sentir mal; respire normalmente, sem prender o ar. O objetivo é aprender, não exaurir. Caminhada e coordenação; saltos são opcionais e reservados a quem já está liberado para impacto.","tasks":[{"title":"Caminhar em ritmo confortável","instruction":"Escolha um local plano e uma duração que já seja confortável, sem meta de velocidade.","domain":"physical","materials":[{"type":"link","title":"Guia de atividade física — Ministério da Saúde","url":"https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view"},{"type":"youtube","videoId":"sDDr3et_Yjc","title":"Caminhada em casa — Henrich Lima"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Polichinelo sem salto","instruction":"Se liberado, alterne passos laterais e braços em amplitude confortável. Não há obrigação de saltar.","domain":"physical","materials":[{"type":"diagram","title":"Polichinelo de baixo impacto","diagram":"step_jack"},{"type":"youtube","videoId":"tAxsjfzsfWc","title":"Step jack — Prime Fitness"}],"effects":[{"type":"attribute","id":"DES","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Pulos e progressão do impacto","instruction":"Estude o movimento. Prática com saltos apenas depois de liberação profissional e adaptação prévia; se não for adequada, faça a alternativa sem salto ou pause.","domain":"physical","materials":[{"type":"link","title":"Guia de atividade física","url":"https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2021/guia-de-atividade-fisica-para-a-populacao-brasileira.pdf/view"},{"type":"youtube","videoId":"ApYcsiootU0","title":"Demonstração de salto e aterrissagem — Children’s Hospital Colorado"}],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Desacelerar","instruction":"Reduza o ritmo progressivamente e descanse.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"aerobica","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"alimentos","titulo":"Alquimia I — Entender os alimentos","atributo":"INT","descricao":"Aprenda a classificação por processamento usando exemplos do cotidiano.","tasks":[{"title":"Os quatro grupos do Guia Alimentar","instruction":"Leia a seção de classificação. Distinga alimentos in natura ou minimamente processados, ingredientes culinários, processados e ultraprocessados. Classifique arroz, óleo, queijo e biscoito recheado.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar — Ministério da Saúde","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Aula em vídeo: ultraprocessados","instruction":"Assista ao vídeo. Explique o que diferencia um alimento ultraprocessado de um alimento apenas processado.","domain":"study","materials":[{"type":"youtube","title":"Alimentos ultraprocessados — SAPS","videoId":"36F0fwY3VCk"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Desafio prático: classificar a despensa","instruction":"Classifique cinco alimentos ou ingredientes que vocês realmente usam. Consulte o Guia para corrigir os exemplos; não precisa mudar o que vai comer hoje.","domain":"study","materials":[{"type":"link","title":"Classificação e exemplos","url":"https://linhasdecuidado.saude.gov.br/portal/obesidade-no-adulto/sou-paciente/processamento-alimentos-profissional/"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Nutrição","measurements":[],"references":""},{"id":"rotulos","titulo":"Alquimia II — Ler rótulos e reconhecer sódio","atributo":"INT","descricao":"Aula sobre rotulagem nutricional e comparação de embalagens.","tasks":[{"title":"Entender a lupa da Anvisa","instruction":"Estude o significado de alto em sódio, açúcares adicionados e gordura saturada. Diferencie a lupa frontal da tabela nutricional.","domain":"study","materials":[{"type":"link","title":"Rotulagem nutricional — Anvisa","url":"https://www.gov.br/anvisa/pt-br/assuntos/alimentos/rotulagem/rotulagem-nutricional"},{"type":"youtube","title":"Novas regras de rotulagem — Anvisa","videoId":"yVa9roRKbho"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Comparar dois rótulos reais","instruction":"Pegue dois produtos da mesma categoria. Compare os valores por 100 g ou 100 ml, a lista de ingredientes e a porção; explique por que comparar porções diferentes pode confundir.","domain":"study","materials":[{"type":"link","title":"Como ler a rotulagem","url":"https://www.gov.br/anvisa/pt-br/assuntos/alimentos/rotulagem/rotulagem-nutricional"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Mini simulado de rótulos","instruction":"Responda: o que significa a lupa? Qual denominador permite comparar dois produtos similares? Açúcares totais e adicionados são a mesma coisa? Confira as respostas na Anvisa.","domain":"study","materials":[{"type":"link","title":"Gabarito de consulta — Anvisa","url":"https://www.gov.br/anvisa/pt-br/assuntos/alimentos/rotulagem/rotulagem-nutricional"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Nutrição","measurements":[],"references":""},{"id":"educacao-fisica","titulo":"Academia I — Capacidades físicas","atributo":"INT","descricao":"Aula objetiva de educação física, sem exigir treino.","tasks":[{"title":"Atividade física, exercício e sedentarismo","instruction":"Leia a introdução do Guia. Diferencie os termos e classifique caminhada para deslocamento, treino de força e tempo sentado.","domain":"study","materials":[{"type":"link","title":"Guia de Atividade Física — Ministério da Saúde","url":"https://www.gov.br/saude/pt-br/assuntos/saude-brasil/eu-quero-me-exercitar/documentos/pdf/guia_atividade_fisica_populacao_brasileira.pdf/@@download/file"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Força, resistência e mobilidade","instruction":"Associe agachamento, flexão, caminhada e alongamento às capacidades predominantes. Explique por que os exercícios não são equivalentes.","domain":"study","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://www.gov.br/saude/pt-br/assuntos/saude-brasil/eu-quero-me-exercitar/documentos/pdf/guia_atividade_fisica_populacao_brasileira.pdf/@@download/file"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Simulado: três capacidades","instruction":"Responda sem consulta: qual capacidade é central na flexão? O que muda entre resistência aeróbica e força? Como a mobilidade se relaciona com amplitude? Revise as respostas.","domain":"study","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://www.gov.br/saude/pt-br/assuntos/saude-brasil/eu-quero-me-exercitar/documentos/pdf/guia_atividade_fisica_populacao_brasileira.pdf/@@download/file"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Educação Física","measurements":[],"references":""},{"id":"descanso","titulo":"A Taverna — Recuperação","atributo":"CON","descricao":"Cuidar do descanso e organizar uma rotina sustentável.","tasks":[{"title":"Planejar o descanso","instruction":"Organize um horário realista para dormir e respeite o cansaço. Não compense descanso com treino extra.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Revisar os próximos passos","instruction":"Identifique um hábito que ficou fácil e outro que pode ser adaptado; não transforme dias de repouso em falhas.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}]},{"id":"magia-diario","titulo":"Primeira página do Grimório","atributo":"SAB","descricao":"Prática simbólica e reflexiva, sem alegações sobrenaturais ou obrigação de esforço.","tasks":[{"title":"Intenção do dia","instruction":"Escreva uma intenção realizável e os meios concretos de agir sobre ela.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"magia-do-caos","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Observação consciente","instruction":"Faça uma breve pausa tranquila, anotando pensamentos e percepções. Pare se não se sentir confortável.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"meditacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisão crítica","instruction":"Anote o que aconteceu e se a prática ajudou a orientar suas ações.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"magia-do-caos","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}]},{"id":"s1-treino-forca","titulo":"Força — Agachamentos e Flexões","atributo":"FOR","descricao":"Agachamentos livres e flexões no chão. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","tasks":[{"title":"Agachamento livre","instruction":"Agachamento convencional com o peso do corpo, sem cadeira ou apoio. Registre as repetições realizadas na sua rotina liberada.","domain":"physical","materials":[{"type":"link","title":"Agachamento livre — ACE (ilustrado)","url":"https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/"},{"type":"youtube","videoId":"74M1nBk1r0U","title":"Agachamento livre — Dr. O’Donovan e Ella Boys (3:12)"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"M"},{"type":"skill","id":"musculacao","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false},{"title":"Flexão de braço no chão","instruction":"Flexão convencional no chão, com apoio das mãos e dos pés. Registre as repetições efetivamente realizadas.","domain":"physical","materials":[{"type":"link","title":"Flexão convencional — ACE (ilustrado)","url":"https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/"},{"type":"youtube","videoId":"WDIpL0pjun0","title":"Flexão convencional — NASM"}],"effects":[{"type":"attribute","id":"FOR","difficulty":"M"},{"type":"skill","id":"musculacao","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-caminhada","titulo":"Aeróbica — Polichinelos e Pulos","atributo":"CON","descricao":"Polichinelos e pulos convencionais, conforme solicitado. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","tasks":[{"title":"Polichinelos tradicionais","instruction":"Polichinelo convencional com salto e abertura simultânea de braços e pernas. Registre as repetições realizadas quando estiver liberado para impacto.","domain":"physical","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf"},{"type":"youtube","videoId":"ttVmvj88Zwc","title":"Polichinelo tradicional — PureGym"}],"effects":[{"type":"attribute","id":"CON","difficulty":"M"},{"type":"skill","id":"aerobica","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false},{"title":"Pulos verticais no lugar","instruction":"Pulos convencionais no lugar, com os dois pés. Registre somente os pulos efetivamente realizados após liberação para exercício com impacto; não há meta de altura ou velocidade.","domain":"physical","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf"},{"type":"youtube","videoId":"ApYcsiootU0","title":"Salto vertical e aterrissagem — Children’s Hospital Colorado"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"aerobica","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-cardio","titulo":"Ritmo do Guerreiro — Polichinelos","atributo":"CON","descricao":"Polichinelo convencional. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","tasks":[{"title":"Polichinelos tradicionais","instruction":"Polichinelo convencional com salto e abertura simultânea de braços e pernas. Registre as repetições realizadas quando estiver liberado para impacto.","domain":"physical","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_atividade_fisica_populacao_brasileira.pdf"},{"type":"youtube","videoId":"ttVmvj88Zwc","title":"Polichinelo tradicional — PureGym"}],"effects":[{"type":"attribute","id":"CON","difficulty":"M"},{"type":"skill","id":"aerobica","difficulty":"M"}],"measurements":["reps-realizadas"],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-mobilidade-registro","titulo":"Mobilidade — Alongamentos do corpo","atributo":"DES","descricao":"Alongamentos específicos de diferentes grupos musculares. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","tasks":[{"title":"Alongamento de ombros e peitoral","instruction":"Alongue os ombros e o peitoral em amplitude confortável.","domain":"physical","materials":[{"type":"link","title":"Flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/flexibility-exercises/"},{"type":"youtube","videoId":"WnZ8snlfNec","title":"Ombros e peitoral — Bupa Health"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"mobilidade","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Alongamento de panturrilhas","instruction":"Alongue as panturrilhas, uma perna por vez.","domain":"physical","materials":[{"type":"youtube","videoId":"WnZ8snlfNec","title":"Panturrilhas — Bupa Health"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"mobilidade","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Alongamento de quadríceps","instruction":"Alongamento da parte anterior das coxas, sem forçar a amplitude.","domain":"physical","materials":[{"type":"youtube","videoId":"LTzYM-mu_mw","title":"Quadríceps — East Cheshire NHS Trust"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"mobilidade","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Alongamento de posterior de coxa","instruction":"Alongamento da parte posterior das coxas, em amplitude confortável.","domain":"physical","materials":[{"type":"youtube","videoId":"LTzYM-mu_mw","title":"Posterior de coxa — East Cheshire NHS Trust"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"mobilidade","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Mobilidade de quadril e tornozelos","instruction":"Movimentos controlados de quadril e tornozelos.","domain":"physical","materials":[{"type":"link","title":"Flexibilidade — NHS","url":"https://www.nhs.uk/live-well/exercise/flexibility-exercises/"},{"type":"youtube","videoId":"lDvft86j08E","title":"Mobilidade de quadril e tornozelos — Ademar Rodrigues Personal"}],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"mobilidade","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-marcial","titulo":"A Técnica Marcial","atributo":"DES","descricao":"Modelo de registro de atividade já aprovada e adequada à pessoa. Não exige carga, velocidade, duração ou esforço mínimo; não execute se houver restrição ou sintomas. Pode ser pausada, sem punição.","tasks":[{"title":"Revisar uma técnica","instruction":"Escolha uma técnica que já conhece e revise seus fundamentos ou material de aula.","domain":"study","materials":[{"type":"youtube","videoId":"fWfsbL2ulj8","title":"Boxe: sombra — Tony Jeffries"},{"type":"youtube","videoId":"vXv6uvrUjKo","title":"Muay Thai: fundamentos — fightTIPS"},{"type":"youtube","videoId":"jH6bv4GDpp0","title":"Karatê: Taikyoku Shodan — Sensei Jason Leung"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"artes-marciais","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Registrar prática autorizada","instruction":"Se estiver liberado e sob condições adequadas, pratique a técnica conforme orientação do instrutor; caso contrário pause a missão.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"artes-marciais","difficulty":"M"}],"measurements":["practice-time"],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-recuperacao","titulo":"A Vigília do Guardião","atributo":"CON","descricao":"Pausa consciente, sem meta de produtividade ou desempenho físico.","tasks":[{"title":"Reservar tempo para recuperação","instruction":"Escolha uma forma de descanso que faça sentido hoje, sem obrigação de gerar resultado.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"MF"},{"type":"skill","id":"autocuidado","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Refletir sobre os limites","instruction":"Anote o que ajudou a recuperar-se e o que precisa de atenção. Se necessário, procure apoio adequado.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"autocuidado","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Guerreiro","measurements":[],"references":""},{"id":"s1-capitulo","titulo":"O Tomo do Conhecimento","atributo":"INT","descricao":"Sessão reutilizável para qualquer livro ou disciplina.","tasks":[{"title":"Ler o capítulo","instruction":"Escolha um trecho coerente, leia e identifique a ideia principal.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"leitura","difficulty":"M"}],"measurements":["pages"],"sets":0,"reps":0,"shareTitle":true},{"title":"Fazer a revisão","instruction":"Explique o conteúdo com suas próprias palavras e anote uma dúvida.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"leitura","difficulty":"F"}],"measurements":["study-time"],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-exercicios","titulo":"A Prova do Aprendiz","atributo":"INT","descricao":"Aplicar teoria em uma lista de exercícios.","tasks":[{"title":"Resolver exercícios","instruction":"Selecione problemas adequados ao tema e tente resolver sem consultar a resposta de imediato.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"D"},{"type":"skill","id":"matematica","difficulty":"D"}],"measurements":["exercises"],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisar os erros","instruction":"Compare com o material de referência e explique por que cada erro aconteceu.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-simulado","titulo":"O Desafio do Erudito","atributo":"INT","descricao":"Avaliação formativa sem obrigação de atingir uma nota mínima.","tasks":[{"title":"Realizar simulado","instruction":"Resolva uma avaliação do assunto que está estudando.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":["assessment"],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisar respostas","instruction":"Identifique acertos, lacunas e o próximo tópico a estudar.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"planejamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-fichamento","titulo":"O Grimório de Notas","atributo":"SAB","descricao":"Transformar uma leitura em conhecimento consultável.","tasks":[{"title":"Identificar tese e evidências","instruction":"Registre fonte, ideias principais e evidências.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Produzir fichamento","instruction":"Escreva uma síntese crítica, distinguindo citações de suas interpretações.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"escrita","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-artigo","titulo":"Explorador de Evidências","atributo":"INT","descricao":"Leitura crítica de artigo ou relatório científico.","tasks":[{"title":"Entender pergunta e método","instruction":"Leia resumo e método; identifique o problema e como foi investigado.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Avaliar resultados","instruction":"Resuma evidências, limitações e uma questão em aberto.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"D"},{"type":"skill","id":"pesquisa","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-idiomas","titulo":"A Língua dos Viajantes","atributo":"INT","descricao":"Prática contextualizada de idioma.","tasks":[{"title":"Explorar vocabulário","instruction":"Escolha palavras ou expressões do seu material e associe cada uma a um contexto.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"idiomas","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Aplicar o vocabulário","instruction":"Produza frases ou dialogue usando o vocabulário.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"idiomas","difficulty":"M"}],"measurements":["study-time"],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-ensaio","titulo":"A Tese do Filósofo","atributo":"INT","descricao":"Construir um argumento escrito.","tasks":[{"title":"Organizar a tese","instruction":"Defina a pergunta, tese e evidências necessárias.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"filosofia","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Escrever e revisar","instruction":"Redija o argumento, considere uma objeção e revise a conclusão.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"escrita","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-guitarra","titulo":"As Cordas da Jornada","atributo":"DES","descricao":"Sessão de prática musical com objetivo escolhido pelo jogador.","tasks":[{"title":"Escolher um exercício","instruction":"Defina a técnica ou trecho autoral que deseja praticar.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"teoria-musical","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Praticar e registrar","instruction":"Pratique dentro de sua rotina e registre o tempo efetivo.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"guitarra","difficulty":"M"}],"measurements":["music-time"],"sets":0,"reps":0,"shareTitle":true},{"title":"Identificar progresso","instruction":"Anote um avanço e um ponto de atenção.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"guitarra","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-canto","titulo":"A Voz do Bardo","atributo":"CAR","descricao":"Prática de canto respeitando conforto vocal e orientação individual.","tasks":[{"title":"Escolher a prática","instruction":"Defina um objetivo de expressão, técnica ou interpretação.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"tecnica-vocal","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Praticar canto","instruction":"Trabalhe com material autoral ou que você já utiliza, sem forçar a voz.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"canto","difficulty":"M"}],"measurements":["music-time"],"sets":0,"reps":0,"shareTitle":true},{"title":"Refletir sobre a execução","instruction":"Registre o que funcionou e o que pretende revisar.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"tecnica-vocal","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-compor","titulo":"A Centelha Criadora","atributo":"CAR","descricao":"Criar um trecho musical original.","tasks":[{"title":"Definir a intenção","instruction":"Escolha o tema, atmosfera ou ideia que deseja expressar.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"composicao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Compor um esboço","instruction":"Crie material original, registre a ideia e organize-a.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"composicao","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisar o esboço","instruction":"Ouça sua criação e anote um ajuste.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"producao-musical","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-teoria-musical","titulo":"Os Códices da Harmonia","atributo":"INT","descricao":"Estudo de teoria musical.","tasks":[{"title":"Estudar um conceito","instruction":"Escolha um conceito de ritmo, harmonia ou forma e explique-o.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"teoria-musical","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Aplicar ao próprio material","instruction":"Crie um pequeno exercício original utilizando o conceito.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"musica","difficulty":"M"}],"measurements":["music-time"],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-ilustracao","titulo":"O Traço do Artista","atributo":"DES","descricao":"Produzir ilustração ou estudo visual.","tasks":[{"title":"Definir a composição","instruction":"Escolha tema, referências permitidas e composição.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"desenho","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Desenvolver o desenho","instruction":"Produza o estudo ou ilustração e registre sua evolução.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"desenho","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-conto","titulo":"O Contador de Histórias","atributo":"CAR","descricao":"Escrever uma história original.","tasks":[{"title":"Construir a premissa","instruction":"Defina personagem, conflito e cenário.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"escrita","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Escrever a narrativa","instruction":"Escreva e revise um trecho completo.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"escrita","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-meditacao","titulo":"O Silêncio do Mago","atributo":"SAB","descricao":"Prática contemplativa voluntária.","tasks":[{"title":"Preparar o ambiente","instruction":"Escolha uma postura e um espaço que sejam confortáveis.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"MF"},{"type":"skill","id":"meditacao","difficulty":"MF"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Praticar e refletir","instruction":"Faça a prática que já conhece; registre a duração real e uma percepção, sem meta de resultado.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"meditacao","difficulty":"F"}],"measurements":["meditation-time"],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-diario-magico","titulo":"O Livro das Sombras","atributo":"SAB","descricao":"Registrar experiências simbólicas e interpretações sem tratá-las como evidências sobrenaturais.","tasks":[{"title":"Registrar experiência","instruction":"Anote a prática, contexto e percepções de forma privada.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"magia-do-caos","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Refletir criticamente","instruction":"Separe observações, interpretações e perguntas.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-sigilo","titulo":"O Selo da Intenção","atributo":"SAB","descricao":"Experimentação artística e simbólica com sigilos.","tasks":[{"title":"Formular intenção","instruction":"Escreva uma intenção pessoal que não dependa de controlar outras pessoas.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"sigilizacao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Criar o símbolo","instruction":"Desenvolva um desenho original que represente a intenção.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"sigilizacao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Registrar reflexão","instruction":"Descreva seu significado e possíveis ações concretas.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"magia-do-caos","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-mitologia","titulo":"O Arquivo dos Deuses","atributo":"INT","descricao":"Estudar uma tradição mitológica com contexto histórico.","tasks":[{"title":"Escolher fonte","instruction":"Selecione uma fonte histórica ou acadêmica e identifique sua origem.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"mitologia","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Explorar simbolismo","instruction":"Compare uma narrativa com seu contexto, evitando confundir tradições distintas.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"simbolismo","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Mago","measurements":[],"references":""},{"id":"s1-reflexao","titulo":"O Diálogo do Sábio","atributo":"SAB","descricao":"Reflexão filosófica estruturada.","tasks":[{"title":"Definir uma questão","instruction":"Escolha uma pergunta sobre uma experiência ou ideia.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"filosofia","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Contrastar perspectivas","instruction":"Considere um argumento favorável e uma objeção; registre uma síntese.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"filosofia","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Mago","measurements":[],"references":""},{"id":"s1-ritual","titulo":"O Círculo do Mago","atributo":"SAB","descricao":"Prática simbólica pessoal, segura e voluntária.","tasks":[{"title":"Escolher o simbolismo","instruction":"Planeje uma prática contemplativa com materiais seguros e opcionais.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Realizar e registrar","instruction":"Realize a prática de forma segura, sem substâncias ou riscos, e anote o significado pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"pratica-ritualistica","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-refeicao","titulo":"A Alquimia do Lar","atributo":"DES","descricao":"Preparar uma refeição de acordo com preferências e recursos disponíveis.","tasks":[{"title":"Planejar a refeição","instruction":"Escolha uma receita e organize os ingredientes.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"planejamento","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Preparar a refeição","instruction":"Cozinhe com cuidado, respeitando necessidades e preferências da família.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"culinaria","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-organizar","titulo":"O Refúgio do Guardião","atributo":"SAB","descricao":"Organização de um espaço sem meta rígida de produtividade.","tasks":[{"title":"Escolher o ambiente","instruction":"Defina um espaço e o que precisa ser feito.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"organizacao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Cuidar do ambiente","instruction":"Execute o que for viável e deixe o restante para outra ocasião.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"organizacao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-projeto-domestico","titulo":"A Oficina do Lar","atributo":"DES","descricao":"Pequeno projeto doméstico seguro; tarefas especializadas ficam com profissionais.","tasks":[{"title":"Planejar a melhoria","instruction":"Defina o resultado e os recursos necessários.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"planejamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Executar ou organizar a solução","instruction":"Realize apenas trabalhos que sabe fazer com segurança; se necessário, organize atendimento especializado.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"manutencao-domestica","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-semana","titulo":"O Mapa da Semana","atributo":"SAB","descricao":"Planejamento flexível da rotina.","tasks":[{"title":"Revisar compromissos","instruction":"Liste compromissos, necessidades e horários de descanso.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"planejamento","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Definir prioridades","instruction":"Escolha poucas prioridades realistas e distribua responsabilidades quando adequado.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"organizacao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-familia","titulo":"A Festa da Companhia","atributo":"CAR","descricao":"Compartilhar uma atividade recreativa em família sem registrar informações pessoais de crianças.","tasks":[{"title":"Escolher juntos","instruction":"Escolha uma atividade compatível com o interesse e a disponibilidade da família.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"parentalidade","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Desfrutar do momento","instruction":"Dedique atenção à convivência; não é necessário registrar imagens nem detalhes privados.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"relacionamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-encontro","titulo":"O Rito de Vênus","atributo":"CAR","descricao":"Momento de conexão voluntária entre o casal.","tasks":[{"title":"Combinar o momento","instruction":"Conversem sobre o que gostariam de fazer, respeitando preferências e disponibilidade.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"F"},{"type":"skill","id":"relacionamento","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Compartilhar tempo de qualidade","instruction":"Realizem a atividade escolhida; o objetivo é a convivência, não a performance.","domain":"care","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"relacionamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Guardião","measurements":[],"references":""},{"id":"s1-problema","titulo":"A Faísca de Hefesto","atributo":"INT","descricao":"Definir um problema real para investigação.","tasks":[{"title":"Descrever a necessidade","instruction":"Identifique quem usa a solução e qual problema precisa resolver.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"engenharia","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Definir critérios","instruction":"Escreva requisitos, limites e evidências de sucesso.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"gestao-projetos","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Artífice","measurements":[],"references":""},{"id":"s1-referencias","titulo":"O Mapa das Referências","atributo":"INT","descricao":"Pesquisa aplicada antes de projetar.","tasks":[{"title":"Pesquisar fontes","instruction":"Reúna referências adequadas e registre autoria e procedência.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Comparar alternativas","instruction":"Liste alternativas, limitações e critérios de escolha.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"gestao-projetos","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Artífice","measurements":[],"references":""},{"id":"s1-prototipo","titulo":"A Forja do Protótipo","atributo":"INT","descricao":"Projetar solução e construir uma primeira versão.","tasks":[{"title":"Projetar a solução","instruction":"Esboce fluxos, arquitetura ou desenho e explicite premissas.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"D"},{"type":"skill","id":"engenharia","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Construir o protótipo","instruction":"Implemente uma versão limitada e segura para validar a ideia.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"D"},{"type":"skill","id":"gestao-projetos","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Artífice","measurements":[],"references":""},{"id":"s1-teste-doc","titulo":"A Prova da Forja","atributo":"INT","descricao":"Testar, revisar e documentar um projeto.","tasks":[{"title":"Executar testes","instruction":"Compare o protótipo aos critérios definidos; registre falhas.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"D"},{"type":"skill","id":"engenharia","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Documentar a entrega","instruction":"Descreva o funcionamento, limitações e próximos passos.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"gestao-projetos","difficulty":"M"}],"measurements":["projects"],"sets":0,"reps":0,"shareTitle":true}],"school":"Artífice","measurements":[],"references":""},{"id":"s1-arqueo-objeto","titulo":"O Vestígio Desperto","atributo":"INT","descricao":"Delimitação de objeto de pesquisa arqueológica.","tasks":[{"title":"Delimitar problema","instruction":"Identifique objeto, contexto e pergunta de pesquisa.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"arqueologia","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Definir fontes","instruction":"Planeje a consulta a fontes e registros autorizados.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-arqueo-biblio","titulo":"Os Arquivos do Passado","atributo":"INT","descricao":"Levantamento bibliográfico arqueológico.","tasks":[{"title":"Selecionar fontes","instruction":"Reúna trabalhos acadêmicos e registros com procedência conhecida.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Construir revisão","instruction":"Compare abordagens e lacunas relevantes.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"D"},{"type":"skill","id":"arqueologia","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-arqueo-registro","titulo":"A Memória da Terra","atributo":"DES","descricao":"Organização de registros e evidências já acessíveis e autorizados.","tasks":[{"title":"Organizar os registros","instruction":"Classifique documentos e registros sem alterar a informação original.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"documentacao-arqueologica","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Verificar contexto","instruction":"Identifique lacunas, procedência e contexto de cada evidência.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"cultura-material","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-arqueo-sintese","titulo":"A Voz dos Vestígios","atributo":"INT","descricao":"Análise e síntese arqueológica.","tasks":[{"title":"Interpretar evidências","instruction":"Compare hipóteses, métodos e limites do material disponível.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"D"},{"type":"skill","id":"cultura-material","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Escrever síntese","instruction":"Produza uma síntese com referências e incertezas.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"arqueologia","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-arranjo","titulo":"O Arquiteto do Som","atributo":"INT","descricao":"Desenvolver arranjos da própria composição.","tasks":[{"title":"Organizar a estrutura","instruction":"Defina forma, partes e dinâmica da composição original.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"teoria-musical","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Preparar o arranjo","instruction":"Distribua as partes e registre uma versão de ensaio.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"producao-musical","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-ensaio-musical","titulo":"O Ensaio da Companhia","atributo":"DES","descricao":"Ensaiar uma obra ou material autorizado.","tasks":[{"title":"Planejar o ensaio","instruction":"Separe material e defina uma passagem para trabalhar.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"planejamento","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Ensaiar","instruction":"Pratique a passagem e registre o tempo efetivo.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"DES","difficulty":"M"},{"type":"skill","id":"musica","difficulty":"M"}],"measurements":["music-time"],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-gravacao","titulo":"A Obra Registrada","atributo":"CAR","descricao":"Gravar e organizar uma criação própria.","tasks":[{"title":"Preparar registro","instruction":"Organize material, condições de gravação e versões.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"producao-musical","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Gravar e avaliar","instruction":"Registre a obra original e faça uma revisão técnica.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"D"},{"type":"skill","id":"producao-musical","difficulty":"D"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Concluir ou arquivar versão","instruction":"Registre a versão final ou a versão de trabalho devidamente identificada.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"composicao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Bardo","measurements":[],"references":""},{"id":"s1-revisao","titulo":"A Memória do Aprendiz","atributo":"SAB","descricao":"Revisar um tema sem reler passivamente.","tasks":[{"title":"Recordar sem consulta","instruction":"Escreva o que lembra do conteúdo e localize dúvidas.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"leitura","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true},{"title":"Revisar lacunas","instruction":"Confira as fontes e corrija os pontos esquecidos.","domain":"study","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"pesquisa","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":true}],"school":"Erudito","measurements":[],"references":""},{"id":"s1-planet-lua","titulo":"O Espelho Lunar","atributo":"SAB","descricao":"Lua · introspecção e memória","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Registrar percepções e emoções","instruction":"Escreva uma reflexão pessoal e observe padrões sem julgamentos.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"meditacao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-marte","titulo":"A Chama do Guerreiro","atributo":"SAB","descricao":"Marte · coragem e ação","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Escolher uma ação corajosa","instruction":"Identifique uma situação cotidiana em que agir com prudência e coragem seja útil; registre um passo viável.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"planejamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-mercurio","titulo":"O Caminho de Hermes","atributo":"INT","descricao":"Mercúrio · aprendizado e comunicação","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Explorar uma ideia","instruction":"Aprenda algo novo e explique com clareza em suas próprias palavras.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"INT","difficulty":"M"},{"type":"skill","id":"leitura","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-jupiter","titulo":"O Trono do Trovão","atributo":"SAB","descricao":"Júpiter · expansão e liderança","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Rever um objetivo","instruction":"Defina uma oportunidade de crescimento e um próximo passo realista.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"gestao-projetos","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-venus","titulo":"O Culto ao Amor","atributo":"CAR","descricao":"Vênus · arte e afeto","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Cultivar conexão","instruction":"Escolha uma expressão criativa ou gesto de carinho consensual e registre uma reflexão.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"relacionamento","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-saturno","titulo":"O Senhor do Tempo","atributo":"SAB","descricao":"Saturno · disciplina e limites","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Revisar limites e compromissos","instruction":"Organize um compromisso, descarte uma obrigação dispensável ou planeje descanso.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"M"},{"type":"skill","id":"organizacao","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"s1-planet-sol","titulo":"A Coroa Solar","atributo":"CAR","descricao":"Sol · criatividade e celebração","tasks":[{"title":"Contemplar o símbolo","instruction":"Reflita sobre o tema simbólico do dia como prática cultural ou pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"SAB","difficulty":"F"},{"type":"skill","id":"simbolismo","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Reconhecer uma conquista","instruction":"Registre um aprendizado ou criação e celebre-o de maneira pessoal.","domain":"magic","materials":[],"effects":[{"type":"attribute","id":"CAR","difficulty":"M"},{"type":"skill","id":"escrita","difficulty":"M"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Mago","measurements":[],"references":""},{"id":"nutricao-composicao","titulo":"Alquimia III — Composição e variedade","atributo":"INT","descricao":"Educação alimentar sem contagem calórica nem metas de restrição.","tasks":[{"title":"Carboidratos, proteínas, gorduras e fibras","instruction":"Pesquise no Guia como diferentes alimentos contribuem para a alimentação. Compare arroz, feijão, peixe, frutas e verduras; explique por que a variedade importa.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar — Ministério da Saúde","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Análise de refeição amazônica","instruction":"Identifique os ingredientes de uma refeição habitual de vocês (por exemplo peixe, arroz, feijão, farinha e hortaliças). Classifique os grupos e discuta variedade, cultura e acesso.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Revisão: alimentação e rotina","instruction":"Explique por que comer não é só somar nutrientes; considere tempo, custo, companhia e cultura. Identifique uma possibilidade prática de tornar a alimentação mais variada, sem restringir porções.","domain":"study","materials":[{"type":"link","title":"Guia Alimentar","url":"https://bvsms.saude.gov.br/bvs/publicacoes/guia_alimentar_populacao_brasileira_2ed_atualizada.pdf"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"nutricao","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Nutrição","measurements":[],"references":""},{"id":"educacao-biomecanica","titulo":"Academia II — Biomecânica dos exercícios","atributo":"INT","descricao":"Estudo dos movimentos já conhecidos, com diagramas. Não exige execução.","tasks":[{"title":"Agachamento: joelhos e quadril","instruction":"Observe o agachamento livre demonstrado na referência. Identifique quadril, joelhos e tornozelos e explique o que acontece na descida e subida.","domain":"study","materials":[{"type":"link","title":"Agachamento livre — ACE","url":"https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/"},{"type":"youtube","videoId":"74M1nBk1r0U","title":"Agachamento livre — Dr. O’Donovan e Ella Boys (3:12)"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Flexão: ombro e cotovelo","instruction":"Observe a flexão convencional no chão. Identifique a flexão e extensão dos cotovelos e a função dos ombros.","domain":"study","materials":[{"type":"link","title":"Flexão no chão — ACE","url":"https://www.acefitness.org/resources/everyone/exercise-library/41/push-up/"},{"type":"youtube","videoId":"WDIpL0pjun0","title":"Flexão convencional — NASM"},{"type":"youtube","videoId":"JIXkf_i3kG0","title":"Flexão na parede — Cleveland Clinic (5:46)"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Abdominal: movimento do tronco","instruction":"Observe o abdominal convencional. Identifique a flexão do tronco e explique por que não se deve puxar a cabeça.","domain":"study","materials":[{"type":"link","title":"Abdominal — Mayo Clinic","url":"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/abdominal-crunch/vid-20084664"},{"type":"youtube","videoId":"shX_Ux6MxvI","title":"Abdominal tradicional — Joanna Soh"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Educação Física","measurements":[],"references":""},{"id":"educacao-impacto","titulo":"Academia III — Impacto, esforço e recuperação","atributo":"INT","descricao":"Estude polichinelos, pulos e como adaptar esforço; não execute saltos nesta missão.","tasks":[{"title":"Polichinelos e pulos: impacto","instruction":"Compare o polichinelo alternado sem salto com um polichinelo com salto; identifique o que muda no contato dos pés com o chão. Explique por que a prática com impacto requer adequação individual.","domain":"study","materials":[{"type":"diagram","title":"Polichinelo de baixo impacto","diagram":"step_jack"},{"type":"link","title":"Guia de Atividade Física","url":"https://www.gov.br/saude/pt-br/assuntos/saude-brasil/eu-quero-me-exercitar/documentos/pdf/guia_atividade_fisica_populacao_brasileira.pdf/@@download/file"},{"type":"youtube","videoId":"ttVmvj88Zwc","title":"Polichinelo — PureGym"},{"type":"youtube","videoId":"ApYcsiootU0","title":"Salto e aterrissagem — Children’s Hospital Colorado"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Respiração durante o esforço","instruction":"Leia a seção sobre respiração da AHA. Explique por que prender a respiração durante exercícios pode elevar a pressão arterial. Não faça um teste de esforço.","domain":"study","materials":[{"type":"link","title":"Atividade física e pressão — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false},{"title":"Recuperação e progressão","instruction":"Diferencie volume, intensidade e frequência. Explique por que não é necessário perseguir falha, recordes ou desconforto para registrar progresso.","domain":"study","materials":[{"type":"link","title":"Guia de Atividade Física","url":"https://www.gov.br/saude/pt-br/assuntos/saude-brasil/eu-quero-me-exercitar/documentos/pdf/guia_atividade_fisica_populacao_brasileira.pdf/@@download/file"},{"type":"link","title":"Atividade física e pressão — AHA","url":"https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/"}],"effects":[{"type":"attribute","id":"INT","difficulty":"F"},{"type":"skill","id":"educacao-fisica","difficulty":"F"}],"measurements":[],"sets":0,"reps":0,"shareTitle":false}],"school":"Educação Física","measurements":[],"references":""}];
const WALK_RECORD_MISSION={"id":"walk-distance","titulo":"Caminhada — Registro de distância","atributo":"CON","descricao":"Registre uma caminhada já realizada, na orla ou em outro percurso. A distância é apenas uma medição do que aconteceu: não há meta de quilômetros, ritmo ou tempo.","school":"Educação Física","tasks":[{"title":"Registrar caminhada realizada","instruction":"Informe a distância total realmente percorrida em quilômetros (por exemplo, 2,5 km). Use o seu registro ou uma estimativa razoável do percurso, sem inventar um valor. A tarefa não exige caminhar novamente.","domain":"physical","materials":[],"effects":[{"type":"attribute","id":"CON","difficulty":"M"},{"type":"skill","id":"aerobica","difficulty":"M"}],"measurements":["walking-distance"],"sets":0,"reps":0,"shareTitle":false}],"measurements":[]};
STARTER_MISSIONS.push(WALK_RECORD_MISSION);
const STARTER_CAMPAIGNS=[{"id":"s1-guerreiro","titulo":"O Caminho do Guerreiro","atributo":"FOR","tipo":"open","intervalo_dias":7,"descricao":"Agachamentos livres, flexões no chão, abdominais tradicionais, polichinelos, pulos e alongamentos variados. Movimentos na versão convencional, para prática quando liberado para este tipo de exercício. Não há meta obrigatória de intensidade, repetições ou saltos. Se pressão elevada ou sintomas ainda não foram avaliados, adie o treino até orientação profissional.","missions":["s1-treino-forca","s1-caminhada","s1-mobilidade-registro","core-base"],"measurements":[]},{"id":"s1-erudito","titulo":"Disciplina do Erudito","atributo":"INT","tipo":"open","intervalo_dias":2,"descricao":"Ciclo flexível de estudo, aplicação e revisão.","missions":["s1-capitulo","s1-exercicios","s1-revisao"],"measurements":[]},{"id":"s1-bardo","titulo":"O Ofício do Bardo","atributo":"CAR","tipo":"open","intervalo_dias":7,"descricao":"Prática artística recorrente; personalize os instrumentos e objetivos.","missions":["s1-guitarra","s1-canto","s1-teoria-musical","s1-compor"],"measurements":[]},{"id":"s1-guardiao","titulo":"O Cultivo do Lar","atributo":"SAB","tipo":"open","intervalo_dias":7,"descricao":"Ciclo doméstico e familiar sem obrigações relativas ao jogo.","missions":["s1-organizar","s1-refeicao","s1-familia","s1-semana"],"measurements":[]},{"id":"s1-mago","titulo":"A Disciplina do Mago","atributo":"SAB","tipo":"open","intervalo_dias":7,"descricao":"Exploração simbólica e contemplativa voluntária.","missions":["s1-meditacao","s1-diario-magico","s1-reflexao"],"measurements":[]},{"id":"s1-expedicao-mina","titulo":"Expedição à Mina","atributo":"SAB","tipo":"open","intervalo_dias":14,"descricao":"Modelo individual para o período de trabalho em escala 14×14. O intervalo conta após a conclusão do ciclo, não determina o embarque.","missions":["s1-semana","s1-capitulo","s1-recuperacao"],"measurements":[]},{"id":"s1-retorno-lar","titulo":"Retorno ao Lar","atributo":"CAR","tipo":"open","intervalo_dias":14,"descricao":"Modelo para a folga; personalize o ciclo conforme convivência, estudo e descanso.","missions":["s1-familia","s1-encontro","s1-organizar","s1-compor"],"measurements":[]},{"id":"s1-equilibrio","titulo":"A Trégua do Aventureiro","atributo":"CON","tipo":"open","intervalo_dias":3,"descricao":"Ciclo opcional de descanso e reflexão, sem metas de peso ou desempenho físico.","missions":["s1-recuperacao","s1-meditacao","s1-reflexao"],"measurements":[]},{"id":"s1-forja-hefesto","titulo":"A Forja de Hefesto","atributo":"INT","tipo":"closed","intervalo_dias":0,"descricao":"Do problema à solução testada e documentada.","missions":["s1-problema","s1-referencias","s1-prototipo","s1-teste-doc"],"measurements":[]},{"id":"s1-expedicao-arqueologica","titulo":"A Expedição Arqueológica","atributo":"INT","tipo":"closed","intervalo_dias":0,"descricao":"Trilha reutilizável de pesquisa arqueológica.","missions":["s1-arqueo-objeto","s1-arqueo-biblio","s1-arqueo-registro","s1-arqueo-sintese"],"measurements":[]},{"id":"s1-criacao-obra","titulo":"A Criação da Obra","atributo":"CAR","tipo":"closed","intervalo_dias":0,"descricao":"Da ideia musical original à versão registrada.","missions":["s1-compor","s1-arranjo","s1-ensaio-musical","s1-gravacao"],"measurements":[]},{"id":"s1-jornada-conhecimento","titulo":"A Jornada do Conhecimento","atributo":"INT","tipo":"closed","intervalo_dias":0,"descricao":"Trilha reutilizável para livros, cursos e disciplinas.","missions":["s1-capitulo","s1-exercicios","s1-revisao","s1-simulado"],"measurements":[]},{"id":"s1-ciclo-planetario","titulo":"O Ciclo Planetário","atributo":"SAB","tipo":"closed","intervalo_dias":0,"descricao":"Sete contemplações em sequência simbólica, da Lua ao Sol. Não é agendamento por dia fixo da semana.","missions":["s1-planet-lua","s1-planet-marte","s1-planet-mercurio","s1-planet-jupiter","s1-planet-venus","s1-planet-saturno","s1-planet-sol"],"measurements":[]},{"id":"s1-refugio","titulo":"A Construção do Refúgio","atributo":"DES","tipo":"closed","intervalo_dias":0,"descricao":"Pequeno projeto seguro de melhoria doméstica.","missions":["s1-semana","s1-projeto-domestico","s1-organizar"],"measurements":[]},{"id":"v2-nutricao","titulo":"Alquimia dos Alimentos — Fundamentos","atributo":"INT","tipo":"closed","intervalo_dias":0,"descricao":"Campanha fechada de aprendizagem. Aulas, demonstrações e exercícios de fixação, sem exigir atividade física ou alteração alimentar.","missions":["alimentos","rotulos","nutricao-composicao"],"measurements":[]},{"id":"v2-educacao-fisica","titulo":"Academia dos Heróis — Educação Física","atributo":"INT","tipo":"closed","intervalo_dias":0,"descricao":"Campanha fechada de aprendizagem. Aulas, demonstrações e exercícios de fixação, sem exigir atividade física ou alteração alimentar.","missions":["educacao-fisica","educacao-biomecanica","educacao-impacto"],"measurements":[]}];
// Biblioteca 1.0: produção real, sem aulas obrigatórias. Importação voluntária.
// Mantida em sincronia com docs/creative-production.json.
const CREATIVE_SKILLS=[
  [
    "producao-software",
    "Produção de Software",
    "Tecnologia",
    "INT",
    "",
    "Definição, coordenação e entrega de aplicações; não equivale a programação.",
    true
  ],
  [
    "arquitetura-software",
    "Arquitetura de Software",
    "Tecnologia",
    "INT",
    "producao-software",
    "Decisões sobre componentes, dados, integrações e trade-offs.",
    true
  ],
  [
    "design-interfaces",
    "Design de Interfaces",
    "Tecnologia",
    "INT",
    "producao-software",
    "Fluxos, composição visual e usabilidade de interfaces.",
    true
  ],
  [
    "qualidade-software",
    "Qualidade de Software",
    "Tecnologia",
    "INT",
    "producao-software",
    "Testes, critérios de aceite e investigação de defeitos.",
    true
  ],
  [
    "documentacao-software",
    "Documentação de Software",
    "Tecnologia",
    "INT",
    "producao-software",
    "Registro de decisões, instruções e mudanças.",
    true
  ],
  [
    "producao-ia",
    "Produção Assistida por IA",
    "Tecnologia",
    "INT",
    "producao-software",
    "Especificação, supervisão crítica e integração de resultados gerados por IA.",
    true
  ],
  [
    "producao-jogos",
    "Produção de Jogos",
    "Jogos",
    "INT",
    "",
    "Criação, planejamento e integração de jogos.",
    true
  ],
  [
    "game-design",
    "Game Design",
    "Jogos",
    "INT",
    "producao-jogos",
    "Regras, sistemas, balanceamento e experiência do jogador.",
    true
  ],
  [
    "level-design",
    "Level Design",
    "Jogos",
    "INT",
    "producao-jogos",
    "Mapas, fluxo espacial e desafios.",
    true
  ],
  [
    "design-personagens",
    "Design de Personagens",
    "Jogos",
    "CAR",
    "producao-jogos",
    "Concepção visual, função e personalidade de personagens.",
    true
  ],
  [
    "narrativa-jogos",
    "Narrativa de Jogos",
    "Jogos",
    "CAR",
    "producao-jogos",
    "Histórias, personagens, diálogos e escolhas.",
    true
  ],
  [
    "playtest",
    "Playtest",
    "Jogos",
    "INT",
    "producao-jogos",
    "Teste jogável e avaliação fundamentada da experiência.",
    true
  ],
  [
    "ilustracao",
    "Ilustração",
    "Arte",
    "DES",
    "desenho",
    "Composição e execução manual de imagens.",
    true
  ],
  [
    "conceito-visual",
    "Concepção Visual",
    "Arte",
    "CAR",
    "",
    "Pesquisa de linguagem visual e direção criativa; pode incluir IA.",
    true
  ]
];
const CREATIVE_MISSIONS=[
  {
    "id": "creative-feature",
    "school": "Produção de software",
    "titulo": "Software — Produzir uma funcionalidade",
    "descricao": "Conduza uma melhoria real em qualquer aplicação, com ou sem IA. Não é necessário escrever código.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Definir e produzir",
        "instruction": "Delimite a funcionalidade e o resultado esperado. Conduza a implementação ou integração na ferramenta que preferir.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "producao-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      },
      {
        "title": "Verificar a entrega",
        "instruction": "Experimente a funcionalidade no contexto real e registre o resultado ou próximo ajuste.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "qualidade-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-architecture",
    "school": "Produção de software",
    "titulo": "Software — Projetar arquitetura",
    "descricao": "Decida como partes de um sistema devem trabalhar juntas.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Desenhar a solução",
        "instruction": "Identifique componentes, fluxo de dados, dependências e alternativas. Registre as decisões e seus motivos.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "arquitetura-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-interface",
    "school": "Produção de software",
    "titulo": "Software — Redesenhar interface",
    "descricao": "Melhore uma tela, fluxo ou dashboard real.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Produzir e avaliar a interface",
        "instruction": "Crie ou revise a interface; verifique se a mudança facilita o objetivo do usuário, sem exigir ferramenta específica.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "design-interfaces",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-quality",
    "school": "Produção de software",
    "titulo": "Software — Testar e homologar",
    "descricao": "Valide uma entrega ou investigue um defeito.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Executar testes",
        "instruction": "Teste cenários relevantes, incluindo falhas quando aplicável. Registre evidências e pendências.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "qualidade-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-release",
    "school": "Produção de software",
    "titulo": "Software — Publicar uma versão",
    "descricao": "Entregue uma versão real, identificada e verificável.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Consolidar alterações",
        "instruction": "Identifique o escopo e a versão a entregar.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "producao-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      },
      {
        "title": "Validar",
        "instruction": "Execute os testes relevantes e avalie bloqueadores.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "qualidade-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      },
      {
        "title": "Publicar",
        "instruction": "Realize a implantação ou entrega e confirme o acesso ao resultado.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "producao-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      },
      {
        "title": "Atualizar documentação",
        "instruction": "Registre mudanças, instruções e limitações.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "documentacao-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-docs",
    "school": "Produção de software",
    "titulo": "Software — Documentar projeto",
    "descricao": "Registre conhecimento útil para manter ou usar um sistema.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Produzir documentação",
        "instruction": "Atualize um guia, diagrama, contrato, README ou registro de decisão que represente o sistema real.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "documentacao-software",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-ai",
    "school": "Produção de software",
    "titulo": "Software — Produzir com assistência de IA",
    "descricao": "Oriente a IA e avalie entregas reais. Esta missão não credita XP de Programação.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Produzir e validar uma entrega com IA",
        "instruction": "Especifique uma necessidade, acompanhe a geração, revise criticamente e integre ou rejeite o resultado com fundamento.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "producao-ia",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-code",
    "school": "Produção de software",
    "titulo": "Software — Praticar programação",
    "descricao": "Prática direta de escrever, alterar ou depurar código; distinta da coordenação de uma IA.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Programar diretamente",
        "instruction": "Implemente ou depure pessoalmente uma parte do código e rode um teste que comprove o comportamento.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "programacao",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-mechanic",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Desenvolver uma mecânica",
    "descricao": "Crie ou ajuste uma regra jogável em um jogo.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Prototipar e experimentar",
        "instruction": "Defina uma regra, produza um protótipo jogável e verifique seu efeito na experiência.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "game-design",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-map",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Construir um mapa",
    "descricao": "Produza uma área jogável, cenário ou fase.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Construir e percorrer",
        "instruction": "Crie o espaço, organize obstáculos e pontos de interesse, percorra o mapa e ajuste o fluxo.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "level-design",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-character",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Criar personagem",
    "descricao": "Crie um personagem original para um projeto de jogo.",
    "atributo": "CAR",
    "tasks": [
      {
        "title": "Definir e produzir o personagem",
        "instruction": "Estabeleça sua função, personalidade e linguagem visual; produza uma representação utilizável.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "CAR",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "design-personagens",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-story",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Escrever narrativa",
    "descricao": "Produza parte de uma história, diálogo ou missão narrativa.",
    "atributo": "CAR",
    "tasks": [
      {
        "title": "Escrever e revisar",
        "instruction": "Desenvolva uma cena ou conteúdo narrativo e confira coerência com o universo e a experiência do jogo.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "CAR",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "narrativa-jogos",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-playtest",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Realizar playtest",
    "descricao": "Teste uma versão jogável e obtenha aprendizados de design.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Jogar, observar e registrar",
        "instruction": "Jogue uma sequência relevante ou acompanhe alguém jogando; anote problemas e melhorias priorizadas.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "playtest",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-build",
    "school": "Desenvolvimento de jogos",
    "titulo": "Jogos — Integrar uma versão jogável",
    "descricao": "Coordene ativos, regras e conteúdo para entregar uma build.",
    "atributo": "INT",
    "tasks": [
      {
        "title": "Integrar e verificar uma build",
        "instruction": "Combine as partes necessárias e execute o jogo; identifique o que funciona e o que falta.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "INT",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "producao-jogos",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-sketch",
    "school": "Desenho e ilustração",
    "titulo": "Desenho — Produzir esboços",
    "descricao": "Pratique manualmente desenho, formas e composição.",
    "atributo": "DES",
    "tasks": [
      {
        "title": "Esboçar à mão ou com ferramentas digitais de desenho",
        "instruction": "Produza um ou mais esboços próprios. Explore formas, proporções ou gestos sem obrigação de acabamento.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "DES",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "desenho",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-illustration",
    "school": "Desenho e ilustração",
    "titulo": "Desenho — Criar uma ilustração",
    "descricao": "Produza uma imagem desenhada por você.",
    "atributo": "DES",
    "tasks": [
      {
        "title": "Construir a ilustração",
        "instruction": "Desenhe e desenvolva composição, forma, luz ou cor de uma ilustração própria.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "DES",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "ilustracao",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-concept",
    "school": "Desenho e ilustração",
    "titulo": "Arte — Desenvolver conceito visual",
    "descricao": "Defina uma direção visual, com ou sem ferramentas de IA.",
    "atributo": "CAR",
    "tasks": [
      {
        "title": "Explorar e selecionar uma proposta",
        "instruction": "Crie alternativas visuais e escolha uma direção fundamentada para um personagem, cenário, interface ou obra.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "CAR",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "conceito-visual",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  },
  {
    "id": "creative-finish",
    "school": "Desenho e ilustração",
    "titulo": "Desenho — Finalizar uma obra",
    "descricao": "Conclua uma obra que você desenhou, sem exigir publicação.",
    "atributo": "DES",
    "tasks": [
      {
        "title": "Refinar e finalizar",
        "instruction": "Revise a composição, faça os ajustes finais manualmente e guarde ou exporte a obra.",
        "domain": "",
        "materials": [],
        "effects": [
          {
            "type": "attribute",
            "id": "DES",
            "difficulty": "M"
          },
          {
            "type": "skill",
            "id": "ilustracao",
            "difficulty": "M"
          }
        ],
        "measurements": [],
        "sets": 0,
        "reps": 0,
        "shareTitle": false
      }
    ],
    "measurements": []
  }
];
const CREATIVE_CAMPAIGNS=[
  {
    "id": "creative-software-campaign",
    "titulo": "A Oficina do Arquiteto",
    "descricao": "Ciclo opcional: arquitetura, produção, homologação e publicação de software. Importe apenas quando tiver um projeto; as missões também funcionam separadamente.",
    "atributo": "INT",
    "tipo": "closed",
    "intervalo_dias": 0,
    "missions": [
      "creative-architecture",
      "creative-feature",
      "creative-release"
    ],
    "measurements": []
  },
  {
    "id": "creative-game-campaign",
    "titulo": "A Forja dos Mundos",
    "descricao": "Construa uma pequena versão jogável: mecânica, mapa, integração e playtest. Adapte a ordem ao seu projeto.",
    "atributo": "INT",
    "tipo": "closed",
    "intervalo_dias": 0,
    "missions": [
      "creative-mechanic",
      "creative-map",
      "creative-build",
      "creative-playtest"
    ],
    "measurements": []
  },
  {
    "id": "creative-art-campaign",
    "titulo": "O Ateliê do Artífice",
    "descricao": "Da direção visual à obra desenhada: conceito, esboços, ilustração e acabamento.",
    "atributo": "DES",
    "tipo": "closed",
    "intervalo_dias": 0,
    "missions": [
      "creative-concept",
      "creative-sketch",
      "creative-illustration",
      "creative-finish"
    ],
    "measurements": []
  }
];
STARTER_MISSIONS.push(...CREATIVE_MISSIONS);
STARTER_CAMPAIGNS.push(...CREATIVE_CAMPAIGNS);

// Migração aditiva, somente quando um modelo criativo é importado.
// Preserva habilidades e XP existentes, incluindo personalizações/arquivamentos.
function ensureCreativeSkills_(missions){
 const incoming=missions.filter(m=>CREATIVE_MISSIONS.some(x=>x.id===m.id));
 if(!incoming.length)return;
 const h=SEED.Habilidades[0],rows=[...SEED.Habilidades.slice(1),...CREATIVE_SKILLS];
 const defs=new Map(rows.map(r=>[r[0],Object.fromEntries(h.map((k,i)=>[k,r[i]]))]));
 const existing=new Map(table_('Habilidades').map(r=>[r.id,r])),needed=new Map();
 function requireSkill(id,direct=false){
  const old=existing.get(id);
  if(old){if(direct&&old.ativo!==true)throw Error('Restaure a habilidade arquivada: '+old.nome);return;}
  if(needed.has(id))return;
  const row=defs.get(id);if(!row)throw Error('Habilidade de produção indisponível: '+id);
  if(row.pai_id)requireSkill(row.pai_id);
  needed.set(id,row);
 }
 for(const m of incoming)for(const t of m.tasks)for(const e of t.effects)if(e.type==='skill')requireSkill(e.id,true);
 for(const row of needed.values())write_('Habilidades',row);
}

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
function installStarterMission_(c,email,m,cleaned){
 const id='starter:'+c.id+':'+m.id;
 if(by_('Missoes',id))return false;
 write_('Missoes',{id,owner:email,titulo:m.titulo,descricao:m.descricao,atributo:m.atributo,tarefas_json:JSON.stringify(cleaned||cleanTasks_(m.tasks,m.atributo)),medicoes_json:JSON.stringify(listMeasurements_(m.measurements||[])),referencias:m.references||'',ativo:true,atualizado_em:now_()});
 activityLog_(c,'mission',false,id);return true;
}
// Característica própria da caminhada; preserva Distância percorrida genérica e seus registros.
function ensureWalkDistance_(){
 const old=by_('Caracteristicas','walking-distance');
 if(old){
  if(old.ativo!==true)throw Error('Distância caminhada está arquivada. Restaure-a em Medições.');
  if(old.tipo!=='number'||String(old.unidade).trim().toLowerCase()!=='km')throw Error('A característica Distância caminhada precisa ser numérica e estar em km. Revise-a em Medições.');
  return old;
 }
 const row={id:'walking-distance',nome:'Distância caminhada',unidade:'km',tipo:'number',privacidade:'privado',ativo:true};write_('Caracteristicas',row);return row;
}
function installWalkRecord_(c,email){
 const id='starter:'+c.id+':'+WALK_RECORD_MISSION.id,existing=by_('Missoes',id);
 if(existing&&existing.owner!==email)throw Error('Missão indisponível.');
 if(existing&&!existing.ativo)throw Error('Caminhada arquivada. Restaure-a em Missões.');
 ensureWalkDistance_();
 if(existing)return false;
 const skills=table_('Habilidades').filter(x=>x.ativo===true).map(x=>x.id);
 const tasks=WALK_RECORD_MISSION.tasks.map(t=>({...t,effects:t.effects.filter(e=>e.type==='attribute'||skills.includes(e.id))}));
 return installStarterMission_(c,email,WALK_RECORD_MISSION,cleanTasks_(tasks,WALK_RECORD_MISSION.atributo));
}
// Atalho explícito: cria/reutiliza o modelo e uma sessão pendente, sem medir ou conceder XP.
function prepareWalkRecord(){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),id='starter:'+c.id+':'+WALK_RECORD_MISSION.id;
  installWalkRecord_(c,email);
  const m=owned_('Missoes',id,email),snap=missionSnapshot_(m);
  if(snap.tasks.length!==1||!snap.tasks[0].measurements.includes('walking-distance'))throw Error('O modelo de caminhada foi personalizado. Abra a missão na biblioteca para registrar suas tarefas.');
  const state=stateFor_(c);
  const pending=state.instances.find(r=>r.missao_id===id&&!r.campanha_id&&!state.done.has(r.id)&&new Date(r.disponivel_em)<=new Date()&&r.snapshot.tasks.length===1&&r.snapshot.tasks[0].measurements.includes('walking-distance'));
  if(pending)return {missionId:id,instanceId:pending.id,taskId:pending.snapshot.tasks[0].id};
  const instanceId=id_();instance_(instanceId,c,id,null,0,1,now_(),snap);
  return {missionId:id,instanceId,taskId:snap.tasks[0].id};
 });
}
function installStarter(ids){const email=auth_();return lock_(()=>{
 const c=requireChar_(email);
 if(!Array.isArray(ids)||!ids.length||ids.length>STARTER_MISSIONS.length||new Set(ids).size!==ids.length||ids.some(id=>!STARTER_MISSIONS.some(m=>m.id===id)))throw new Error('Seleção inválida.');
 const selected=STARTER_MISSIONS.filter(x=>ids.includes(x.id));
 ensureCreativeSkills_(selected.filter(m=>!by_('Missoes','starter:'+c.id+':'+m.id)));
 let n=0;for(const m of selected)if(m.id===WALK_RECORD_MISSION.id?installWalkRecord_(c,email):installStarterMission_(c,email,m))n++;return n;
 });}
function installStarterCampaign(id){const email=auth_();return lock_(()=>{
 const c=requireChar_(email),camp=STARTER_CAMPAIGNS.find(x=>x.id===id);
 if(!camp)throw new Error('Campanha de biblioteca inválida.');
 const cid='starter-campaign:'+c.id+':'+id;
 if(by_('Campanhas',cid))return false;
 const selected=camp.missions.map(mid=>STARTER_MISSIONS.find(x=>x.id===mid));
 if(selected.some(m=>!m))throw new Error('Modelo de missão indisponível.');
 for(const m of selected){const existing=by_('Missoes','starter:'+c.id+':'+m.id);if(existing&&(!existing.ativo||existing.owner!==email))throw new Error('Uma missão está arquivada ou indisponível. Restaure antes de importar.');}
 ensureCreativeSkills_(selected.filter(m=>!by_('Missoes','starter:'+c.id+':'+m.id)));
 const batch=camp.missions.map(mid=>{
  const m=STARTER_MISSIONS.find(x=>x.id===mid),existing=by_('Missoes','starter:'+c.id+':'+mid);
  if(!m)throw new Error('Modelo de missão indisponível.');
  if(existing&&(!existing.ativo||existing.owner!==email))throw new Error('Uma missão está arquivada ou indisponível. Restaure antes de importar.');
  return {m,existing,cleaned:existing?null:cleanTasks_(m.tasks,m.atributo)};
 });
 const measurements=listMeasurements_(camp.measurements||[]);
 for(const x of batch)if(!x.existing)installStarterMission_(c,email,x.m,x.cleaned);
 write_('Campanhas',{id:cid,owner:email,titulo:camp.titulo,descricao:camp.descricao,atributo:camp.atributo,tipo:camp.tipo,intervalo_dias:camp.intervalo_dias,missoes_json:JSON.stringify(camp.missions.map(mid=>'starter:'+c.id+':'+mid)),medicoes_json:JSON.stringify(measurements),ativo:true,atualizado_em:now_()});
 activityLog_(c,'campaign',false,cid);return true;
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
 let allEvents=eventRows_(c);if(cancellationMap_(allEvents).rows.has(r.id))throw Error('Missão cancelada.');let snap=JSON.parse(r.snapshot_json),ev=allEvents.filter(e=>e.instancia_id===r.id),count=ev.filter(e=>e.tipo==='task').length;if(count>=snap.tasks.length)return 'Já concluída';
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


// v0.6 — appointments are separate from XP and campaign unlocks.
SEED.Agendamentos=[['id','personagem_id','instancia_id','inicio','fim','agenda','popup','email_min','status','event_id','sync','mail_key','mail_status','atualizado_em']];
const PLAN_TZ='America/Sao_Paulo';
const PLAN_HANDLER='planningTick_';
const PLAN_URL='https://pedromaintenance.github.io/avatar-upgrade/app/';
function planningSheet_(){
 const ss=db_(),h=SEED.Agendamentos[0];let sh=ss.getSheetByName('Agendamentos');
 if(!sh)sh=ss.insertSheet('Agendamentos');
 if(!sh.getLastRow()){sh.getRange(1,1,1,h.length).setValues([h]);sh.setFrozenRows(1);sh.getRange(1,1,1,h.length).setFontWeight('bold').setBackground('#e7e9ed');}
 else if(sh.getRange(1,1,1,h.length).getValues()[0].join('|')!==h.join('|'))throw Error('Cabeçalhos incompatíveis: Agendamentos');
 return sh;
}
function planRows_(c){planningSheet_();return table_('Agendamentos').filter(r=>r.personagem_id===c.id);}
function planMinute_(v){if(v===''||v===null||v===undefined)return '';let n=Number(v);if(!Number.isInteger(n)||n<0||n>40320)throw Error('Antecedência: 0 a 40320 minutos (28 dias).');return n;}
function planDate_(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\.000Z$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString()!==v)throw Error('Data/hora inválida.');return v;}
function planPrefs_(){let p=PropertiesService.getUserProperties();return {emailEnabled:p.getProperty('plan_email_enabled')==='1'};}
function planningState_(c,st){return {rows:planRows_(c).map(p=>{let r=st.instances.find(x=>x.id===p.instancia_id)||st.cancelledInstances?.find(x=>x.id===p.instancia_id),cancelled=st.cancelled?.has(p.instancia_id)&&!st.done.has(p.instancia_id);return {...p,...(cancelled?{status:'cancelled',agenda:false,sync:p.status!=='cancelled'?'error':p.sync}:{}),title:r?.snapshot.title||'Missão indisponível',attribute:r?.snapshot.attribute||'',complete:st.done.has(p.instancia_id)};}),...planPrefs_()};}
function cancelledPlans_(c,ids){
 let sync='off';
 for(const p of planRows_(c).filter(x=>ids.has(x.instancia_id))){
  if(p.status!=='cancelled'||p.agenda){planUpdate_(p,{status:'cancelled',agenda:false,sync:p.event_id?'pending':'off'});}
  if(p.event_id)syncPlan_(p,null,false);
  if(p.sync==='error'||p.sync==='pending')sync='error';
 }
 return sync;
}
function planCalendar_(){
 const p=PropertiesService.getUserProperties();let id=p.getProperty('plan_calendar_id');
 if(!id){let cal=Calendar.Calendars.insert({summary:'AvatarUpgrade',timeZone:PLAN_TZ,description:'Compromissos pessoais do AvatarUpgrade'});id=cal.id;p.setProperty('plan_calendar_id',id);}
 return id;
}
function planMissing_(e){return /(?:\b404\b|\b410\b|not found|gone|resource has been deleted)/i.test(String(e?.message||e));}
function planUpdate_(r,patch){Object.assign(r,patch,{atualizado_em:now_()});write_('Agendamentos',r,r._row?r:undefined);SpreadsheetApp.flush();}
function planEventId_(){return 'a'+id_().replace(/-/g,'').toLowerCase();}
function planEventPayload_(p,inst,done){return {summary:(done?'✓ ':'')+inst.snapshot.title,description:'Missão do AvatarUpgrade. Abra o app: '+PLAN_URL,start:{dateTime:p.inicio,timeZone:PLAN_TZ},end:{dateTime:p.fim,timeZone:PLAN_TZ},visibility:'private',reminders:{useDefault:false,overrides:done||p.popup===''?[]:[{method:'popup',minutes:Number(p.popup)}]},extendedProperties:{private:{avatarPlan:p.id}}};}
// Persist ID before insert; retry an interrupted insert against the same ID.
// Patches/deletes only touch events carrying our appointment marker.
function syncPlan_(p,inst,done){
 if(!p.agenda&&!p.event_id){if(p.sync!=='off')planUpdate_(p,{sync:'off'});return;}
 try{
  let cal=planCalendar_(),event=null;
  if(p.event_id){try{event=Calendar.Events.get(cal,p.event_id);}catch(e){if(!planMissing_(e))throw e;}}
  if(event&&event.status!=='cancelled'&&event.extendedProperties?.private?.avatarPlan!==p.id)throw Error('Evento não pertence ao agendamento.');
  if(!p.agenda||p.status==='cancelled'){
   if(event&&event.status!=='cancelled'){try{Calendar.Events.remove(cal,p.event_id);}catch(e){if(!planMissing_(e))throw e;}}
   planUpdate_(p,{event_id:'',sync:'off'});return;
  }
  if(!inst)throw Error('Missão não localizada.');
  const payload=planEventPayload_(p,inst,done);
  if(event&&event.status!=='cancelled')Calendar.Events.patch(payload,cal,p.event_id);
  else{
   if(!p.event_id||event?.status==='cancelled')planUpdate_(p,{event_id:planEventId_(),sync:'pending'});
   Calendar.Events.insert({...payload,id:p.event_id},cal);
  }
  planUpdate_(p,{sync:done?'complete':'ok'});
 }catch(e){planUpdate_(p,{sync:'error'});console.warn('AvatarUpgrade: sincronização pendente.');}
}
function planMailKey_(p){return p.inicio+'|'+p.email_min;}
function savePlanning(input){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),st=stateFor_(c),rows=planRows_(c);
  const id=String(input.id||'');if(!/^p[a-z0-9-]{12,80}$/.test(id))throw Error('Identificador de agendamento inválido.');
  let old=rows.find(r=>r.id===id);if(!old&&by_('Agendamentos',id))throw Error('Agendamento indisponível.');
  if(old?.status==='cancelled')throw Error('Agendamento cancelado. Crie outro.');
  const inicio=planDate_(input.inicio),fim=planDate_(input.fim);
  if(Date.parse(fim)<=Date.parse(inicio)||Date.parse(fim)-Date.parse(inicio)>1440*60000)throw Error('Duração: de 1 minuto até 24 horas.');
  const email_min=planMinute_(input.email_min),agenda=input.agenda===true,popup=planMinute_(input.popup);
  if(agenda&&popup!==''&&popup<0)throw Error('Lembrete inválido.');
  let instanceId=old?.instancia_id||String(input.instanceId||'');
  let inst=st.instances.find(r=>r.id===instanceId);
  if(st.cancelled.has(instanceId))throw Error('Missão cancelada. Inicie uma nova execução.');
  if(old&&!inst)throw Error('Missão indisponível.');
  if(!old&&!inst&&input.missionId){
   const m=owned_('Missoes',String(input.missionId),email);if(!m.ativo)throw Error('Missão arquivada.');
   instanceId='plan:'+id;if(st.cancelled.has(instanceId))throw Error('Missão cancelada. Crie outro compromisso.');const existing=by_('Instancias',instanceId);if(existing&&existing.personagem_id!==c.id)throw Error('Missão indisponível.');
   instance_(instanceId,c,m.id,null,0,1,now_(),missionSnapshot_(m));inst={id:instanceId,snapshot:missionSnapshot_(m)};
  }
  if(!inst||st.done.has(instanceId))throw Error('Selecione uma missão pendente.');
  if(rows.some(r=>r.id!==id&&r.status!=='cancelled'&&r.instancia_id===instanceId))throw Error('Esta missão já tem agendamento. Edite o existente.');
  if(inst.disponivel_em&&Date.parse(inicio)<Date.parse(inst.disponivel_em)&&Date.parse(inst.disponivel_em)>Date.now())throw Error('Escolha um horário após a disponibilidade da missão.');
  const p={...old,id,personagem_id:c.id,instancia_id:instanceId,inicio,fim,agenda,popup,email_min,status:'active',event_id:old?.event_id||'',sync:old?.sync||'off',mail_key:old?.mail_key||'',mail_status:old?.mail_status||'',atualizado_em:now_()};
  if(planMailKey_(p)!==planMailKey_(old||{})){p.mail_key='';p.mail_status='';}
  const changed=!old||['inicio','fim','agenda','popup'].some(k=>p[k]!==old[k]);
  if(changed&&(p.agenda||p.event_id))p.sync='pending';
  write_('Agendamentos',p,old);SpreadsheetApp.flush();p._row=old?old._row:by_('Agendamentos',id)._row;
  if(['pending','error'].includes(p.sync))syncPlan_(p,inst,false);
  return {id,sync:p.sync};
 });
}
function cancelPlanning(id){
 const email=auth_();return lock_(()=>{let c=requireChar_(email),p=planRows_(c).find(x=>x.id===id);if(!p)throw Error('Agendamento indisponível.');
  planUpdate_(p,{status:'cancelled',agenda:false,sync:p.event_id?'pending':'off'});
  if(p.event_id)syncPlan_(p,null,false);return {sync:p.sync};
 });
}
function retryPlanning(){
 const email=auth_();return lock_(()=>{let c=requireChar_(email),st=stateFor_(c);cancelledPlans_(c,new Set(st.cancelledInstances.map(x=>x.id)));let rows=planRows_(c);for(let p of rows){let done=st.done.has(p.instancia_id);if(['pending','error'].includes(p.sync)||(p.agenda&&done&&p.sync!=='complete'))syncPlan_(p,st.instances.find(x=>x.id===p.instancia_id),done);}return true;});
}
function planningComplete_(c,inst){
 // XP already committed; external failures must not roll it back.
 try{for(let p of planRows_(c).filter(x=>x.instancia_id===inst.id&&x.status==='active'&&x.agenda)){planUpdate_(p,{sync:'pending'});syncPlan_(p,inst,true);}}catch(e){console.warn('AvatarUpgrade: atualização da agenda pendente.');}
}
function setPlanningEmail(enabled){
 const email=auth_();return lock_(()=>{requireChar_(email);
 const p=PropertiesService.getUserProperties(),triggers=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()===PLAN_HANDLER);
 if(enabled===true){if(!triggers.length)ScriptApp.newTrigger(PLAN_HANDLER).timeBased().everyMinutes(5).create();triggers.slice(1).forEach(t=>ScriptApp.deleteTrigger(t));p.setProperty('plan_email_enabled','1');}
 else{p.setProperty('plan_email_enabled','0');triggers.forEach(t=>ScriptApp.deleteTrigger(t));}
 return planPrefs_();
 });
}
function planEsc_(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function planEmail_(p,inst,email,events){
 const snap=inst.snapshot,title=String(snap.title).replace(/[\r\n]+/g,' ').slice(0,160),when=Utilities.formatDate(new Date(p.inicio),PLAN_TZ,'dd/MM HH:mm'),duration=Math.round((Date.parse(p.fim)-Date.parse(p.inicio))/60000);
 const done=new Set(events.filter(e=>e.instancia_id===inst.id&&e.tipo==='task').map(e=>e.alvo_id)),pending=snap.tasks.filter(t=>!done.has(t.id)),first=title+' — '+when+' ('+duration+' min).';
 const subject=title+' · '+when;
 const body=first+'\n\nAvatarUpgrade | Missão agendada\nAtributo: '+snap.attribute+'\n'+pending.length+' tarefa(s) pendente(s)\n'+pending.map(t=>'• '+t.title).join('\n')+'\n\nAbrir, reagendar ou pausar: '+PLAN_URL;
 const htmlBody='<div style="font:15px Arial,sans-serif;color:#222;max-width:560px;margin:auto"><p style="font-size:17px;font-weight:bold">'+planEsc_(first)+'</p><div style="background:#202b37;color:#f7df9a;padding:18px;border-radius:12px"><small>AVATARUPGRADE · MISSÃO AGENDADA</small><h2>'+planEsc_(title)+'</h2><p>'+planEsc_(when)+' · '+duration+' min · '+planEsc_(snap.attribute)+'</p></div><h3>'+pending.length+' tarefa(s) pendente(s)</h3><ul>'+pending.map(t=>'<li>'+planEsc_(t.title)+'</li>').join('')+'</ul><p><a style="background:#293b51;color:white;padding:12px 18px;border-radius:8px;text-decoration:none;display:inline-block" href="'+PLAN_URL+'">Abrir AvatarUpgrade</a></p><p style="color:#666">Se necessário, reagende ou pause a missão. O progresso permanece seu.</p></div>';
 return {to:email,subject,body,htmlBody,name:'AvatarUpgrade'};
}
function planEligible_(p,inst,st,now){
 if(!inst||p.status!=='active'||p.email_min===''||st.done.has(inst.id)||p.mail_key===planMailKey_(p))return false;
 let start=Date.parse(p.inicio),due=start-Number(p.email_min)*60000;
 if(now<due||now>=Date.parse(p.fim)||now-due>15*60000)return false;
 let a=inst.snapshot.campaign;
 if(a?.type==='closed'&&st.instances.some(x=>x.snapshot.campaign?.group===a.group&&x.ciclo===inst.ciclo&&x.ordem<inst.ordem&&!st.done.has(x.id)))return false;
 return true;
}

/* v1.2 — reusable calendar routines. Existing sheet headers remain unchanged. */
SEED.Rotinas=[['id','owner','kind','recipient','status','data','created']];
function routineSheet_(){
 const ss=db_(),h=SEED.Rotinas[0];let sh=ss.getSheetByName('Rotinas');if(!sh)sh=ss.insertSheet('Rotinas');
 if(!sh.getLastRow()){sh.getRange(1,1,1,h.length).setValues([h]);sh.setFrozenRows(1);}
 else if(sh.getRange(1,1,1,h.length).getValues()[0].join('|')!==h.join('|'))throw Error('Cabeçalhos incompatíveis: Rotinas');
 return sh;
}
function routineRows_(){routineSheet_();return table_('Rotinas');}
function routinePref_(p){
 p=p||{};const duration=p.duration===''||p.duration==null?'':Number(p.duration),time=String(p.time||'');
 if(duration!==''&&(!Number.isInteger(duration)||duration<1||duration>1440))throw Error('Duração de 1 a 1440 minutos.');
 if(time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Horário ideal inválido.');
 return {duration,time,...(p.agenda!==undefined?{agenda:p.agenda===true,popup:planMinute_(p.popup),email_min:planMinute_(p.email_min)}:{})};
}
function routineCampaignPrefs_(input,ids){
 const out={};for(const id of ids)if(input?.[id])out[id]=routinePref_(input[id]);return out;
}
function routineSavePref_(email,kind,id,data){
 const key='pref:'+kind+':'+id,old=routineRows_().find(r=>r.id===key&&r.owner===email);
 write_('Rotinas',{id:key,owner:email,kind:'pref',recipient:'',status:'active',data:JSON.stringify(data),created:now_()},old);
}
function routineNorm_(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function routinePreset_(camp,missions){
 if(routineNorm_(camp.titulo).trim()!=='exercicios diarios')return {};
 const out={};for(const m of missions){const n=routineNorm_(m.titulo);
 if(n.startsWith('mobilidade'))out[m.id]={duration:15,time:'18:00',agenda:true,popup:'',email_min:30};
 else if(n.startsWith('aerobica'))out[m.id]={duration:15,time:'18:15',agenda:true,popup:'',email_min:''};
 else if(n.startsWith('forca'))out[m.id]={duration:30,time:'18:30',agenda:true,popup:'',email_min:''};
 }return out;
}
function routineState_(email,c){
 const rows=routineRows_(),prefs={};for(const r of rows)if(r.kind==='pref'&&r.owner===email)prefs[r.id.slice(5)]=JSON.parse(r.data);
 const missions=table_('Missoes').filter(m=>m.owner===email),camps=table_('Campanhas').filter(m=>m.owner===email);
 for(const camp of camps){const key='campaign:'+camp.id,preset=routinePreset_(camp,missions.filter(m=>json_(camp.missoes_json).includes(m.id)));if(Object.keys(preset).length)prefs[key]={...preset,...(prefs[key]||{})};}
 const peers=new Map(socialPeers_(email).map(p=>[p.email,p.nome]));
 const invites=rows.filter(r=>r.kind==='invite'&&(r.owner===email||r.recipient===email)).map(r=>({id:r.id,incoming:r.recipient===email,peer:peers.get(r.recipient===email?r.owner:r.recipient)||'Companhia',status:r.status,created:r.created,...JSON.parse(r.data)}));
 return {prefs,invites};
}
function routineDate_(d){d=String(d||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!Number.isFinite(Date.parse(d))||new Date(d+'T00:00:00Z').toISOString().slice(0,10)!==d)throw Error('Data inválida.');return d;}
function routineShift_(d,n){return new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);}
function routineLocal_(iso){return new Date(Date.parse(iso)-3*3600000).toISOString().slice(0,16);}
function routineIso_(d,time){return planDate_(new Date(d+'T'+time+':00-03:00').toISOString());}
function routineRepeat_(unit){if(!['day','week','month'].includes(unit))throw Error('Recorrência inválida.');return unit;}
function routineCount_(n,max){n=Number(n);if(!Number.isInteger(n)||n<1||n>max)throw Error('Quantidade de repetições: 1 a '+max+'.');return n;}
function routineStep_(date,unit,n){
 if(unit!=='month')return routineShift_(date,n*(unit==='week'?7:1));
 const d=new Date(date.slice(0,7)+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+n);
 const month=d.toISOString().slice(0,7),day=Number(date.slice(8)),last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
 return month+'-'+String(Math.min(day,last)).padStart(2,'0');
}
function routineId_(input){const id=String(input.requestId||'');if(!/^p[a-z0-9-]{12,80}$/.test(id))throw Error('Identificador de rotina inválido.');return id;}
function routineDefinition_(m){return {id:m.id,titulo:m.titulo,descricao:m.descricao,atributo:m.atributo,tarefas_json:m.tarefas_json,medicoes_json:m.medicoes_json,referencias:m.referencias,ativo:true};}
function routinePack_(email,c,from,to,onlyId=''){
 from=routineDate_(from);to=routineDate_(to);if(to<=from||Date.parse(to)-Date.parse(from)>32*86400000)throw Error('Selecione até um mês.');
 const st=stateFor_(c),instances=new Map([...st.instances,...st.cancelledInstances].map(r=>[r.id,r])),missions={},campaigns={},prefs=routineState_(email,c).prefs;
 const allM=new Map(table_('Missoes').filter(m=>m.owner===email).map(m=>[m.id,m])),allC=new Map(table_('Campanhas').filter(m=>m.owner===email).map(m=>[m.id,m]));
 const takeMission=(id,snap)=>{if(missions[id])return;const m=allM.get(id);if(m)missions[id]=routineDefinition_(m);
 else if(snap)missions[id]={id,titulo:snap.title,descricao:snap.description||'',atributo:snap.attribute,tarefas_json:JSON.stringify(snap.tasks),medicoes_json:JSON.stringify(snap.measurements||[]),referencias:snap.references||'',ativo:true};else throw Error('Modelo de missão indisponível.');};
 const items=[];
 for(const p of planRows_(c)){if(p.status==='cancelled'||(onlyId&&p.id!==onlyId))continue;const start=routineLocal_(p.inicio);if(start.slice(0,10)<from||start.slice(0,10)>=to)continue;
  const r=instances.get(p.instancia_id);if(!r||r.cancelled_em)continue;
  takeMission(r.missao_id,r.snapshot);const camp=r.snapshot.campaign,def=camp&&allC.get(camp.id);
  if(def&&!campaigns[def.id]){const ids=json_(def.missoes_json);ids.forEach(id=>takeMission(id,camp.batch?.find(x=>x.id===id)?.snapshot));
   campaigns[def.id]={id:def.id,titulo:def.titulo,descricao:def.descricao,atributo:def.atributo,tipo:def.tipo,intervalo_dias:def.intervalo_dias,missoes_json:def.missoes_json,medicoes_json:def.medicoes_json,ativo:true};}
  items.push({missionId:r.missao_id,campaignId:def?.id||'',group:camp&&def?camp.group:'',order:r.ordem||0,start,duration:Math.round((Date.parse(p.fim)-Date.parse(p.inicio))/60000),agenda:p.agenda===true,popup:p.popup,email_min:p.email_min});
 }
 if(!items.length)throw Error('Nenhum compromisso neste período.');
 const selectedPrefs=Object.fromEntries(Object.entries(prefs).filter(([key])=>key.startsWith('mission:')?Object.prototype.hasOwnProperty.call(missions,key.slice(8)):key.startsWith('campaign:')&&Object.prototype.hasOwnProperty.call(campaigns,key.slice(9))));
 return {from,to,missions,campaigns,prefs:selectedPrefs,items:items.sort((a,b)=>a.start.localeCompare(b.start))};
}
function routineImport_(email,c,pack){
 const mapM={},mapC={},allM=table_('Missoes'),allC=table_('Campanhas');
 for(const m of Object.values(pack.missions)){const id='shared:'+c.id+':'+m.id;mapM[m.id]=id;const old=allM.find(x=>x.id===id);
  if(!old){const tasks=json_(m.tarefas_json).map(t=>({...t,shareTitle:false}));write_('Missoes',{...m,id,owner:email,tarefas_json:JSON.stringify(tasks),atualizado_em:now_()});const p=pack.prefs['mission:'+m.id];if(p)routineSavePref_(email,'mission',id,routinePref_(p));}
  else if(old.owner!==email)throw Error('Modelo indisponível.');
 }
 for(const ca of Object.values(pack.campaigns)){const id='shared:'+c.id+':'+ca.id;mapC[ca.id]=id;const old=allC.find(x=>x.id===id);
  if(!old){const members=json_(ca.missoes_json).map(mid=>mapM[mid]);write_('Campanhas',{...ca,id,owner:email,missoes_json:JSON.stringify(members),atualizado_em:now_()});const p=pack.prefs['campaign:'+ca.id];if(p)routineSavePref_(email,'campaign',id,Object.fromEntries(Object.entries(p).filter(([mid])=>mapM[mid]).map(([mid,v])=>[mapM[mid],routinePref_(v)])));}
  else if(old.owner!==email)throw Error('Campanha indisponível.');
 }
 return {mapM,mapC};
}
function routineSchedule_(email,c,pack,input,mappings=null){
 const request=routineId_(input),target=routineDate_(input.target),unit=routineRepeat_(input.unit||'day'),every=routineCount_(input.every||1,365),count=routineCount_(input.count||1,120);
 if(pack.items.length*count>120)throw Error('Até 120 compromissos por operação. Reduza o número de repetições.');
 const maps=mappings||{mapM:Object.fromEntries(Object.keys(pack.missions).map(id=>[id,id])),mapC:Object.fromEntries(Object.keys(pack.campaigns).map(id=>[id,id]))};
 const models=new Map(table_('Missoes').filter(m=>m.owner===email).map(m=>[m.id,m])),camps=new Map(table_('Campanhas').filter(m=>m.owner===email).map(m=>[m.id,m]));
 const st=stateFor_(c),instById=new Map([...st.instances,...st.cancelledInstances].map(r=>[r.id,r])),plans=planRows_(c),allPlanIds=new Set(table_('Agendamentos').map(p=>p.id));
 let created=0,skipped=0,conflicts=0,pending=0;const work=[];
 for(let k=0;k<count;k++){
  const anchor=routineStep_(target,unit,k*every),groupMap=new Map();
  for(let i=0;i<pack.items.length;i++){const q=pack.items[i],offset=Math.round((Date.parse(q.start.slice(0,10))-Date.parse(pack.from))/86400000),day=routineShift_(anchor,offset);
   if(input.period==='month'&&day.slice(0,7)!==anchor.slice(0,7)){skipped++;continue;}
   const mid=maps.mapM[q.missionId],cid=maps.mapC[q.campaignId],m=models.get(mid),camp=camps.get(cid);
   if(!m)throw Error('Modelo indisponível: '+q.missionId);
   const inicio=routineIso_(day,q.start.slice(11)),duration=routineCount_(q.duration,1440),fim=new Date(Date.parse(inicio)+duration*60000).toISOString(),id=request+'-'+k+'-'+i,instId='routine:'+id;
   if(allPlanIds.has(id)){const existing=plans.find(p=>p.id===id);if(!existing)throw Error('Identificador de rotina indisponível.');skipped++;continue;}
   if(plans.some(p=>p.status!=='cancelled'&&p.inicio===inicio&&instById.get(p.instancia_id)?.missao_id===mid)){skipped++;continue;}
   if(plans.some(p=>p.status!=='cancelled'&&p.inicio<fim&&p.fim>inicio))conflicts++;
   let cfg=null;
   if(camp&&q.group){
    if(!groupMap.has(q.group)){
     const group='routine:'+request+':'+k+':'+pack.items.findIndex(x=>x.group===q.group),selected=pack.items.filter(x=>x.group===q.group),ids=json_(camp.missoes_json),batch=selected.map(x=>{let mm=models.get(maps.mapM[x.missionId]);return {id:mm.id,snapshot:missionSnapshot_(mm)};});
     cfg={id:camp.id,title:camp.titulo,type:camp.tipo,interval:camp.intervalo_dias,measurements:json_(camp.medicoes_json),group,batch,calendarManaged:true,partial:ids.length!==batch.length};
     groupMap.set(q.group,cfg);
    }else cfg=groupMap.get(q.group);
   }
   const snap={...missionSnapshot_(m),...(cfg?{campaign:cfg}:{})};if(JSON.stringify(snap).length>45000)throw Error('Campanha longa demais. Divida em campanhas menores.');
   const due=routineIso_(day,'00:00'),agenda=q.agenda===true,popup=planMinute_(q.popup),email_min=planMinute_(q.email_min);
   const p={id,personagem_id:c.id,instancia_id:instId,inicio,fim,agenda,popup,email_min,status:'active',event_id:'',sync:agenda?'pending':'off',mail_key:'',mail_status:'',atualizado_em:now_()};
   const inst={id:instId,personagem_id:c.id,missao_id:mid,campanha_id:cfg?.id||'',ordem:q.order,ciclo:1,disponivel_em:due,snapshot:snap};
   work.push({p,inst,cfg});plans.push(p);instById.set(instId,inst);allPlanIds.add(id);
  }
 }
 for(const {cfg} of work)if(cfg&&work.filter(w=>w.cfg===cfg).length!==cfg.batch.length)cfg.partial=true;
 // Validation is complete before any appointment is created. Stable IDs make retries safe.
 for(const {p,inst,cfg} of work){instance_(inst.id,c,inst.missao_id,cfg,inst.ordem,1,inst.disponivel_em,inst.snapshot);write_('Agendamentos',p);created++;}
 SpreadsheetApp.flush();const saved=new Map(planRows_(c).map(p=>[p.id,p]));let syncCount=0;
 for(const {p,inst} of work)if(p.agenda){const row=saved.get(p.id);if(syncCount++<40)syncPlan_(row,inst,false);if(row.sync!=='ok')pending++;}
 return {created,skipped,conflicts,pending,sync:pending?'error':'ok'};
}
function replicateRoutine(input){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),pack=routinePack_(email,c,input.from,input.to,input.onlyId);return routineSchedule_(email,c,pack,input);});
}
function scheduleMissionRoutine(input){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),m=owned_('Missoes',input.missionId,email);if(!m.ativo)throw Error('Missão arquivada.');
  const p=routinePref_(input.schedule),from=routineDate_(input.target);if(!p.time||!p.duration)throw Error('Informe horário e duração.');
  return routineSchedule_(email,c,{from,to:routineShift_(from,1),items:[{missionId:m.id,start:from+'T'+p.time,duration:p.duration,agenda:p.agenda,popup:p.popup,email_min:p.email_min,order:0}],missions:{[m.id]:routineDefinition_(m)},campaigns:{}},input);
 });
}
function scheduleCampaign(input){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),camp=owned_('Campanhas',input.campaignId,email);if(!camp.ativo)throw Error('Campanha arquivada.');
  const ids=json_(camp.missoes_json),ms=ids.map(id=>owned_('Missoes',id,email));if(ms.some(m=>!m.ativo))throw Error('Missão arquivada.');const pref=routineCampaignPrefs_(input.schedules,ids);
  const from=routineDate_(input.target),items=ids.map((id,order)=>{const p=pref[id];if(!p||!p.time||!p.duration)throw Error('Configure todas as missões.');return {missionId:id,campaignId:camp.id,group:camp.id,order,start:from+'T'+p.time,duration:p.duration,agenda:p.agenda===true,popup:p.popup??'',email_min:p.email_min??''};});
  const sorted=items.slice().sort((a,b)=>a.start.localeCompare(b.start));for(let i=1;i<sorted.length;i++)if(Date.parse(sorted[i-1].start+':00Z')+sorted[i-1].duration*60000>Date.parse(sorted[i].start+':00Z'))throw Error('As missões da campanha têm horários sobrepostos.');
  if(camp.tipo==='closed'&&items.some((x,i)=>i&&x.start<items[i-1].start))throw Error('A campanha fechada precisa seguir a ordem das missões.');
  const pack={from,to:routineShift_(from,1),items,missions:Object.fromEntries(ms.map(m=>[m.id,routineDefinition_(m)])),campaigns:{[camp.id]:camp}};
  const result=routineSchedule_(email,c,pack,input);routineSavePref_(email,'campaign',camp.id,pref);return result;
 });
}
function inviteRoutine(input){
 const email=auth_();let notify;
 const result=lock_(()=>{
  const c=requireChar_(email),peer=socialPeers_(email).find(p=>p.id===input.recipient);if(!peer)throw Error('Companhia indisponível.');
  const id='invite:'+routineId_(input),rows=routineRows_();const old=rows.find(r=>r.id===id);if(old){if(old.owner!==email||old.recipient!==peer.email)throw Error('Convite indisponível.');return {id};}
  const pack=routinePack_(email,c,input.from,input.to,input.onlyId),unit=routineRepeat_(input.unit||'day'),period=routineRepeat_(input.period||unit),count=routineCount_(input.count||1,120),every=routineCount_(input.every||1,365),target=routineDate_(input.target);
  if(pack.items.length*count>120)throw Error('Até 120 compromissos por convite.');
  const raw=JSON.stringify(pack),chunks=Math.ceil(raw.length/25000);if(chunks>80)throw Error('Rotina grande demais; compartilhe períodos menores.');
  for(let i=0;i<chunks;i++){const key=id+':'+i,existing=rows.find(r=>r.id===key);if(existing&&existing.owner!==email)throw Error('Convite indisponível.');write_('Rotinas',{id:key,owner:email,kind:'chunk',recipient:peer.email,status:'active',data:raw.slice(i*25000,(i+1)*25000),created:now_()},existing);}
  write_('Rotinas',{id,owner:email,kind:'invite',recipient:peer.email,status:'pending',data:JSON.stringify({from:pack.from,to:pack.to,target,unit,period,count,every,items:pack.items.length,titles:[...new Set(pack.items.map(x=>pack.missions[x.missionId].titulo))].slice(0,40),chunks}),created:now_()});
  notify={c,peer};return {id};
 });
 if(notify)socialNotify_(notify.c,notify.peer,'routine');return result;
}
function respondRoutine(input){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),rows=routineRows_(),r=rows.find(x=>x.id===input.id&&x.kind==='invite'&&x.recipient===email);if(!r||!socialPeers_(email).some(p=>p.email===r.owner))throw Error('Convite indisponível.');
  if(r.status!=='pending')return {status:r.status};
  if(input.accept!==true){write_('Rotinas',{...r,status:'declined'},r);return {status:'declined'};}
  const cfg=JSON.parse(r.data),parts=Array.from({length:cfg.chunks},(_,i)=>rows.find(x=>x.id===r.id+':'+i&&x.owner===r.owner&&x.recipient===email)?.data);if(parts.some(x=>typeof x!=='string'))throw Error('Convite incompleto.');
  const pack=JSON.parse(parts.join('')),target=routineDate_(input.target||cfg.target),maps=routineImport_(email,c,pack);
  const result=routineSchedule_(email,c,pack,{...cfg,target,requestId:'p'+r.id.slice(8)+'-'+c.id.replace(/[^a-z0-9-]/gi,'').toLowerCase()},maps);
  write_('Rotinas',{...r,status:'accepted'},r);return {...result,status:'accepted'};
 });
}

function planningTick_(){
 // Installable triggers run as their creator; never accept a recipient from the client.
 let email=Session.getEffectiveUser().getEmail().toLowerCase(),allow=(PropertiesService.getScriptProperties().getProperty('ALLOWED_EMAILS')||'').toLowerCase().split(',').map(x=>x.trim());
 if(!email||!allow.includes(email)||!planPrefs_().emailEnabled)return;
 return lock_(()=>{let c=char_(email);if(!c)return;let rows=planRows_(c),now=Date.now();
 const relevant=rows.filter(p=>['pending','error'].includes(p.sync)||(p.status==='active'&&p.email_min!==''&&p.mail_key!==planMailKey_(p)&&now>=Date.parse(p.inicio)-Number(p.email_min)*60000&&now<Date.parse(p.fim)&&now-(Date.parse(p.inicio)-Number(p.email_min)*60000)<=15*60000));
 if(!relevant.length)return;
 const st=stateFor_(c);cancelledPlans_(c,new Set(st.cancelledInstances.map(x=>x.id)));
 let quota=MailApp.getRemainingDailyQuota();const relevantIds=new Set(relevant.map(p=>p.id));rows=planRows_(c).filter(p=>relevantIds.has(p.id));
 for(let p of rows){let inst=st.instances.find(x=>x.id===p.instancia_id),done=st.done.has(p.instancia_id);
  if(['pending','error'].includes(p.sync)||(p.agenda&&done&&p.sync!=='complete'))syncPlan_(p,inst,done);
  if(quota<=0||!planEligible_(p,inst,st,now))continue;
  // Claim before the external send. Ambiguous failures are not retried automatically.
  planUpdate_(p,{mail_key:planMailKey_(p),mail_status:'sending'});quota--;
  try{MailApp.sendEmail(planEmail_(p,inst,email,st.events));planUpdate_(p,{mail_status:'sent'});}catch(e){planUpdate_(p,{mail_status:'error'});}
 }
 });
}


/* v1.3 — Companhia, conquistas e caminhos. No XP is awarded by this layer. */
SEED.ProgressaoRPG=[['personagem_id','dados_json']];
const RPG_CLASSES=[
 ['warrior','Guerreiro','FOR','','',0,'Força e domínio das técnicas.'],
 ['wanderer','Explorador','DES','','',0,'Mobilidade, exploração e prática.'],
 ['guardian','Guardião','CON','','',0,'Constância e cuidado.'],
 ['scholar','Erudito','INT','','',0,'Conhecimento e raciocínio.'],
 ['mage','Mago','SAB','','',0,'Reflexão, criatividade simbólica e magia.'],
 ['envoy','Emissário','CAR','','',0,'Comunicação e vínculos.'],
 ['artisan','Artífice','INT','','',0,'Criação de sistemas, ferramentas e obras.'],
 ['champion','Campeão','FOR','warrior','FOR',3,'Aprofundamento em força.'],
 ['vanguard','Vanguarda','FOR','warrior','FOR',5,'Domínio avançado da força.'],
 ['scout','Batedor','DES','wanderer','DES',3,'Domínio de destreza.'],
 ['ranger','Patrulheiro','DES','wanderer','DES',5,'Exploração avançada.'],
 ['sentinel','Sentinela','CON','guardian','CON',3,'Constância desenvolvida.'],
 ['warden','Protetor','CON','guardian','CON',5,'Caminho avançado do guardião.'],
 ['researcher','Pesquisador','INT','scholar','INT',3,'Aprendizagem aprofundada.'],
 ['sage','Sábio','INT','scholar','INT',5,'Conhecimento avançado.'],
 ['illusionist','Ilusionista','SAB','mage','SAB',3,'Caminho da imaginação.'],
 ['chaosmage','Mago do Caos','SAB','mage','SAB',5,'Domínio simbólico avançado.'],
 ['diplomat','Diplomata','CAR','envoy','CAR',3,'Comunicação desenvolvida.'],
 ['herald','Arauto','CAR','envoy','CAR',5,'Expressão avançada.'],
 ['maker','Forjador','INT','artisan','INT',3,'Produção e construção de projetos.'],
 ['architect','Arquiteto','INT','artisan','INT',5,'Arquitetura de soluções.']
];
const RPG_BADGES=[
 ['first','Primeiro Passo','missions',1,'Comum','Conclua sua primeira missão','SAB'],
 ['missions10','Aventureiro','missions',10,'Incomum','Conclua 10 missões','DES'],
 ['missions50','Veterano','missions',50,'Rara','Conclua 50 missões','FOR'],
 ['missions100','Lenda em Construção','missions',100,'Épica','Conclua 100 missões','FOR'],
 ['missions500','Crônica Viva','missions',500,'Lendária','Conclua 500 missões','SAB'],
 ['tasks25','Passo a Passo','tasks',25,'Comum','Realize 25 tarefas','DES'],
 ['tasks100','Mãos à Obra','tasks',100,'Incomum','Realize 100 tarefas','FOR'],
 ['tasks500','Obra Monumental','tasks',500,'Épica','Realize 500 tarefas','FOR'],
 ['days7','Disciplina','days',7,'Comum','Registre atividades em 7 dias distintos','CON'],
 ['days30','Constância','days',30,'Rara','Registre atividades em 30 dias distintos','CON'],
 ['days100','Jornada Longa','days',100,'Épica','Registre atividades em 100 dias distintos','CON'],
 ['skills5','Curiosidade','skills',5,'Comum','Desenvolva 5 habilidades','INT'],
 ['skills20','Polímata','skills',20,'Rara','Desenvolva 20 habilidades','INT'],
 ['skills50','Enciclopédia Viva','skills',50,'Lendária','Desenvolva 50 habilidades','INT'],
 ['camp1','Obra-Prima','campaigns',1,'Incomum','Conclua uma campanha','INT'],
 ['camp10','Construtor de Mundos','campaigns',10,'Épica','Conclua 10 campanhas','INT'],
 ['study25','Erudito','study',25,'Incomum','Realize 25 tarefas de estudo','INT'],
 ['magic25','Aprendiz Arcano','magic',25,'Incomum','Realize 25 tarefas de magia','SAB'],
 ['magic100','Mestre Arcano','magic',100,'Épica','Realize 100 tarefas de magia','SAB'],
 ['resume','Perseverança','resumed',1,'Incomum','Retome e conclua uma missão pausada','CON'],
 ['level5','Despertar','level',5,'Incomum','Alcance o nível geral 5','DES'],
 ['level10','Ascensão','level',10,'Rara','Alcance o nível geral 10','FOR'],
 ['level20','Transcendência','level',20,'Lendária','Alcance o nível geral 20','SAB'],
 ['balance','Seis Caminhos','attributes',6,'Rara','Desenvolva todos os seis atributos','CAR'],
 ['missions25','Cartógrafo da Jornada','missions',25,'Incomum','Conclua 25 missões','DES'],
 ['missions250','Nome na História','missions',250,'Épica','Conclua 250 missões','SAB'],
 ['tasks1000','Mil Pequenos Passos','tasks',1000,'Lendária','Realize 1.000 tarefas','FOR'],
 ['level15','Horizonte Aberto','level',15,'Épica','Alcance o nível geral 15','SAB'],
 ['days3','Ritual de Partida','days',3,'Comum','Registre atividades em 3 dias distintos','CON'],
 ['days60','Caminho Constante','days',60,'Rara','Registre atividades em 60 dias distintos','CON'],
 ['days365','Ano de Jornada','days',365,'Lendária','Registre atividades em 365 dias distintos','CON'],
 ['resume5','Recomeços','resumed',5,'Rara','Conclua 5 missões que você havia pausado','CON'],
 ['study5','Aprendiz','study',5,'Comum','Realize 5 tarefas de estudo','INT'],
 ['study100','Bibliotecário','study',100,'Rara','Realize 100 tarefas de estudo','INT'],
 ['study250','Arquivista','study',250,'Épica','Realize 250 tarefas de estudo','INT'],
 ['skills10','Multipotencial','skills',10,'Incomum','Desenvolva 10 habilidades','INT'],
 ['software5','Primeira Forja','software',5,'Comum','Realize 5 tarefas com efeitos em habilidades de produção de software','INT'],
 ['software25','Hefesto','software',25,'Rara','Realize 25 tarefas com efeitos em habilidades de produção de software','INT'],
 ['software100','Arquiteto de Sistemas','software',100,'Épica','Realize 100 tarefas com efeitos em habilidades de produção de software','INT'],
 ['games5','Criador de Mundos','games',5,'Comum','Realize 5 tarefas com efeitos em habilidades de jogos','INT'],
 ['games25','Senhor dos Mundos','games',25,'Rara','Realize 25 tarefas com efeitos em habilidades de jogos','INT'],
 ['games100','Cosmogonia','games',100,'Épica','Realize 100 tarefas com efeitos em habilidades de jogos','INT'],
 ['art5','Primeiro Traço','art',5,'Comum','Realize 5 tarefas com efeitos em habilidades de arte','DES'],
 ['art25','Oficina das Artes','art',25,'Rara','Realize 25 tarefas com efeitos em habilidades de arte','DES'],
 ['art100','Mestre das Artes','art',100,'Épica','Realize 100 tarefas com efeitos em habilidades de arte','CAR'],
 ['magic5','Centelha','magic',5,'Comum','Realize 5 tarefas de magia','SAB'],
 ['magic250','Grimório Vivo','magic',250,'Lendária','Realize 250 tarefas de magia','SAB'],
 ['attr3','Três Caminhos','attributes',3,'Comum','Desenvolva ao menos 3 atributos','CAR'],
 ['balance2','Harmonia','attrLevel2',6,'Épica','Alcance nível 2 em todos os seis atributos','CAR'],
 ['challenge1','Chamado da Companhia','challenges',1,'Comum','Conclua um desafio recebido','CAR'],
 ['challenge5','Laços de Aventura','challenges',5,'Rara','Conclua 5 desafios recebidos','CAR'],
 ['challenge20','Companheiro Lendário','challenges',20,'Épica','Conclua 20 desafios recebidos','CAR'],
 ['plan5','Senhor da Agenda','scheduled',5,'Comum','Conclua 5 missões com agendamento','DES'],
 ['plan25','Guardião do Tempo','scheduled',25,'Rara','Conclua 25 missões com agendamento','DES'],
 ['plan100','Cronomante','scheduled',100,'Épica','Conclua 100 missões com agendamento','SAB'],
 ['camp3','Arquiteto de Jornadas','campaigns',3,'Rara','Conclua 3 campanhas','INT'],
 ['mystery-01','Três Forges','creativeTrio',3,'Épica','Realize tarefas nas três áreas: software, jogos e arte','INT'],
 ['mystery-02','O Retorno do Viajante','resumed',10,'Lendária','Conclua 10 missões que você havia pausado','CON'],
 ['mystery-03','Alquimia do Tempo','scheduled',50,'Épica','Conclua 50 missões com agendamento','SAB']
];

const RPG_COLLECTIONS=[
 {id:'journey',name:'Crônica do Aventureiro',icon:'FOR',description:'Missões, tarefas e níveis do personagem.',keys:['missions','tasks','level'],seal:'Cronista Lendário'},
 {id:'discipline',name:'Ritual da Constância',icon:'CON',description:'Dias de atividade e recomeços, sem exigir dias consecutivos.',keys:['days','resumed'],seal:'Guardião da Constância'},
 {id:'knowledge',name:'Biblioteca dos Eruditos',icon:'INT',description:'Estudo e diversidade de habilidades.',keys:['study','skills'],seal:'Guardião da Biblioteca'},
 {id:'forge',name:'Forja dos Criadores',icon:'INT',description:'Software, jogos e artes; cada tarefa conta uma vez por área.',keys:['software','games','art','creativeTrio'],seal:'Mestre das Três Forjas'},
 {id:'arcane',name:'Grimório Arcano',icon:'SAB',description:'Práticas e tarefas de magia registradas.',keys:['magic'],seal:'Arquimago'},
 {id:'balance',name:'Os Seis Caminhos',icon:'CAR',description:'Desenvolvimento equilibrado dos atributos.',keys:['attributes','attrLevel2'],seal:'Harmonia dos Seis'},
 {id:'company',name:'Laços da Companhia',icon:'CAR',description:'Desafios recebidos e efetivamente concluídos.',keys:['challenges'],seal:'Coração da Companhia'},
 {id:'time',name:'Domínio do Tempo',icon:'DES',description:'Missões agendadas e campanhas concluídas.',keys:['scheduled','campaigns'],seal:'Senhor das Eras'}
];
function rpgCollectionFor_(key){return RPG_COLLECTIONS.find(x=>x.keys.includes(key));}
function rpgSecret_(id){return id.startsWith('mystery-');}
function rpgCatalog_(){return [...RPG_BADGES,...RPG_COLLECTIONS.map(x=>['seal-'+x.id,x.seal,'collection:'+x.id,1,'Lendária','Complete todas as medalhas públicas da coleção '+x.name,x.icon])];}
function rpgSheet_(){
 const ss=db_(),h=SEED.ProgressaoRPG[0];let sh=ss.getSheetByName('ProgressaoRPG');if(!sh)sh=ss.insertSheet('ProgressaoRPG');
 if(!sh.getLastRow()){sh.getRange(1,1,1,h.length).setValues([h]);sh.setFrozenRows(1);}
 else if(sh.getRange(1,1,1,h.length).getValues()[0].join('|')!==h.join('|'))throw Error('Cabeçalhos incompatíveis: ProgressaoRPG');
}
function rpgRows_(){rpgSheet_();return table_('ProgressaoRPG');}
function rpgData_(row){return {classId:'',titleId:'',status:'',share:false,earned:{},classes:{},read:[],featured:[],...(row?JSON.parse(row.dados_json):{})};}
function rpgWrite_(c,d,row){write_('ProgressaoRPG',{personagem_id:c.id,dados_json:JSON.stringify(d)},row);}
function rpgModel_(st,xp,conf,c){
 const levels=xpLevels_(xp,conf),tasks=st.events.filter(e=>e.tipo==='task'),snapshots=new Map(st.instances.map(r=>[r.id,r.snapshot])),paused=new Set(st.events.filter(e=>e.tipo==='attempt').map(e=>e.instancia_id));
 const stats={missions:st.done.size,tasks:tasks.length,days:new Set(tasks.map(e=>new Date(Date.parse(e.data_hora)-3*3600000).toISOString().slice(0,10))).size,skills:Object.values(xp.skill).filter(x=>x>0).length,attributes:Object.values(xp.attribute).filter(x=>x>0).length,campaigns:tasks.filter(e=>e.payload.campaignDone).length,study:0,magic:0,resumed:[...st.done].filter(id=>paused.has(id)).length,level:levels.general.level};

 const skillRows=table_('Habilidades'),skills=new Map(skillRows.map(h=>[h.id,h.categoria]));
 const softwareIds=new Set(['producao-software','arquitetura-software','qualidade-software','documentacao-software','programacao','producao-ia']);
 const softwareTree=new Set(skillRows.filter(h=>h.pai_id==='producao-software').map(h=>h.id));
 Object.assign(stats,{software:0,games:0,art:0,attrLevel2:Object.values(levels.attribute).filter(x=>x.level>=2).length,challenges:[...st.done].filter(id=>String(id).startsWith('challenge:')).length,scheduled:c?new Set(planRows_(c).filter(p=>p.status!=='cancelled'&&st.done.has(p.instancia_id)).map(p=>p.instancia_id)).size:0});
 for(const e of tasks){
  const domain=snapshots.get(e.instancia_id)?.tasks?.find(t=>t.id===e.alvo_id)?.domain;if(domain==='study'||domain==='magic')stats[domain]++;
  const ids=(e.payload.xp||[]).filter(x=>x.type==='skill'&&x.xp>0).map(x=>x.id);
  if(ids.some(id=>softwareIds.has(id)||softwareTree.has(id)))stats.software++;
  if(ids.some(id=>skills.get(id)==='Jogos'))stats.games++;
  if(ids.some(id=>skills.get(id)==='Arte'))stats.art++;
 }
 stats.creativeTrio=['software','games','art'].filter(k=>stats[k]>0).length;
 const badges=RPG_BADGES.map(([id,name,key,target,rarity,description,icon])=>({id,name,key,target,rarity,description,icon,value:stats[key]||0,collection:rpgCollectionFor_(key)?.id||'',secret:rpgSecret_(id)}));
 const collections=RPG_COLLECTIONS.map(({id,name,icon,description,seal})=>({id,name,icon,description,seal,sealId:'seal-'+id}));
 for(const col of collections){const core=badges.filter(b=>b.collection===col.id&&!b.secret);badges.push({id:col.sealId,name:col.seal,key:'collection:'+col.id,target:core.length,rarity:'Lendária',description:'Complete todas as medalhas públicas da coleção '+col.name,icon:col.icon,value:core.filter(b=>b.value>=b.target).length,collection:col.id,seal:true});}

 const classes=RPG_CLASSES.map(([id,name,icon,parent,attr,target,description])=>({id,name,icon,parent,attr,target,description,value:levels.attribute[attr]?.level||1,mastery:levels.attribute[icon]?.level||1}));
 return {stats,badges,classes,collections};
}
function rpgProgress_(c,st,xp,conf,rows){
 const row=rows.find(r=>r.personagem_id===c.id),d=rpgData_(row),before=JSON.stringify(d),m=rpgModel_(st,xp,conf,c),now=now_();
 for(const b of m.badges){if(b.seal)b.value=m.badges.filter(x=>x.collection===b.collection&&!x.secret&&!x.seal&&d.earned[x.id]).length;if(b.value>=b.target&&!d.earned[b.id])d.earned[b.id]=now;}
 for(const cl of m.classes)if(cl.value>=cl.target&&!d.classes[cl.id])d.classes[cl.id]=now;
 if(before!==JSON.stringify(d))rpgWrite_(c,d,row);
 return {d,row,model:m};
}
function rpgXp_(st){const xp={general:0,attribute:{},skill:{}};for(const e of st.events){xp.general+=e.payload.general||0;for(const x of e.payload.xp||[])if(xp[x.type])xp[x.type][x.id]=(xp[x.type][x.id]||0)+x.xp;}return xp;}
function rpgNotices_(c,d,model,social,routine,planning){
 const out=[],names=Object.fromEntries(social.peers.map(p=>[p.id,p.nome])),add=(id,kind,title,at,dest)=>out.push({id,kind,title,at,dest,read:d.read.includes(id)});
 const labels={kiss:'enviou um beijo',hug:'enviou um abraço',cheer:'enviou um incentivo',message:'enviou uma mensagem',challenge:'enviou um desafio',achievement:'compartilhou uma conquista',gift:'enviou um presente'};
 for(const r of social.timeline){
  if(r.recipient===c.id)add('social:'+r.id,'Companhia',(names[r.sender]||'Companhia')+' '+(labels[r.type]||'interagiu'),r.created,'Companhia');
  if(r.sender===c.id&&r.responded)add('response:'+r.id,'Companhia',(names[r.recipient]||'Companhia')+' respondeu ao seu desafio',r.responded,'Companhia');
 }
 for(const r of routine.invites)if(r.incoming&&r.status==='pending')add('routine:'+r.id,'Convite',r.peer+' convidou você para uma rotina',r.created||d.earned.first||c.criado_em,'Companhia');
 for(const b of model.badges)if(d.earned[b.id])add('badge:'+b.id,'Conquista',b.name,d.earned[b.id],'Conquistas');
 for(const cl of model.classes)if(cl.parent&&d.classes[cl.id])add('class:'+cl.id,'Especialização',cl.name+' desbloqueada',d.classes[cl.id],'Conquistas');
 const now=Date.now();for(const p of planning.rows){const at=Date.parse(p.inicio);if(p.status==='active'&&!p.complete&&at>=now-3600000&&at<=now+86400000)add('plan:'+p.id+':'+p.inicio,'Agenda',p.title+' · '+routineLocal_(p.inicio).slice(11),p.inicio,'Planejamento');}
 return out.sort((a,b)=>Number(a.read)-Number(b.read)||String(b.at).localeCompare(String(a.at))).slice(0,80);
}
function rpgPublic_(p,rows){
 const d=rpgData_(rows.find(r=>r.personagem_id===p.id)),cl=RPG_CLASSES.find(x=>x[0]===d.classId),title=rpgCatalog_().find(x=>x[0]===d.titleId);
 return {id:p.id,className:cl?.[1]||'',title:d.share&&title?title[1]:'',status:d.status||'',featured:d.share?(d.featured||[]):[],badges:d.share?rpgCatalog_().filter(x=>d.earned[x[0]]).map(x=>({id:x[0],name:x[1],rarity:x[4],icon:x[6],earned:d.earned[x[0]]})):[]};
}
function rpgState_(c,st,xp,conf,social,routine,planning){
 const rows=rpgRows_(),{d,model}=rpgProgress_(c,st,xp,conf,rows);
 return {classId:d.classId,titleId:d.titleId,status:d.status,share:d.share,classes:model.classes.map(x=>({...x,unlocked:!!d.classes[x.id]})),featured:d.featured||[],collections:model.collections.map(col=>{const core=model.badges.filter(x=>x.collection===col.id&&!x.secret&&!x.seal);return {...col,total:core.length,earned:core.filter(x=>d.earned[x.id]).length,complete:!!d.earned[col.sealId]};}),badges:model.badges.map(x=>x.secret&&!d.earned[x.id]?{id:x.id,name:'Conquista secreta',description:'Descubra durante sua jornada.',icon:'SAB',collection:x.collection,secret:true,rarity:'',target:1,value:0,earned:''}:{...x,value:d.earned[x.id]?Math.max(x.target,x.value):x.value,earned:d.earned[x.id]||''}),stats:model.stats,peers:social.peers.map(p=>rpgPublic_(p,rows)),notices:rpgNotices_(c,d,model,social,routine,planning)};
}
function updateRpg(input){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),st=stateFor_(c),rows=rpgRows_(),row=rows.find(r=>r.personagem_id===c.id),{d}=rpgProgress_(c,st,rpgXp_(st),config_(),rows);
 if(input.classId!==undefined){if(input.classId!==''&&(!RPG_CLASSES.some(x=>x[0]===input.classId)||!d.classes[input.classId]))throw Error('Classe não desbloqueada.');d.classId=input.classId;}
 if(input.titleId!==undefined){if(input.titleId!==''&&(!rpgCatalog_().some(x=>x[0]===input.titleId)||!d.earned[input.titleId]))throw Error('Título não desbloqueado.');d.titleId=input.titleId;}
 if(input.featured!==undefined){if(!Array.isArray(input.featured)||input.featured.length>3||new Set(input.featured).size!==input.featured.length||input.featured.some(id=>!rpgCatalog_().some(x=>x[0]===id)||!d.earned[id]))throw Error('Escolha até três medalhas desbloqueadas.');d.featured=input.featured.slice();}
 if(input.status!==undefined){if(!['','available','busy','away'].includes(input.status))throw Error('Estado inválido.');d.status=input.status;}
 if(input.share!==undefined){if(typeof input.share!=='boolean')throw Error('Preferência inválida.');d.share=input.share;}
 // rpgProgress_ can have created the record during this request.
 rpgWrite_(c,d,rpgRows_().find(r=>r.personagem_id===c.id));return true;});
}
function readRpgNotices(ids){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),rows=rpgRows_(),row=rows.find(r=>r.personagem_id===c.id),d=rpgData_(row);
 if(!Array.isArray(ids)||ids.length>80||ids.some(x=>typeof x!=='string'||x.length>160))throw Error('Notificações inválidas.');
 d.read=[...new Set([...d.read,...ids])].slice(-240);rpgWrite_(c,d,row);return true;});
}
