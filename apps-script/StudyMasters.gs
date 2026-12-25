// Deterministic study-master pilot; declarative curriculum in StudyCatalog.gs.
// Questionnaire → dependency-aware plan → native mission templates + closed campaign.
const STUDY_MASTER_ANSWERS={
 new:'Ainda não estudei',
 read:'Li, mas preciso revisar',
 understand:'Consigo explicar; quero aplicar',
 applied:'Já estudei e apliquei; considero concluído',
 exclude:'Deixar de fora por enquanto'
};
const STUDY_MASTER_MODES={study:'Estudo e aplicação teórica',practice:'Estudo + atividades práticas'};
function studyMasterCatalog_(id){
 const t=STUDY_MASTER_CATALOG.find(x=>x.id===id);
 if(!t)throw Error('Trilha não disponível.');
 return t;
}
function studyMasterClean_(input){
 if(!input||typeof input!=='object')throw Error('Questionário inválido.');
 const t=studyMasterCatalog_(input.track);
 if(!Object.prototype.hasOwnProperty.call(STUDY_MASTER_MODES,input.mode))throw Error('Selecione um modo de estudo.');
 const answers={};
 for(const topic of t.topics){
  const v=input.answers?.[topic.id];
  if(!Object.prototype.hasOwnProperty.call(STUDY_MASTER_ANSWERS,v))throw Error('Responda sobre '+topic.title+'.');
  answers[topic.id]=v;
 }
 return {track:t.id,mode:input.mode,reviewApplied:input.reviewApplied===true,answers};
}
function studyMasterPlan_(input){
 const p=studyMasterClean_(input),t=studyMasterCatalog_(p.track);
 const learned=new Set(),missions=[],blocked=[],skipped=[];
 // Catalog is topologically ordered. A prerequisite is either declared applied
 // or included earlier in this closed campaign. Exclusion/unanswered never grants competence.
 for(const topic of t.topics){
  const answer=p.answers[topic.id];
  if(answer==='exclude'){skipped.push({id:topic.id,reason:'Deixado de fora'});continue;}
  if(answer==='applied'&&!p.reviewApplied){learned.add(topic.id);skipped.push({id:topic.id,reason:'Já estudado e aplicado segundo sua resposta'});continue;}
  const missing=topic.requires.filter(x=>!learned.has(x));
  if(missing.length){blocked.push({id:topic.id,missing});continue;}
  let parts=answer==='new'?['read','check','apply']:answer==='read'?['check','apply']:answer==='understand'?['apply']:['check','apply'];
  if(p.mode==='practice')parts.push('practice');
  missions.push({id:topic.id,answer,parts,title:topic.title,summary:topic.summary,requires:topic.requires});
  learned.add(topic.id);
 }
 return {track:t.id,profile:p,missions,blocked,skipped};
}
function studyMasterTasks_(track,topic,parts,skillIds){
 const labels={read:'Leitura guiada',check:'Revisão e compreensão',apply:'Aplicação e reflexão',practice:track.practiceLabel||'Prática'};
 return parts.map((part,i)=>{
  const kind=part==='practice'?(track.practiceDomain||'study'):'study',attr=['read','check'].includes(part)?'INT':'SAB',difficulty=part==='read'?'F':'M';
  const effects=[{type:'attribute',id:attr,difficulty}];
  for(const id of topic.skills.filter(k=>skillIds.includes(k)))effects.push({type:'skill',id,difficulty});
  return {title:labels[part]+' — '+topic.title,instruction:topic[part],
   domain:kind,shareTitle:false,effects,measurements:[],sets:0,reps:0,
   // Keep source references usable even when the diagnostic skips the reading task.
   materials:(i===0||track.referencesEveryTask===true)?topic.sources.map(s=>({type:'link',title:s.title,url:s.url})):[]};
 });
}
function studyMasterSheet_(){
 const name='PerfisMestres',headers=['personagem_id','trilha_id','perfil_json','atualizado_em'];
 const ss=db_();let sh=ss.getSheetByName(name);
 if(!sh){sh=ss.insertSheet(name);sh.getRange(1,1,1,headers.length).setValues([headers]);sh.setFrozenRows(1);}
 else if(sh.getLastRow()===0){sh.getRange(1,1,1,headers.length).setValues([headers]);sh.setFrozenRows(1);}
 else if(sh.getRange(1,1,1,headers.length).getValues()[0].join('|')!==headers.join('|'))throw Error('Cabeçalhos incompatíveis em PerfisMestres.');
 return sh;
}
function studyMasterProfiles_(c){
 const sh=studyMasterSheet_(),rows=sh.getLastRow()>1?sh.getRange(2,1,sh.getLastRow()-1,4).getValues():[];
 return Object.fromEntries(rows.filter(r=>r[0]===c.id).map(r=>[r[1],JSON.parse(r[2])]));
}
function studyMasterWriteProfile_(c,p){
 const sh=studyMasterSheet_(),last=sh.getLastRow(),rows=last>1?sh.getRange(2,1,last-1,4).getValues():[],i=rows.findIndex(r=>r[0]===c.id&&r[1]===p.track);
 const row=[c.id,p.track,JSON.stringify(p),now_()];
 if(i>=0)sh.getRange(i+2,1,1,4).setValues([row]);else sh.appendRow(row);
}
function getStudyMasters(){
 const email=auth_();return lock_(()=>{const c=requireChar_(email);return {catalog:STUDY_MASTER_CATALOG,answers:STUDY_MASTER_ANSWERS,modes:STUDY_MASTER_MODES,profiles:studyMasterProfiles_(c)};});
}
function previewStudyMaster(input){
 const email=auth_();return lock_(()=>{const c=requireChar_(email),plan=studyMasterPlan_(input);studyMasterWriteProfile_(c,plan.profile);return plan;});
}
function studyMasterMissionId_(c,t,m){
 return ['study-master',c.id,t.id,'v'+t.revision,m.id,m.parts.join('.')].join(':');
}
function studyMasterCampaignId_(c,t,plan){
 return ['study-campaign',c.id,t.id,'v'+t.revision,plan.missions.map(m=>m.id+'='+m.parts.join('.')).join('|')].join(':');
}
function installStudyMaster(input){
 const email=auth_();return lock_(()=>{
  const c=requireChar_(email),plan=studyMasterPlan_(input),t=studyMasterCatalog_(plan.track);
  if(!plan.missions.length)throw Error('Não há missões selecionadas. Revise o questionário.');
  const skillIds=table_('Habilidades').filter(s=>s.ativo===true).map(s=>s.id),allMissions=table_('Missoes'),allCampaigns=table_('Campanhas'),now=now_();
  const cid=studyMasterCampaignId_(c,t,plan),existingCampaign=allCampaigns.find(x=>x.id===cid);
  if(existingCampaign&&(existingCampaign.owner!==email||existingCampaign.ativo!==true))throw Error('Campanha arquivada ou indisponível. Restaure a campanha existente.');
  // Validate all records before writing any. Normal edits on already installed templates are preserved.
  const batch=plan.missions.map(m=>{
   const topic=t.topics.find(x=>x.id===m.id),id=studyMasterMissionId_(c,t,m),old=allMissions.find(x=>x.id===id);
   if(old){if(old.owner!==email||old.ativo!==true)throw Error('Missão arquivada ou indisponível: '+topic.title);return {record:old,existing:true};}
   const tasks=cleanTasks_(studyMasterTasks_(t,topic,m.parts,skillIds),t.attribute);
   return {record:{id,owner:email,titulo:(t.missionPrefix||t.master)+' — '+topic.title,descricao:topic.summary,atributo:t.attribute,tarefas_json:JSON.stringify(tasks),medicoes_json:'[]',referencias:t.title+' • '+t.edition,ativo:true,atualizado_em:now},existing:false};
  });
  const ids=batch.map(x=>x.record.id);
  // A previously installed campaign is authoritative; avoid overwriting its user edits.
  if(existingCampaign){studyMasterWriteProfile_(c,plan.profile);return {campaignId:cid,created:0,existing:ids.length,campaignCreated:false};}
  const snapshots=batch.map(x=>({id:x.record.id,snapshot:missionSnapshot_(x.record)}));
  const cfg={id:cid,title:t.title,type:'closed',interval:0,measurements:[],group:'preview',batch:snapshots};
  if(snapshots.some(x=>JSON.stringify({...x.snapshot,campaign:cfg}).length>44000))throw Error('A trilha excede o limite da planilha. Divida a seleção em campanhas menores.');
  const campaign={id:cid,owner:email,titulo:t.title+(plan.missions.length<t.topics.length?' — percurso personalizado':''),descricao:t.description+' A sequência foi gerada pelo questionário; revise e inicie quando quiser.',atributo:t.attribute,tipo:'closed',intervalo_dias:0,missoes_json:JSON.stringify(ids),medicoes_json:'[]',ativo:true,atualizado_em:now};
  for(const x of batch)if(!x.existing){write_('Missoes',x.record);activityLog_(c,'mission',false,x.record.id);}
  write_('Campanhas',campaign);activityLog_(c,'campaign',false,cid);
  studyMasterWriteProfile_(c,plan.profile);
  return {campaignId:cid,created:batch.filter(x=>!x.existing).length,existing:batch.filter(x=>x.existing).length,campaignCreated:true};
 });
}
