/* Private communal room assets and character selections. No XP or gameplay data is changed. */
const ROOM_SHEET = 'SalaComunalAssets';
function roomValidate_(p){
 const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 const png=v=>typeof v==='string'&&v.length<=600000&&/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(v);
 const fail=()=>{throw Error('Pacote da sala inválido. Use o arquivo preparado para AvatarUpgrade.');};
 if(!p||p.format!=='avatar-upgrade-room'||p.version!==1||typeof p.name!=='string'||p.name.length>100||!int(p.width,4,128)||!int(p.height,4,128)||p.tileWidth!==16||p.tileHeight!==16||!png(p.background)||!Array.isArray(p.blocked)||p.blocked.some(x=>!int(x,0,p.width*p.height-1))||!Array.isArray(p.charsets)||!p.charsets.length||p.charsets.length>40||!Array.isArray(p.events)||p.events.length>200)fail();
 const ids=new Set();
 for(const c of p.charsets){
  if(!c||typeof c.id!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(c.id)||ids.has(c.id)||c.profile!=='rm2003'||typeof c.name!=='string'||c.name.length>100||!png(c.image)||!Array.isArray(c.characters)||c.characters.length!==8||c.characters.some((x,i)=>!x||x.slot!==i||typeof x.name!=='string'||x.name.length>100))fail();
  ids.add(c.id);
 }
 const eventIds=new Set();
 for(const e of p.events){
  if(!e||typeof e.id!=='string'||e.id.length>150||eventIds.has(e.id)||typeof e.name!=='string'||e.name.length>100||!int(e.x,0,p.width-1)||!int(e.y,0,p.height-1))fail();
  eventIds.add(e.id);
  if(e.graphic&&(!ids.has(e.graphic.charset)||!int(e.graphic.slot,0,7)||!['up','right','down','left'].includes(e.graphic.direction)||!int(e.graphic.frame,0,2)))fail();
 }
 if(p.events.filter(e=>e.data?.action==='spawn').length!==1||p.events.filter(e=>e.name==='Casal'&&e.graphic).length!==1||p.events.filter(e=>e.name==='Jude'&&e.graphic).length!==1)fail();
 return p;
}
function roomAssetSheet_(){return db_().getSheetByName(ROOM_SHEET);}
function roomRead_(){
 const sh=roomAssetSheet_();if(!sh||sh.getLastRow()<2)return null;
 const rows=sh.getRange(2,1,sh.getLastRow()-1,2).getValues();
 if(rows.some((r,i)=>r[0]!==i||typeof r[1]!=='string'||!r[1].startsWith('x')))throw Error('Pacote da sala incompleto.');
 return roomValidate_(JSON.parse(rows.map(r=>r[1].slice(1)).join('')));
}
function installCommunalRoom(raw){
 const email=auth_();requireChar_(email);
 if(typeof raw!=='string'||raw.length>2500000)throw Error('Pacote muito grande.');
 const p=roomValidate_(JSON.parse(raw));
 return lock_(()=>{
  if(roomRead_())throw Error('A sala já está instalada.');
  const ss=db_(),sh=roomAssetSheet_()||ss.insertSheet(ROOM_SHEET),rows=[['ordem','conteudo']];
  for(let i=0;i<raw.length;i+=30000)rows.push([rows.length-1,'x'+raw.slice(i,i+30000)]);
  sh.getRange(1,1,rows.length,2).setValues(rows);sh.setFrozenRows(1);
  return {name:p.name};
 });
}
function roomChoice_(c){
 const raw=PropertiesService.getScriptProperties().getProperty('room_sprite_'+c.id);
 try{return raw?JSON.parse(raw):null}catch(e){return null}
}
function roomRoster_(email,c){
 const peer=socialPeers_(email)[0];
 return {mine:roomChoice_(c),peer:peer?{id:peer.id,name:peer.nome,sprite:roomChoice_(peer)}:null,name:c.nome};
}
function getCommunalRoom(){
 const email=auth_(),c=requireChar_(email);
 return {bundle:roomRead_(),...roomRoster_(email,c)};
}
function getCommunalRoomRoster(){
 const email=auth_(),c=requireChar_(email);return roomRoster_(email,c);
}
function saveCommunalSprite(sprite){
 const email=auth_(),c=requireChar_(email);
 return lock_(()=>{
  const p=roomRead_();
  if(!p||!sprite||!p.charsets.some(x=>x.id===sprite.charset)||!Number.isInteger(sprite.slot)||sprite.slot<0||sprite.slot>7)throw Error('Sprite inválido ou sala não instalada.');
  PropertiesService.getScriptProperties().setProperty('room_sprite_'+c.id,JSON.stringify({charset:sprite.charset,slot:sprite.slot}));
  return roomRoster_(email,c);
 });
}
