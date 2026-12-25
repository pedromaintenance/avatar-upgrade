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
 bjj:{name:'Jiu-jitsu — fundamentos no tatame',attribute:'DES',skill:'artes-marciais',locations:['gym']},
 gym:{name:'Academia — musculação e equipamentos',attribute:'FOR',skill:'musculacao',locations:['gym']},
 balance:{name:'Equilíbrio e propriocepção',attribute:'DES',skill:'mobilidade'},
 yoga:{name:'Yoga — posturas acessíveis',attribute:'DES',skill:'mobilidade'},
 pilates:{name:'Pilates solo — fundamentos',attribute:'FOR',skill:'musculacao'},
 taichi:{name:'Tai chi — formas básicas',attribute:'DES',skill:'mobilidade'},
 dance:{name:'Dança e coordenação sem salto',attribute:'DES',skill:'aerobica'},
 outdoor:{name:'Caminhada e bicicleta ao ar livre',attribute:'CON',skill:'aerobica',locations:['outdoor']},
 gymcardio:{name:'Academia — aparelhos aeróbicos',attribute:'CON',skill:'aerobica',locations:['gym']}
};
const FITNESS_EQUIPMENT={mat:'Tatame',mitts:'Manoplas',bag:'Saco de pancadas',gloves:'Luvas e bandagens',partner:'Parceiro experiente e instrutor/supervisão qualificada',legpress:'Leg press',pulldown:'Máquina de puxada alta',chestpress:'Máquina de supino sentado'};
Object.values(FITNESS_GROUPS).forEach(g=>{if(!g.locations)g.locations=['home','gym','outdoor']});
const FITNESS_LOCATIONS={home:'Casa — peso corporal, sem aparelhos',gym:'Academia / site — aparelhos e tatame',outdoor:'Ao ar livre — caminhada, bicicleta e técnica sem contato'};
Object.assign(FITNESS_EQUIPMENT,{step:'Degrau baixo, fixo, firme e com corrimão/apoio seguro',rowmachine:'Remada sentada na máquina',legextension:'Cadeira extensora',legcurl:'Cadeira flexora',shoulderpress:'Máquina de desenvolvimento de ombros',treadmill:'Esteira',stationarybike:'Bicicleta ergométrica',elliptical:'Elíptico',route:'Percurso adequado e seguro',bike:'Bicicleta em bom estado',helmet:'Capacete de ciclismo adequado',dumbbells:'Halteres adequados disponíveis',bench:'Banco firme para musculação',cable:'Máquina de polia/cabo com acessório adequado'});
const FITNESS_LOCATION_EQUIPMENT={home:['step'],gym:Object.keys(FITNESS_EQUIPMENT).filter(x=>!['route','bike','helmet'].includes(x)),outdoor:['route','bike','helmet']};
// Presets only pick areas to explore. They neither prescribe volume nor auto-answer the form.
const FITNESS_PRESETS={
 calisthenics:{name:'Calistenia / força com peso corporal',groups:['strength','core']},
 functional:{name:'Funcional — força, equilíbrio e mobilidade',groups:['strength','core','balance','mobility']},
 endurance:{name:'Condicionamento aeróbico',groups:['cardio','dance','outdoor','gymcardio']},
 mobility:{name:'Mobilidade e equilíbrio',groups:['mobility','balance']},
 mindbody:{name:'Yoga, Pilates e tai chi',groups:['yoga','pilates','taichi']},
 martial:{name:'Artes marciais — técnica',groups:['boxing','muay','karate','bjj']},
 gym:{name:'Musculação e aeróbica em aparelhos',groups:['gym','gymcardio']}
};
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
,
 ["kneeextension","Extensão de joelho sentado","strength","kneeextension","Usv1mzDxdTw","Ask Doctor Jo — primeiro exercício (extensão de joelho)",[],[]],
 ["hipabduction","Abdução de quadril em pé com apoio","strength","hipabduction","qBqKuEQl9sI","Fisioterapeuta Ask Doctor Jo",[],[]],
 ["stepup","Subida em degrau baixo com apoio","strength","stepup","buDRJkcqnVs","Arthritis Foundation / fisioterapeutas APTA — nível 1",["step"],[]],
 ["hamcurl","Flexão de joelho em pé com apoio","strength","hamcurl","5KW5g7rggqQ","Nicole Struthers — fisiologista do exercício",[],[]],
 ["wallangel","Anjo de parede (mobilidade de ombros)","mobility","wallangel","0u0XGhn6N1o","The Prehab Guys",[],[]],
 ["tandem","Equilíbrio em base tandem com apoio","balance","tandem","qcYMv5dDr44","Kingston and Richmond NHS Foundation Trust — tandem",[],[]],
 ["singlebalance","Equilíbrio unipodal com apoio","balance","singlebalance","qcYMv5dDr44","Kingston and Richmond NHS Foundation Trust — single leg",[],["tandem"]],
 ["mountain","Yoga: postura da montanha (Tadasana)","yoga","mountain","JWiJkuttZ5Y","Instrutora Lauren Bringle, YogaTX — mountain pose",[],[]],
 ["chairyoga","Yoga sentado: movimentos suaves","yoga","chairyoga","wMqQxjH-3vM","Dartmouth Health — seated yoga",[],[]],
 ["pelvictilt","Pilates: mobilização pélvica no solo","pilates","pelvictilt","gE018HYqqEM","Howcast — Pilates Mat Warm Up",[],[]],
 ["clam","Pilates solo: abertura de joelho lateral (clamshell)","pilates","clam","bPaZAvTyJFs","National University Hospital Singapore — fisioterapia",[],[]],
 ["taiintro","Tai chi: passos e transferência de peso","taichi","taiintro","hIOHGrYCEJ4","Dr. Paul Lam — aula inicial",[],[]],
 ["cloudhands","Tai chi: mãos como nuvens","taichi","cloudhands","zHnzv9NqkG8","Taiflow — instrutora Leia Cohen, módulo 2",[],["taiintro"]],
 ["steptap","Dança: step-tap lateral sem salto","dance","steptap","J_6dyjYaGPk","Liberty Netuschil / Mixed Fitness Arts — 10:12",[],[]],
 ["boxstep","Dança: passo em quadrado (box step)","dance","boxstep","J_6dyjYaGPk","Liberty Netuschil / Mixed Fitness Arts — 7:13",[],["steptap"]],
 ["walkout","Caminhada em percurso seguro","outdoor","walkout","-fD2TSL2s7I","Fisioterapeuta Dr. Lin / Rehab and Revive — demonstração 3:07",["route"],[]],
 ["cycleout","Pedalar em percurso seguro","outdoor","cycleout","qMW8wcrHGMk","Cycling UK — checagem antes de pedalar",["route","bike","helmet"],[]],
 ["rowmachine","Remada sentada na máquina","gym","rowmachine","TeFo51Q_Nsc","Personal trainer PureGym — ajuste e técnica",["rowmachine","partner"],[]],
 ["legextension","Cadeira extensora","gym","legextension","4ZDm5EbiFI8","Personal trainer PureGym — apenas demonstração de ajuste e movimento",["legextension","partner"],[]],
 ["legcurl","Cadeira flexora","gym","legcurl","hqI59xXChFk","Personal trainer Jayd Harrison",["legcurl","partner"],[]],
 ["shoulderpress","Desenvolvimento de ombros na máquina","gym","shoulderpress","TnhIyp4kmO8","Personal trainer Candi / PureGym",["shoulderpress","partner"],[]],
 ["treadmillwalk","Caminhada na esteira","gymcardio","treadmillwalk","HxsFneJFM2c","Celine / PureGym — como usar a esteira",["treadmill","partner"],[]],
 ["stationarycycle","Bicicleta ergométrica","gymcardio","stationarycycle","NwwDBARCGgo","PureGym — como usar a bicicleta estacionária",["stationarybike","partner"],[]],
 ["elliptical","Elíptico","gymcardio","elliptical","yISC2qwdh9I","Sheetal / PureGym — como usar o elíptico",["elliptical","partner"],[]],
 ["boxjab","Boxe: combinação jab-direto na sombra","boxing","boxjab","vyTaKpylOcU","Tony Jeffries — jab-cross",[],["boxbase"]],
 ["heian2","Kata Heian Nidan","karate","heian2","rgs1ysn0R-0","Sensei Jason Leung — tutorial de Heian Nidan",[],["karatebase","heian"]],
 ["hiphinge","Dobradiça de quadril sem peso","strength","hinge","RNgwXYQ4F0s","KP Movement Institute — demonstração de hip hinge",[],[]],
 ["pronew","Retração escapular em W no solo","strength","scapular","CFt3WjCBbpc","Peak Form Health Center — posição W",[],[]],
 ["yogacat","Yoga: gato-vaca (Marjaryasana/Bitilasana)","yoga","catcow","y39PrKY_4JM","Yoga With Adriene — Cat-Cow",[],[]],
 ["yogatree","Yoga: árvore com apoio (Vrksasana)","yoga","tree","2oT3PJ-22RI","Erin Sampson / Five Parks Yoga — 21:26",[],["mountain"]],
 ["yogaside","Yoga: inclinação lateral em pé","yoga","sidebend","TG-OC6qOPMQ","Man Flow Yoga — tutorial de inclinação lateral",[],["mountain"]],
 ["heelslide","Pilates: deslize de calcanhar","pilates","heelslide","OS7hvZLMsMA","ProBalance Physical Therapy & Pilates — Heel Slides",[],["pelvictilt"]],
 ["fallout","Pilates: abertura de joelho deitado (bent knee fallout)","pilates","fallout","OS7hvZLMsMA","ProBalance Physical Therapy & Pilates — Bent Knee Fall Outs",[],["pelvictilt"]],
 ["singlewhip","Tai chi: chicote simples (Single Whip)","taichi","singlewhip","enk0bOv-gF8","Taiflow — módulo 2, Single Whip",[],["taiintro","cloudhands"]],
 ["boxhook","Boxe: gancho na sombra","boxing","boxhook","UFVDcNDnpoU","Tony Jeffries / SANABUL — técnica de gancho",[],["boxbase","boxjab"]],
 ["muayteep","Muay Thai: teep na sombra, sem contato","muay","muayteep","xoxnkg_poU8","Tawanchai — fundamentos técnicos",[],["muaibase","muaishadow"]],
 ["heian3","Kata Heian Sandan","karate","heian3","x4kdJap9HQ8","Global Karate Academy — tutorial passo a passo",[],["karatebase","heian2"]],
 ["heian4","Kata Heian Yondan","karate","heian4","k72E1u962Qg","Sensei Jason Leung / Ultimate Karate",[],["karatebase","heian3"]],
 ["kneepush","Flexão com joelhos apoiados","strength","push","PDr5B2jLUOw","National Academy of Sports Medicine (NASM)",[],[]],
 ["reverselunge","Afundo para trás","strength","lunge","mUvbDSFffE4","Projeto inFluir — afundo reverso simples",[],[]],
 ["seatedhip","Flexão de quadril sentado","strength","seatedhip","6gOv516iooU","Fisioterapeuta Ask Doctor Jo",[],[]],
 ["sideabduction","Abdução de quadril deitado de lado","strength","hipabduction","l-9ZaNaIDgA","Ask Doctor L — demonstração lateral",[],[]],
 ["pilatestoetap","Pilates: toque alternado dos pés (toe taps)","pilates","toetap","eMp-Cxvaj7g","Complete Pilates — femur arcs",[],["pelvictilt","heelslide"]],
 ["pilatesleglift","Pilates: elevação lateral de perna","pilates","pilatesleglift","ci2YsCrni10","Cassey Ho / Blogilates — demonstração 5:35 e 11:32",[],["clam"]],
 ["pilatesspinetwist","Pilates: rotação de tronco sentado","pilates","spinetwist","T3fwkm2xrqg","Flow with Mira — 13:48, seated stretch & spine twist",[],[]],
 ["yogatwist","Yoga sentado: torção suave","yoga","yogatwist","JrODWXGTV4Q","Christina Raskin / Asana at Home",[],["chairyoga"]],
 ["yogawarrior","Yoga: guerreiro II com apoio (Virabhadrasana II)","yoga","warrior","_f8qSEUYrdU","Juliana Berfield / Dana-Farber Zakim Center — versão com cadeira",[],["mountain"]],
 ["taiopening","Tai chi: abertura (Qi Shi)","taichi","taiopening","AxR1LUmB3dI","David Bao — Tai Chi 24 Form, lição 1",[],["taiintro"]],
 ["taihorse","Tai chi: separar a crina do cavalo selvagem","taichi","taihorse","o9Noeg3jZxI","Master Xingbo — Part the Horse’s Mane",[],["taiintro","taiopening"]],
 ["taibrush","Tai chi: escovar o joelho","taichi","taibrush","UCEfoQR4LjE","Jeronimo Milo — Brush Knee",[],["taiintro","taihorse"]],
 ["heian5","Kata Heian Godan — estudo e revisão","karate","heian5","JA0Ym97vjLg","Sensei Jason Leung / Ultimate Karate",[],["karatebase","heian4"]],
 ["karateblock","Karatê: bloqueios básicos (kihon)","karate","karateblock","LtaY6UQAZl8","Sensei Jason Leung — cinco bloqueios, Gedan-Barai em 6:21",[],["karatebase"]],
 ["boxslip","Boxe: esquiva de cabeça na sombra","boxing","boxslip","k2M_aDFbFOw","Tony Jeffries — demonstração de movimento de cabeça com slip line",[],["boxbase"]],
 ["muaycheck","Muay Thai: movimento de bloqueio de chute na sombra","muay","muaycheck","64wl93YzM4k","Spring Sia — técnica de checks em 1:20",[],["muaibase"]],
 ["bjjhips","Jiu-jitsu: troca de quadril sentado","bjj","bjjhips","tMjlOI-9x2A","MMA Leech — hip switch em 31:16",["mat","partner"],["bjjshrimp"]],
 ["dumbrow","Remada com halteres","gym","rowmachine","6gvmcqr226U","Personal trainer PureGym — remada com halteres",["dumbbells","partner"],["hiphinge"]],
 ["dumbcurl","Rosca direta com halteres sentado","gym","biceps","MtXdEcW3Eog","Personal trainer PureGym — double arm curl",["dumbbells","bench","partner"],[]],
 ["cablepushdown","Tríceps na polia","gym","triceps","LXkCrxn3caQ","Personal trainer PureGym — tricep pushdown",["cable","partner"],[]]
].map(([id,title,group,family,videoId,educator,equipment=[],prerequisites=[]])=>({id,title,group,family,videoId,educator,equipment,prerequisites,locations:FITNESS_GROUPS[group].locations.filter(loc=>equipment.every(k=>FITNESS_LOCATION_EQUIPMENT[loc].includes(k)))}));
const FITNESS_CUES={
 "squat": "Pés firmes, dobre quadris e joelhos em amplitude confortável e volte a ficar em pé.",
 "chair": "Sente em uma cadeira estável, levante-se com controle e sente de novo; não use uma cadeira com rodízios.",
 "push": "Na posição de flexão que você já conhece, abaixe o peito de modo controlado e empurre o chão; mantenha alinhamento confortável.",
 "wall": "Apoie as mãos na parede firme, flexione os cotovelos aproximando o peito e empurre a parede para voltar.",
 "incline": "Com mãos em apoio fixo que não deslize, aproxime o peito e retorne empurrando o apoio.",
 "lunge": "Com base confortável e apoio disponível, dê um passo e flexione os joelhos de forma controlada; retorne e alterne o lado.",
 "calfraise": "Apoie-se em superfície firme, eleve e abaixe os calcanhares com controle.",
 "bridge": "Deitado de costas, joelhos flexionados e pés apoiados, eleve o quadril em amplitude confortável e retorne.",
 "crunch": "Deitado de costas, joelhos dobrados, eleve suavemente a parte superior do tronco e retorne sem puxar o pescoço.",
 "bird": "Em quatro apoios, estenda braço e perna opostos de forma controlada; retorne e alterne, sem forçar a lombar.",
 "deadbug": "Deitado de costas, mova braço e perna opostos em amplitude confortável e alterne sem arquear a lombar.",
 "march": "Marche no lugar com passos que você controla, sem saltar.",
 "jack": "Realize o polichinelo convencional somente se já tolera impacto e recebeu orientação adequada. Aterrisse com controle; não busque velocidade.",
 "stepjack": "Dê um passo lateral, retorne e alterne os lados, acompanhando com braços confortáveis, sem saltos.",
 "jump": "Demonstre o salto já conhecido somente se o impacto estiver liberado; escolha superfície firme e aterrisse com controle, sem buscar altura.",
 "cheststretch": "Faça a abertura de peitoral e ombros demonstrada, sem dor ou força externa.",
 "calfstretch": "Com apoio estável, leve uma perna para trás mantendo o calcanhar apoiado; troque de lado.",
 "quadstretch": "Com apoio firme, aproxime o pé da região posterior do corpo em amplitude confortável; alterne os lados.",
 "hamstretch": "Alongue a parte posterior da coxa com o movimento do vídeo, sem arredondar à força o tronco ou puxar a perna.",
 "hipankle": "Mobilize quadril e tornozelos em movimentos suaves, usando apoio quando necessário.",
 "catcow": "Em quatro apoios, alterne suavemente flexão e extensão da coluna sem buscar amplitudes extremas.",
 "boxbase": "Assuma sua base de boxe e pratique passos à frente, atrás e laterais, mantendo estabilidade e espaço livre.",
 "boxshadow": "Pratique deslocamentos e os golpes de sombra que já domina, no ar, com controle e sem contato.",
 "muaibase": "Assuma a postura de Muay Thai que conhece e pratique deslocamentos controlados mantendo equilíbrio.",
 "muaishadow": "Pratique no ar apenas movimentos já dominados, sem impacto, contato ou busca de potência.",
 "karatebase": "Pratique as bases e a sequência de kihon já conhecida, com movimentos controlados e sem contato.",
 "taikyoku": "Execute a sequência Taikyoku Shodan que já conhece, em espaço livre, priorizando ordem e bases.",
 "heian": "Execute o kata Heian Shodan conhecido, em espaço livre, ajustando deslocamentos ao equilíbrio.",
 "boxmitt": "Combine com instrutor/parceiro os movimentos de boxe já dominados na manopla; sem sparring nem busca de potência.",
 "muaymitt": "Combine com instrutor/parceiro os movimentos de Muay Thai já dominados na manopla; sem sparring nem busca de potência.",
 "boxbag": "Com luvas e supervisão, pratique no saco a técnica de boxe já conhecida, sem buscar força máxima.",
 "muaybag": "Com proteção e supervisão, pratique no saco a técnica de Muay Thai já conhecida, sem buscar força máxima.",
 "bjjshrimp": "No tatame, com instrutor, demonstre o deslocamento de quadril já conhecido, sem resistência de parceiro.",
 "bjjbridge": "No tatame, com instrutor, demonstre a ponte de quadril já conhecida, sem apoiar o peso no pescoço.",
 "bjjstand": "No tatame, com instrutor, pratique o levantamento técnico já conhecido, sem oposição.",
 "legpress": "Com orientação presencial, ajuste encosto e posição dos pés; mova a plataforma com controle sem travar os joelhos.",
 "pulldown": "Com orientação presencial, ajuste assento e suporte das coxas; puxe a barra à frente em amplitude confortável e retorne.",
 "chestpress": "Com orientação presencial, ajuste assento e pegada; empurre as alças para frente e retorne com controle.",
 "kneeextension": "Sente-se em cadeira firme e estenda um joelho até amplitude confortável; abaixe e alterne a perna.",
 "hipabduction": "Em pé e com apoio firme, mova uma perna para o lado sem inclinar o tronco; volte e alterne.",
 "stepup": "Em degrau fixo baixo, com corrimão, suba e desça com controle e alterne a perna de início. Não use bancos instáveis.",
 "hamcurl": "Segure um apoio firme, flexione um joelho aproximando o calcanhar da região posterior do corpo sem inclinar o tronco; abaixe e alterne.",
 "wallangel": "De costas próximas a uma parede, desloque os braços para cima e para baixo em amplitude confortável, sem forçar contato com a parede.",
 "tandem": "Próximo de apoio firme, coloque um pé parcialmente à frente do outro e mantenha as mãos no apoio conforme precisar; troque a posição.",
 "singlebalance": "Segurando apoio firme, transfira o peso a uma perna e eleve suavemente o outro pé; volte a apoiar e alterne sem buscar tempo de sustentação.",
 "mountain": "Em pé sobre superfície firme, apoie os pés confortavelmente, relaxe os ombros e observe sua postura com respiração natural.",
 "chairyoga": "Em uma cadeira estável, realize apenas os movimentos de braços e tronco da demonstração que já conhece, em amplitude confortável.",
 "pelvictilt": "Deitado com joelhos dobrados e pés apoiados, mova a pelve suavemente entre posições confortáveis, sem forçar a lombar.",
 "clam": "Deitado de lado com joelhos dobrados, mantenha os pés juntos e abra e feche o joelho superior sem girar o tronco; troque de lado.",
 "taiintro": "Pratique passos básicos e transferência gradual de peso entre os pés com apoio disponível, sem agachamento profundo.",
 "cloudhands": "Após dominar os passos básicos, pratique os gestos circulares de mãos coordenados com a transferência suave de peso; mantenha os passos curtos.",
 "steptap": "Dê um passo lateral e toque o chão com o outro pé; alterne sem pular, podendo omitir os movimentos de braços.",
 "boxstep": "Use passos pequenos para desenhar um quadrado no chão, sem giros rápidos, mantendo a sequência de pés que conhece.",
 "walkout": "Caminhe em um trajeto plano e seguro de sua escolha, com passada natural e ritmo confortável; retorne quando quiser. Ignore metas de passos do vídeo.",
 "cycleout": "Confira freios, pneus e capacete antes de sair; pedale apenas em percurso seguro e conhecido, sem meta de distância ou velocidade.",
 "rowmachine": "Peça ajuste do assento e apoio; puxe as alças em direção ao tronco e retorne de forma controlada, sem usar impulso.",
 "legextension": "Com instrutor, confira alinhamento da máquina e ajuste do rolo; estenda e flexione os joelhos em amplitude confortável. Ignore a orientação de treinar até a falha.",
 "legcurl": "Com instrutor, ajuste assento e rolo; flexione os joelhos e retorne de forma controlada, sem impulso.",
 "shoulderpress": "Com instrutor, ajuste o assento e a pegada; eleve as alças em amplitude confortável e retorne sem forçar os ombros.",
 "treadmillwalk": "Peça orientação sobre controles de início/parada e trava de segurança; caminhe em velocidade confortável já conhecida. Não corra nem aumente inclinação por XP.",
 "stationarycycle": "Com orientação, ajuste selim e pedais; pedale de forma confortável, sem seguir alvos de resistência ou velocidade do vídeo.",
 "elliptical": "Com orientação, aprenda entrada, saída e controles; movimente os pedais com controle e apoio das mãos, sem intervalos intensos.",
 "boxjab": "Em base de boxe, faça a combinação de jab e direto que já domina no ar, sem alvo, contato ou potência máxima.",
 "heian2": "Execute a sequência Heian Nidan que já aprendeu, com controle e sem contato; use o tutorial para conferir a ordem das técnicas.",
 "hiphinge":"Em pé, flexione levemente os joelhos e leve os quadris para trás mantendo a coluna confortável; volte à posição em pé sem peso.",
 "pronew":"Deitado de bruços em superfície confortável, forme um W com os braços e mova suavemente as escápulas, sem elevar a cabeça ou forçar o pescoço. É controle escapular, não substitui remada com resistência.",
 "yogacat":"Em quatro apoios, alterne suavemente a curvatura da coluna, sem forçar amplitude; respire normalmente.",
 "yogatree":"Próximo de cadeira firme ou parede, transfira o peso a uma perna com suporte; mantenha o outro pé baixo, sem pressionar a articulação do joelho. Retorne e alterne sem buscar tempo de equilíbrio.",
 "yogaside":"Com pés apoiados, incline suavemente o tronco para um lado, volte ao centro e alterne. Mantenha amplitude confortável e respiração natural.",
 "heelslide":"Deitado de costas com joelhos flexionados, deslize um calcanhar no chão em amplitude confortável; retorne e alterne mantendo a pelve estável.",
 "fallout":"Deitado de costas, pés apoiados, abra um joelho lateralmente em amplitude confortável sem girar o tronco; retorne e alterne.",
 "singlewhip":"Pratique isoladamente o gesto de chicote simples que já aprendeu, com transferência suave de peso e passos curtos, sem procurar velocidade ou abertura extrema.",
 "boxhook":"Revise o movimento de gancho conhecido no ar, com controle e espaço livre, sem contato, impacto ou busca de potência.",
 "muayteep":"Faça somente a trajetória de extensão frontal que já domina, em amplitude baixa e confortável, com equilíbrio e sem alvo ou potência. Use o vídeo para observar a técnica, não toda a sessão.",
 "heian3":"Revise a sequência conhecida de Heian Sandan em espaço livre, respeitando bases e equilíbrio, sem contato.",
 "heian4":"Revise a sequência conhecida de Heian Yondan com controle, sem contato nem amplitude de chute forçada.",
 "kneepush":"Com joelhos apoiados em superfície firme e mãos no chão, aproxime o tronco de forma controlada e retorne. Use a variante conhecida, sem forçar ombros ou punhos.",
 "reverselunge":"Com apoio disponível, dê um passo curto para trás e flexione os joelhos em amplitude confortável; retorne e alterne. Ignore a versão pulsada.",
 "seatedhip":"Sente-se em cadeira firme, eleve um joelho em amplitude confortável sem inclinar o tronco e retorne; alterne os lados.",
 "sideabduction":"Deite de lado, com apoio confortável, eleve e abaixe a perna superior sem girar a pelve. Troque o lado sem buscar amplitude máxima.",
 "pilatestoetap":"Na posição deitada já aprendida, toque o pé no solo e retorne com controle, mantendo a pelve confortável. Use a versão que domina e não force a lombar.",
 "pilatesleglift":"Deitado de lado sobre apoio confortável, eleve a perna superior e retorne com controle. Observe apenas o trecho demonstrativo, não a sessão ou metas de desempenho.",
 "pilatesspinetwist":"Sente-se em posição estável e gire suavemente o tronco para cada lado; mantenha a amplitude confortável e não force o pescoço.",
 "yogatwist":"Sentado em cadeira firme, mova o tronco suavemente para cada lado com respiração natural; não use os braços para forçar a torção.",
 "yogawarrior":"Use a variante com cadeira firme que já conhece, ajustando a base e os braços a uma posição confortável. Não sustente por tempo obrigatório.",
 "taiopening":"Pratique a abertura conhecida da forma com pés estáveis, elevação e descida suaves dos braços, sem prender a respiração.",
 "taihorse":"Revise o gesto e a transferência de peso já aprendidos, com passos curtos e apoio disponível; não exija abertura ampla.",
 "taibrush":"Revise o movimento suave de mãos e a transferência de peso da forma conhecida. Sem contato, velocidade ou amplitudes extremas.",
 "heian5":"Revise a ordem de técnicas e deslocamentos conhecidos do kata. O salto pertence ao estudo da sequência; não execute impacto sem experiência e orientação aplicável.",
 "karateblock":"Revise os bloqueios básicos que conhece, isoladamente e sem contato. Use o tutorial para identificar posições e transições, não para buscar força.",
 "boxslip":"Revise a esquiva básica já conhecida em espaço livre, sem corda nem alvo, deslocando-se com controle e sem movimentos bruscos do pescoço.",
 "muaycheck":"Revise o gesto de elevação de perna já conhecido sem parceiro, contato ou impacto. Priorize o equilíbrio com apoio disponível. Não siga os rounds do vídeo.",
 "bjjhips":"No tatame, sob orientação, revise a troca de quadril conhecida, sem resistência de parceiro, quedas ou torção forçada.",
 "dumbrow":"Com instrutor, pratique a versão de remada que já conhece, com quadril e tronco em posição confortável. Mova os halteres de forma controlada e sem impulso.",
 "dumbcurl":"Com instrutor, confirme o ajuste do banco e a pegada; flexione e estenda os cotovelos em amplitude confortável sem movimentar o tronco.",
 "cablepushdown":"Com instrutor, ajuste a polia e o acessório; mova os cotovelos em extensão controlada, sem prender a respiração nem utilizar impulso."
};
FITNESS_CATALOG.forEach(e=>{e.cue=FITNESS_CUES[e.id];if(e.id==='heian5')e.studyOnly=true;});
// Methods organize familiar movements; the slots do not establish a clinical prescription or dose.
// Shared optional skill library. IDs stay stable and existing names/parents/active states are never overwritten.
const FITNESS_SKILL_BRANCHES=[
 ['fit-calistenia','Calistenia','musculacao','FOR',[
  ['fit-flexoes','Flexões','FOR',['push','wall','incline','kneepush']],
  ['fit-pernas-livres','Força de pernas com peso corporal','FOR',['squat','chair','lunge','reverselunge','calfraise','bridge','kneeextension','hipabduction','stepup','hamcurl','hiphinge','seatedhip','sideabduction']],
  ['fit-core','Estabilidade e controle do tronco','FOR',['crunch','bird','deadbug']],
  ['fit-escapula','Controle escapular','DES',['pronew']]]],
 ['fit-academia','Musculação em academia','musculacao','FOR',[
  ['fit-empurrar','Empurrar com resistência','FOR',['chestpress','shoulderpress']],
  ['fit-puxar','Puxar com resistência','FOR',['pulldown','rowmachine','dumbrow']],
  ['fit-pernas-aparelhos','Treino de pernas em aparelhos','FOR',['legpress','legextension','legcurl']],
  ['fit-bracos','Treino de braços com resistência','FOR',['dumbcurl','cablepushdown']]]],
 ['fit-condicionamento','Condicionamento aeróbico','aerobica','CON',[
  ['fit-cardio-baixo','Cardio de baixo impacto','CON',['march','stepjack']],
  ['fit-impacto','Coordenação com impacto','CON',['jack','jump']],
  ['fit-caminhada','Caminhada','CON',['walkout','treadmillwalk']],
  ['fit-ciclismo','Ciclismo','CON',['cycleout','stationarycycle']],
  ['fit-eliptico','Elíptico','CON',['elliptical']],
  ['fit-danca','Dança e coordenação','DES',['steptap','boxstep']]]],
 ['fit-controle-corporal','Mobilidade e controle corporal','mobilidade','DES',[
  ['fit-mobilidade-articular','Mobilidade articular','DES',['cheststretch','calfstretch','quadstretch','hamstretch','hipankle','catcow','wallangel']],
  ['fit-equilibrio','Equilíbrio e propriocepção','DES',['tandem','singlebalance']]]],
 ['fit-yoga','Yoga','mobilidade','DES',[
  ['fit-yoga-sentado','Yoga sentado','DES',['chairyoga','yogatwist']],
  ['fit-asanas','Posturas de yoga','DES',['mountain','yogacat','yogaside','yogawarrior']],
  ['fit-yoga-equilibrio','Equilíbrio em yoga','DES',['yogatree']]]],
 ['fit-pilates','Pilates solo','musculacao','FOR',[
  ['fit-pilates-centro','Controle pélvico e estabilidade','FOR',['pelvictilt','heelslide','fallout','pilatestoetap']],
  ['fit-pilates-quadril','Estabilidade lateral do quadril','FOR',['clam','pilatesleglift']],
  ['fit-pilates-coluna','Mobilidade em Pilates','DES',['pilatesspinetwist']]]],
 ['fit-taichi','Tai chi','mobilidade','DES',[
  ['fit-taichi-base','Bases e transições de tai chi','DES',['taiintro','taiopening']],
  ['fit-taichi-formas','Formas de tai chi','DES',['taihorse','taibrush','cloudhands','singlewhip']]]],
 ['fit-boxe','Boxe','artes-marciais','DES',[
  ['fit-boxe-base','Base e deslocamento de boxe','DES',['boxbase']],
  ['fit-boxe-sombra','Técnica de boxe sem contato','DES',['boxshadow','boxjab','boxhook','boxslip']],
  ['fit-boxe-equip','Boxe com material supervisionado','DES',['boxmitt','boxbag']]]],
 ['fit-muay','Muay Thai','artes-marciais','DES',[
  ['fit-muay-base','Base e deslocamento de Muay Thai','DES',['muaibase']],
  ['fit-muay-sombra','Técnica de Muay Thai sem contato','DES',['muaishadow','muayteep','muaycheck']],
  ['fit-muay-equip','Muay Thai com material supervisionado','DES',['muaymitt','muaybag']]]],
 ['fit-karate','Karatê Shotokan','artes-marciais','DES',[
  ['fit-kihon','Kihon e bases','DES',['karatebase','karateblock']],
  ['fit-kata','Katas de Shotokan','DES',['taikyoku','heian','heian2','heian3','heian4','heian5']]]],
 ['fit-bjj','Jiu-jitsu','artes-marciais','DES',[
  ['fit-bjj-movimento','Movimentação no tatame','DES',['bjjshrimp','bjjbridge','bjjstand','bjjhips']]]]
];
const FITNESS_SKILLS=[],FITNESS_SKILL_INDEX={};
for(const [id,name,parent,attribute,leaves] of FITNESS_SKILL_BRANCHES){
 FITNESS_SKILLS.push({id,nome:name,categoria:'Físico',atributo_sugerido:attribute,pai_id:parent,descricao:'Trilha de '+name+' do Mestre de Treino.',ativo:true});
 for(const [leaf,label,attr,exercises] of leaves){
  FITNESS_SKILLS.push({id:leaf,nome:label,categoria:'Físico',atributo_sugerido:attr,pai_id:id,descricao:'Técnicas de '+label+' com referências do Mestre de Treino.',ativo:true});
  for(const key of exercises){if(FITNESS_SKILL_INDEX[key])throw Error('Habilidade de exercício duplicada: '+key);FITNESS_SKILL_INDEX[key]=[id,leaf];}
 }
}
for(const e of FITNESS_CATALOG)e.skillIds=FITNESS_SKILL_INDEX[e.id]||[];
function fitnessSkillStatus_(){
 const known=new Map(table_('Habilidades').map(x=>[x.id,x]));
 return {total:FITNESS_SKILLS.length,available:FITNESS_SKILLS.filter(x=>known.get(x.id)?.ativo===true).length,archived:FITNESS_SKILLS.filter(x=>known.has(x.id)&&known.get(x.id).ativo!==true).length,missing:FITNESS_SKILLS.filter(x=>!known.has(x.id)).length};
}
function installFitnessSkills(){
 const email=auth_();return lock_(()=>{
  requireChar_(email);const known=new Map(table_('Habilidades').map(x=>[x.id,x]));
  const result={created:0,existing:0,archived:0,blocked:0};
  for(const item of FITNESS_SKILLS){
   const old=known.get(item.id);
   if(old){if(old.ativo===true)result.existing++;else result.archived++;continue;}
   if(known.get(item.pai_id)?.ativo!==true){result.blocked++;continue;}
   write_('Habilidades',item);known.set(item.id,item);result.created++;
  }
  return {...result,status:fitnessSkillStatus_()};
 });
}

const FITNESS_PATTERNS={
 pushH:['push','wall','incline','kneepush','chestpress'],pushV:['shoulderpress'],pullH:['rowmachine','dumbrow'],pullV:['pulldown'],
 scap:['pronew'],squat:['squat','chair','legpress'],single:['lunge','stepup','reverselunge'],posterior:['hiphinge','bridge'],
 knee:['kneeextension','legextension'],ham:['hamcurl','legcurl'],hip:['hipabduction','sideabduction','seatedhip'],biceps:['dumbcurl'],triceps:['cablepushdown'],calf:['calfraise'],
 core:['crunch','bird','deadbug'],cardioLow:['march','stepjack','steptap','boxstep','walkout','cycleout','treadmillwalk','stationarycycle','elliptical'],
 mobility:['cheststretch','calfstretch','quadstretch','hamstretch','hipankle','catcow','wallangel'],balance:['tandem','singlebalance']
};
const FITNESS_METHOD_SOURCE={title:'ACSM — princípios de treinamento resistido',url:'https://acsm.org/resistance-training-guidelines-update-2026/'};
const FITNESS_AEROBIC_SOURCE={title:'American Heart Association — atividade física e pressão arterial',url:'https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/getting-active-to-control-high-blood-pressure/'};
const FITNESS_METHODS={
 free:{name:'Livre — por modalidade',description:'Mantém o agrupamento original por área; escolha os movimentos individualmente.',groups:[]},
 fullbody:{name:'Full Body — corpo inteiro',description:'Uma sessão reúne padrões de empurrar, puxar, pernas e centro. Se faltar um padrão, a prévia identifica a lacuna.',groups:['strength','core','gym'],source:FITNESS_METHOD_SOURCE,sessions:[
  {id:'total',title:'Corpo inteiro',attribute:'FOR',slots:[['Empurrar',['pushH','pushV']],['Puxar',['pullH','pullV']],['Pernas — joelhos',['squat','single']],['Quadril/posterior',['posterior','ham']],['Centro',['core']],['Controle escapular',['scap'],true]]}]},
 ab:{name:'AB — superiores / inferiores',description:'Duas sessões: membros superiores e membros inferiores/centro. A e B são modelos, sem dias ou dose impostos.',groups:['strength','core','gym'],source:FITNESS_METHOD_SOURCE,sessions:[
  {id:'a',title:'A — Superiores',attribute:'FOR',slots:[['Empurrar horizontal',['pushH']],['Puxar horizontal',['pullH']],['Empurrar vertical',['pushV'],true],['Puxar vertical',['pullV'],true],['Bíceps',['biceps'],true],['Tríceps',['triceps'],true],['Controle escapular',['scap'],true]]},
  {id:'b',title:'B — Inferiores e centro',attribute:'FOR',slots:[['Agachar',['squat']],['Quadril/posterior',['posterior','ham']],['Unilateral',['single'],true],['Panturrilhas',['calf'],true],['Centro',['core']]]}]},
 abc:{name:'ABC — peito, costas, pernas e ombros',description:'A: peito e centro; B: costas; C: pernas e ombros. Uma divisão possível, não uma rotina semanal obrigatória.',groups:['strength','core','gym'],source:FITNESS_METHOD_SOURCE,sessions:[
  {id:'a',title:'A — Peito e centro',attribute:'FOR',slots:[['Empurrar horizontal',['pushH']],['Tríceps',['triceps'],true],['Centro',['core']]]},
  {id:'b',title:'B — Costas',attribute:'FOR',slots:[['Puxar horizontal',['pullH']],['Puxar vertical',['pullV']],['Bíceps',['biceps'],true],['Controle escapular',['scap'],true]]},
  {id:'c',title:'C — Pernas e ombros',attribute:'FOR',slots:[['Agachar',['squat']],['Quadril/posterior',['posterior','ham']],['Ombros',['pushV']],['Unilateral',['single'],true],['Panturrilhas',['calf'],true]]}]},
 ppl:{name:'Push / Pull / Legs',description:'Três sessões por padrão: empurrar, puxar e pernas. A retração escapular não substitui uma puxada resistida.',groups:['strength','core','gym'],source:FITNESS_METHOD_SOURCE,sessions:[
  {id:'push',title:'Push — Empurrar',attribute:'FOR',slots:[['Empurrar horizontal',['pushH']],['Empurrar vertical',['pushV']],['Tríceps',['triceps'],true]]},
  {id:'pull',title:'Pull — Puxar',attribute:'FOR',slots:[['Puxar horizontal',['pullH']],['Puxar vertical',['pullV']],['Bíceps',['biceps'],true],['Controle escapular',['scap'],true]]},
  {id:'legs',title:'Legs — Pernas e centro',attribute:'FOR',slots:[['Agachar',['squat']],['Quadril/posterior',['posterior']],['Flexão de joelhos',['ham'],true],['Extensão de joelhos',['knee'],true],['Unilateral',['single'],true],['Panturrilhas',['calf'],true],['Centro',['core'],true]]}]},
 circuit:{name:'Circuito funcional — estações',description:'Organização por estações de movimentos familiares, com pausas livres. Não há voltas, cronômetro, velocidade ou intensidade exigidos.',groups:['strength','core','cardio','mobility','balance','dance'],source:FITNESS_AEROBIC_SOURCE,cue:'Passe para a próxima estação somente após recuperar-se; não há circuito cronometrado nem obrigação de repetir estações.',sessions:[
  {id:'stations',title:'Estações funcionais',attribute:'CON',slots:[['Pernas',['squat','single']],['Parte superior',['pushH','scap']],['Coordenação de baixo impacto',['cardioLow']],['Centro',['core']],['Mobilidade ou equilíbrio',['mobility','balance']]]}]},
 continuous:{name:'Aeróbico contínuo',description:'Uma missão por modalidade aeróbica conhecida e de baixo impacto; escolha apenas a que pretende fazer. Sem duração ou ritmo numérico.',groups:['cardio','dance','outdoor','gymcardio'],source:FITNESS_AEROBIC_SOURCE,cue:'Faça a atividade escolhida em ritmo confortável e dentro das orientações aplicáveis; encerre quando precisar.',perExercise:'cardioLow'},
 interval:{name:'Aeróbico alternado — esforço confortável e recuperação',description:'Uma missão por modalidade conhecida, alternando atividade confortável e recuperação conforme orientação. Não é HIIT, tiros ou treinamento exaustivo.',groups:['cardio','outdoor','gymcardio'],source:FITNESS_AEROBIC_SOURCE,cue:'Se a alternância for adequada à sua orientação profissional, alterne trechos de atividade confortável e recuperação; não use tiros, períodos fixos ou aumento de intensidade por XP.',perExercise:'cardioLow'},
 mobility:{name:'Mobilidade e equilíbrio',description:'Sessões distintas de mobilidade e controle postural; escolhas conforme a experiência, sem amplitudes ou sustentações máximas.',groups:['mobility','balance'],sessions:[
  {id:'mobility',title:'Mobilidade articular',attribute:'DES',groups:['mobility'],entries:FITNESS_PATTERNS.mobility},
  {id:'balance',title:'Equilíbrio com apoio',attribute:'DES',groups:['balance'],entries:FITNESS_PATTERNS.balance}]},
 yoga:{name:'Yoga — fundamentos e postura',description:'Sequência de posturas acessíveis, depois equilíbrio e inclinação. As práticas não exigem retenção da respiração.',groups:['yoga'],sessions:[
  {id:'base',title:'Postura e mobilidade',attribute:'DES',groups:['yoga'],entries:['chairyoga','yogatwist','mountain','yogacat']},
  {id:'balance',title:'Equilíbrio e mobilidade lateral',attribute:'DES',groups:['yoga'],entries:['yogatree','yogaside','yogawarrior']}]},
 pilates:{name:'Pilates solo — controle e estabilidade',description:'Fundamentos da posição pélvica e controle de membros inferiores; movimentos do solo, sem metas de repetições.',groups:['pilates'],sessions:[
  {id:'base',title:'Controle da pelve',attribute:'FOR',groups:['pilates'],entries:['pelvictilt','heelslide','fallout','pilatestoetap','pilatesspinetwist']},
  {id:'hip',title:'Estabilidade lateral do quadril',attribute:'FOR',groups:['pilates'],entries:['clam','pilatesleglift']}]},
 taichi:{name:'Tai chi — formas em sequência',description:'Sessões por base de deslocamento e formas já conhecidas; a progressão não é concedida pelo XP.',groups:['taichi'],sessions:[
  {id:'base',title:'Base e transferência de peso',attribute:'DES',groups:['taichi'],entries:['taiintro','taiopening']},
  {id:'forms',title:'Formas — mãos como nuvens e chicote simples',attribute:'DES',groups:['taichi'],entries:['taihorse','taibrush','cloudhands','singlewhip']}]},
 martial:{name:'Artes marciais — trilhas técnicas',description:'Fundamentos, sombra, katas e prática supervisionada em sessões distintas por arte. Sem sparring ou metas de impacto.',groups:['boxing','muay','karate','bjj'],sessions:[
  {id:'box-base',title:'Boxe — base e deslocamento',attribute:'DES',groups:['boxing'],entries:['boxbase']},
  {id:'box-shadow',title:'Boxe — sombra e combinações',attribute:'DES',groups:['boxing'],entries:['boxjab','boxslip','boxhook','boxshadow']},
  {id:'box-supervised',title:'Boxe — material supervisionado',attribute:'DES',groups:['boxing'],entries:['boxmitt','boxbag']},
  {id:'muay-base',title:'Muay Thai — base',attribute:'DES',groups:['muay'],entries:['muaibase']},
  {id:'muay-shadow',title:'Muay Thai — sombra',attribute:'DES',groups:['muay'],entries:['muaishadow','muayteep','muaycheck']},
  {id:'muay-supervised',title:'Muay Thai — material supervisionado',attribute:'DES',groups:['muay'],entries:['muaymitt','muaybag']},
  {id:'karate-base',title:'Karatê — kihon e bases',attribute:'DES',groups:['karate'],entries:['karatebase','karateblock']},
  {id:'karate-kata',title:'Karatê — katas fundamentais',attribute:'DES',groups:['karate'],entries:['taikyoku','heian','heian2','heian3','heian4','heian5']},
  {id:'bjj-base',title:'Jiu-jitsu — movimentação no tatame',attribute:'DES',groups:['bjj'],entries:['bjjshrimp','bjjbridge','bjjstand','bjjhips']}]}
};
// Ordered learning suggestions, not automatic upgrades or arbitrary mandatory tests.
const FITNESS_PATHS=[
 {id:'flexoes',name:'Flexões — variantes',group:'strength',ids:['wall','incline','kneepush','push']},
 {id:'pernas',name:'Agachamentos e variantes',group:'strength',ids:['chair','squat','lunge','reverselunge','stepup']},
 {id:'posterior',name:'Quadril e cadeia posterior',group:'strength',ids:['seatedhip','hipabduction','sideabduction','bridge','hiphinge','hamcurl']},
 {id:'core',name:'Controle do tronco',group:'core',ids:['bird','deadbug','crunch']},
 {id:'pilates-centro',name:'Pilates — controle pélvico',group:'pilates',ids:['pelvictilt','heelslide','fallout','pilatestoetap']},
 {id:'pilates-lateral',name:'Pilates — estabilidade lateral',group:'pilates',ids:['clam','pilatesleglift','pilatesspinetwist']},
 {id:'yoga-sentado',name:'Yoga sentado',group:'yoga',ids:['chairyoga','yogatwist']},
 {id:'yoga-pe',name:'Yoga em pé e equilíbrio',group:'yoga',ids:['mountain','yogaside','yogawarrior','yogatree']},
 {id:'taichi',name:'Tai chi — fundamentos e formas',group:'taichi',ids:['taiintro','taiopening','taihorse','taibrush','cloudhands','singlewhip']},
 {id:'boxe',name:'Boxe — bases e sombra',group:'boxing',ids:['boxbase','boxjab','boxslip','boxhook','boxshadow','boxmitt','boxbag']},
 {id:'muay',name:'Muay Thai — fundamentos',group:'muay',ids:['muaibase','muaishadow','muayteep','muaycheck','muaymitt','muaybag']},
 {id:'karate',name:'Karatê Shotokan — kihon e katas',group:'karate',ids:['karatebase','karateblock','taikyoku','heian','heian2','heian3','heian4','heian5']},
 {id:'bjj',name:'Jiu-jitsu — movimentação no tatame',group:'bjj',ids:['bjjshrimp','bjjbridge','bjjstand','bjjhips']},
 {id:'equilibrio',name:'Equilíbrio com apoio',group:'balance',ids:['tandem','singlebalance']},
 {id:'academia-puxar',name:'Academia — puxadas e flexão de cotovelo',group:'gym',ids:['pulldown','rowmachine','dumbrow','dumbcurl']},
 {id:'cardio',name:'Cardio de baixo impacto',group:'cardio',ids:['march','stepjack']}
];
FITNESS_METHODS.path={name:'Trilha técnica — uma missão por movimento',description:'Escolha uma progressão e declare sua experiência; cada técnica vira uma missão independente de estudo ou prática. As campanhas fechadas preservam a ordem recomendada, sem testes, desbloqueios automáticos ou metas físicas.',groups:Object.keys(FITNESS_GROUPS)};
function fitnessPath_(id){return FITNESS_PATHS.find(x=>x.id===id);}
function fitnessMethodPlan_(p,training,learning){
 const method=FITNESS_METHODS[p.method||'free'];
 const all=Object.values(training).flat(),pool=all.filter(e=>method.groups.includes(e.group));
 if(p.method==='free'||!p.method)return {sessions:[],gaps:[],unused:[],learningSessions:[]};
 if(p.method==='path'){
  const path=fitnessPath_(p.pathId),studies=Object.values(learning||{}).flat(),sessions=[],learningSessions=[];
  for(const id of path.ids){
   const practice=pool.find(e=>e.id===id),study=studies.find(e=>e.id===id),e=practice||study;
   if(e){const stage={id:e.id,title:e.title,attribute:practice?FITNESS_GROUPS[e.group].attribute:'INT',entries:[e],missing:[]};(practice?sessions:learningSessions).push(stage);}
  }
  return {sessions,learningSessions,gaps:[],unused:[],pathId:path.id};
 }
 const used=new Set(),sessions=[],gaps=[];
 const score=e=>p.answers[e.id]==='preferred'?0:1;
 if(method.perExercise){
  for(const e of pool.filter(x=>FITNESS_PATTERNS[method.perExercise].includes(x.id)).sort((a,b)=>score(a)-score(b))){
   sessions.push({id:e.id,title:e.title,attribute:FITNESS_GROUPS[e.group].attribute,entries:[e],missing:[]});used.add(e.id);
  }
  if(!sessions.length)gaps.push({title:method.name,missing:['Modalidade aeróbica familiar e disponível']});
 }else{
  for(const def of method.sessions||[]){
   if(def.groups&&!def.groups.some(g=>p.groups.includes(g)))continue;
   const entries=[],missing=[];
   if(def.slots)for(const [label,patterns,optional] of def.slots){
    const ids=patterns.flatMap(k=>FITNESS_PATTERNS[k]);
    const options=pool.filter(e=>ids.includes(e.id)&&!used.has(e.id)).sort((a,b)=>score(a)-score(b));
    if(options.length){entries.push(options[0]);used.add(options[0].id);}
    else if(!optional)missing.push(label);
   }else{
    for(const id of def.entries||[]){const e=pool.find(x=>x.id===id&&!used.has(x.id));if(e){entries.push(e);used.add(e.id);}}
    if(!entries.length)missing.push('Nenhuma técnica familiar e disponível nessa etapa');
   }
   if(entries.length)sessions.push({id:def.id,title:def.title,attribute:def.attribute,entries,missing});
   else if(missing.length)gaps.push({title:def.title,missing});
  }
 }
 return {sessions,gaps,unused:all.filter(e=>!used.has(e.id)).map(e=>e.id),learningSessions:[]};
}

function fitnessClean_(raw){
 if(!raw||!Object.prototype.hasOwnProperty.call(FITNESS_LOCATIONS,raw.location))throw Error('Escolha o ambiente.');
 const groups=Object.keys(FITNESS_GROUPS).filter(k=>Array.isArray(raw.groups)&&raw.groups.includes(k)&&FITNESS_GROUPS[k].locations.includes(raw.location));
 if(!groups.length)throw Error('Escolha pelo menos uma área.');
 const equipment=FITNESS_LOCATION_EQUIPMENT[raw.location].filter(k=>Array.isArray(raw.equipment)&&raw.equipment.includes(k));
 const answers={};
 FITNESS_CATALOG.forEach(e=>{const a=raw.answers?.[e.id];if(Object.prototype.hasOwnProperty.call(FITNESS_ANSWERS,a))answers[e.id]=a});
 const method=raw.method??'free';if(!Object.prototype.hasOwnProperty.call(FITNESS_METHODS,method))throw Error('Método de treino inválido.');
 let pathId='';
 if(method==='path'){const path=fitnessPath_(raw.pathId);if(!path||!groups.includes(path.group)||!FITNESS_GROUPS[path.group].locations.includes(raw.location))throw Error('Selecione uma trilha disponível no ambiente.');pathId=path.id;}
 return {location:raw.location,groups,equipment,answers,ready:raw.ready===true,method,pathId};
}
function fitnessPlan_(raw){
 const p=fitnessClean_(raw),groups={},learning={},blocked=[];
 const experienced=id=>['ready','preferred'].includes(p.answers[id]);
 const viable=e=>e.equipment.every(k=>p.equipment.includes(k))&&e.prerequisites.every(experienced);
 const path=p.method==='path'?fitnessPath_(p.pathId):null;
 const eligible=FITNESS_CATALOG.filter(e=>p.groups.includes(e.group)&&e.locations.includes(p.location)&&(!path||path.ids.includes(e.id)));
 const chosen=new Map();
 eligible.forEach(e=>{
  const a=p.answers[e.id];if(!a||a==='avoid')return;
  if(e.studyOnly||!experienced(e.id)){(learning[e.group]||(learning[e.group]=[])).push(e);return;}
  if(!viable(e)){blocked.push({id:e.id,reason:e.equipment.some(k=>!p.equipment.includes(k))?'Equipamento ou supervisão não disponível':'Fundamentos ainda não praticados'});return;}
  if(p.ready&&experienced(e.id)){
   const k=path?e.id:e.group+':'+e.family,old=chosen.get(k);
   if(!old||a==='preferred'&&p.answers[old.id]!=='preferred')chosen.set(k,e);
  }
 });
 // A family is one movement pattern; don't assign multiple push-up/squat variants by default.
 chosen.forEach(e=>(groups[e.group]||(groups[e.group]=[])).push(e));
 return {profile:p,training:groups,learning,blocked,...fitnessMethodPlan_(p,groups,learning)};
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
 let old=idx>=0?JSON.parse(rows[idx][1]):{},record={location:p.location,groups:p.groups,answers:p.answers,method:p.method,pathId:p.pathId,equipmentByLocation:{...(old.equipmentByLocation||{}),[p.location]:p.equipment}};
 const row=[c.id,JSON.stringify(record),now_()];
 if(idx>=0)sh.getRange(idx+2,1,1,3).setValues([row]);else sh.appendRow(row);
}
function getFitnessAssistant(){
 const email=auth_();return lock_(()=>{const c=requireChar_(email);return {catalog:FITNESS_CATALOG,groups:FITNESS_GROUPS,equipment:FITNESS_EQUIPMENT,locations:FITNESS_LOCATIONS,locationEquipment:FITNESS_LOCATION_EQUIPMENT,presets:FITNESS_PRESETS,methods:FITNESS_METHODS,paths:FITNESS_PATHS,skillTree:FITNESS_SKILLS,skillStatus:fitnessSkillStatus_(),answers:FITNESS_ANSWERS,profile:fitnessReadProfile_(c)};});
}
function previewFitness(input){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),result=fitnessPlan_(input);fitnessWriteProfile_(c,result.profile);return result;});
}
function fitnessTask_(e,learning,activeSkills){
 const g=FITNESS_GROUPS[e.group],effects=[{type:'attribute',id:learning?'INT':g.attribute,difficulty:learning?'F':'M'}];
 for(const id of [g.skill,...(e.skillIds||[])])if(activeSkills.includes(id))effects.push({type:'skill',id,difficulty:learning?'F':'M'});
 return {title:(learning?'Estudar — ':'')+e.title,domain:learning?'study':'physical',
 instruction:learning?'Assista à demonstração da técnica (não à sessão inteira). Identifique a posição inicial, a execução e um erro a evitar. Foco da aula: '+e.cue+' Nesta tarefa apenas descreva o movimento; não execute nem siga metas do vídeo.':e.cue+' Faça somente a variante conhecida e adequada à orientação profissional; respire normalmente, sem prender o ar. Sem meta de séries, repetições, tempo, carga ou intensidade; pare diante de dor ou mal-estar. Não siga metas do vídeo.'+(e.equipment.length?' Confirme: '+e.equipment.map(k=>FITNESS_EQUIPMENT[k]).join(' · ')+'.':''),
 materials:[{type:'youtube',title:e.educator+' — '+e.title,videoId:e.videoId},...(e.id==='cycleout'?[{type:'youtube',title:'Global Cycling Network — técnica de frenagem',videoId:'wX4tFn4RzrU'}]:[])],effects,measurements:[],sets:0,reps:0,shareTitle:false};
}
function fitnessCampaignOptions_(options){
 const o=options||{},type=o.trainingCampaign||'none';
 if(!['none','open','closed'].includes(type))throw Error('Tipo de campanha inválido.');
 const interval=type==='open'?Number(o.interval):0;
 if(type==='open'&&(!Number.isInteger(interval)||interval<1||interval>365))throw Error('Informe um intervalo de reagendamento de 1 a 365 dias.');
 return {type,interval,study:o.studyCampaign===true,path:o.pathCampaign===true};
}
function installFitness(input,selected,options){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),plan=fitnessPlan_(input),groups=FITNESS_GROUPS,method=FITNESS_METHODS[plan.profile.method],cfg=fitnessCampaignOptions_(options);
  if(!Array.isArray(selected)||!selected.length||selected.length>30||new Set(selected).size!==selected.length||selected.some(x=>typeof x!=='string'))throw Error('Selecione os treinamentos ou aulas.');
  const path=plan.profile.method==='path'?fitnessPath_(plan.profile.pathId):null,methodKey=path?'path:'+path.id:plan.profile.method,methodName=path?path.name:method.name;
  if(cfg.path&&(!path||cfg.type!=='none'||cfg.study))throw Error('Selecione apenas a campanha fechada da trilha.');
  const selection=[];
  if(plan.profile.method==='free'){
   for(const [g,entries] of Object.entries(plan.training))selection.push({key:'training:'+g,kind:'training',id:g,title:'Treino — '+groups[g].name,attribute:groups[g].attribute,entries});
  }else{
   for(const session of plan.sessions)selection.push({key:'session:'+session.id,kind:'session',id:session.id,title:(path?'Prática':method.name)+' — '+session.title,attribute:session.attribute,entries:session.entries,missing:session.missing});
  }
  if(path){for(const stage of plan.learningSessions)selection.push({key:'learn-session:'+stage.id,kind:'learning-session',id:stage.id,title:'Estudar — '+stage.title,attribute:'INT',entries:stage.entries});selection.sort((a,b)=>path.ids.indexOf(a.id)-path.ids.indexOf(b.id));}
  else for(const [g,entries] of Object.entries(plan.learning))selection.push({key:'learning:'+g,kind:'learning',id:g,title:'Academia — aprender: '+groups[g].name,attribute:'INT',entries});
  if(selected.some(key=>!selection.some(x=>x.key===key)))throw Error('Seleção indisponível. Revise o questionário.');
  const picks=selection.filter(x=>selected.includes(x.key)),activeSkills=table_('Habilidades').filter(s=>s.ativo===true).map(s=>s.id);
  const allMissions=table_('Missoes'),allCampaigns=table_('Campanhas'),now=now_();
  const records=picks.map(x=>{
   const learn=x.kind==='learning'||x.kind==='learning-session',structured=x.kind==='session',a=x.attribute;
   const id=path?'fitness-path:'+c.id+':'+path.id+':'+(learn?'study':'practice')+':'+x.id:structured?'fitness-method:'+c.id+':'+plan.profile.method+':'+x.id+':'+x.entries.map(e=>e.id).join('.'):'fitness:'+c.id+':'+x.kind+':'+x.id+':'+x.entries.map(e=>e.id).join('.');
   const old=allMissions.find(m=>m.id===id);
   if(old){if(old.owner!==email||old.ativo!==true)throw Error('Missão arquivada ou indisponível: '+x.title);return {record:old,learn,existing:true};}
   const tasks=x.entries.map((e,i)=>{
    const task=fitnessTask_(e,learn,activeSkills);
    if(structured&&method.cue)task.instruction=method.cue+' '+task.instruction;
    if(structured&&i===0&&method.source)task.materials.push({type:'link',title:method.source.title,url:method.source.url});
    return task;
   });
   const description=learn?'Aula em vídeo sobre movimentos novos. Não exige execução física.':structured?method.description+(x.missing?.length?' Lacunas do plano: '+x.missing.join(', ')+'.':'')+' Sem metas; revise antes de iniciar.':'Treino selecionado pelo perfil pessoal. Sem metas de desempenho. Somente movimentos que você declarou conseguir realizar.';
   return {record:{id,owner:email,titulo:x.title,descricao:description,atributo:a,tarefas_json:JSON.stringify(cleanTasks_(tasks,a)),medicoes_json:'[]',referencias:'Mestre de Treino',ativo:true,atualizado_em:now},learn,existing:false};
  });
  // Prepare and validate campaigns before any write; user edits on existing templates remain authoritative.
  const campaigns=[];
  function prepareCampaign(scope,batch,type,interval){
   if(!batch.length)throw Error('Selecione missões da categoria '+(scope==='study'?'de estudo':'de treino')+' para criar a campanha.');
   if(batch.length>30)throw Error('Divida a campanha em partes menores.');
   const ids=batch.map(x=>x.record.id);
   const id='fitness-campaign:'+c.id+':'+methodKey+':'+scope+':'+type+':'+interval+':'+ids.join('|');
   const old=allCampaigns.find(x=>x.id===id);
   if(old){if(old.owner!==email||old.ativo!==true)throw Error('Campanha arquivada ou indisponível. Restaure a campanha existente.');campaigns.push({record:old,existing:true});return;}
   const title=(scope==='path'?'Trilha técnica — ':scope==='study'?'Academia — estudos: ':'Caminho de treino — ')+methodName;
   const a=scope==='study'?'INT':batch[0].record.atributo;
   const snapshots=batch.map(x=>({id:x.record.id,snapshot:missionSnapshot_(x.record)}));
   const snapshotCfg={id,title,type,interval,measurements:[],group:'preview-00000000-0000-0000-0000-000000000000',batch:snapshots};
   if(snapshots.some(x=>JSON.stringify({...x.snapshot,campaign:snapshotCfg}).length>44000))throw Error('A campanha excede o limite da planilha. Selecione menos sessões ou instale as missões separadamente.');
   campaigns.push({record:{id,owner:email,titulo:title,descricao:scope==='path'?'Estudo e prática conforme questionário, em ordem técnica. Uma aula não certifica capacidade física. Sem metas de desempenho.':scope==='study'?'Percurso de estudo; não exige prática.':'Sessões escolhidas pelo jogador; respeite condições de prática e recuperação. Não há frequência de treino ou desempenho impostos.',atributo:a,tipo:type,intervalo_dias:interval,missoes_json:JSON.stringify(ids),medicoes_json:'[]',ativo:true,atualizado_em:now},existing:false});
  }
  if(cfg.path)prepareCampaign('path',records,'closed',0);
  if(cfg.type!=='none')prepareCampaign('training',records.filter(x=>!x.learn),cfg.type,cfg.interval);
  if(cfg.study)prepareCampaign('study',records.filter(x=>x.learn),'closed',0);
  for(const x of records)if(!x.existing){write_('Missoes',x.record);activityLog_(c,'mission',false,x.record.id);}
  for(const x of campaigns)if(!x.existing){write_('Campanhas',x.record);activityLog_(c,'campaign',false,x.record.id);}
  fitnessWriteProfile_(c,plan.profile);
  return {created:records.filter(x=>!x.existing).length,existing:records.filter(x=>x.existing).length,campaignsCreated:campaigns.filter(x=>!x.existing).length,campaignsExisting:campaigns.filter(x=>x.existing).length,campaignIds:campaigns.map(x=>x.record.id)};
 });
}
