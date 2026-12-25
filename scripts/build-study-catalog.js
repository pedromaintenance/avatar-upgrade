// Run: node scripts/build-study-catalog.js [--check]
// No npm dependencies. The source of truth is the versioned JSON of each public curriculum.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),dir=path.join(root,'docs','masters'),out=path.join(root,'apps-script','StudyCatalog.gs');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json')&&f!=='schema.json').sort();
if(!files.length)throw Error('No study catalog files.');
const slugs=new Set(),fail=(message)=>{throw Error(message)},slug=x=>typeof x==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x),str=(x,max=3000)=>typeof x==='string'&&x.trim().length>0&&x.length<=max,https=x=>typeof x==='string'&&x.length<=2000&&/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(?:[/?#][^\s<>"']*)?$/.test(x);
const data=files.map(file=>{
 const t=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
 const where=file+': ';
 if(t.schemaVersion!==1||!slug(t.id)||slugs.has(t.id)||!Number.isInteger(t.revision)||t.revision<1)fail(where+'invalid or duplicate track identifier');
 if(file!==t.id+'.json')fail(where+'filename must match track ID');
 slugs.add(t.id);
 for(const [k,max] of Object.entries({master:120,title:150,missionPrefix:45,practiceLabel:55,description:1500,edition:500}))if(!str(t[k],max))fail(where+'invalid '+k);
 if(!['FOR','DES','CON','INT','SAB','CAR'].includes(t.attribute)||!['study','magic','care'].includes(t.practiceDomain)||!https(t.source))fail(where+'invalid attribute, practice domain or source URL');
 if(!Array.isArray(t.topics)||!t.topics.length||t.topics.length>12)fail(where+'expected 1–12 topics (campaign snapshot limit applies)');
 let seen=new Set();
 for(const e of t.topics){
  if(!slug(e.id)||seen.has(e.id)||!str(e.title,100)||!str(e.summary,600))fail(where+'invalid topic id/title/summary');
  if(!Array.isArray(e.requires)||new Set(e.requires).size!==e.requires.length||!e.requires.every(x=>seen.has(x)))fail(where+e.id+' invalid prerequisites (order prerequisites first)');
  seen.add(e.id);
  if(!Array.isArray(e.skills)||new Set(e.skills).size!==e.skills.length||!e.skills.every(slug))fail(where+e.id+' invalid skill identifiers');
  if(!Array.isArray(e.sources)||e.sources.length<1||e.sources.length>8||!e.sources.every(x=>str(x.title,150)&&https(x.url)))fail(where+e.id+' invalid source links');
  for(const k of ['read','check','apply','practice'])if(!str(e[k],1500))fail(where+e.id+' invalid task '+k);
 }
 return t;
});
const text='// Generated from docs/masters/*.json; run node scripts/build-study-catalog.js.\nconst STUDY_MASTER_CATALOG='+JSON.stringify(data,null,2)+';\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(out,'utf8')!==text)fail('StudyCatalog.gs out of sync. Rebuild it.');
 console.log('Catalog verified: '+data.length+' track(s).');
}else{fs.writeFileSync(out,text);console.log('Built '+data.length+' track(s): '+out);}
