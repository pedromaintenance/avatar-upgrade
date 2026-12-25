// Generate the public, read-only fitness catalog; never read the private spreadsheet.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'apps-script','Fitness.gs'),'utf8');
const catalog=new Function(src+'\nreturn {locations:FITNESS_LOCATIONS,locationEquipment:FITNESS_LOCATION_EQUIPMENT,equipment:FITNESS_EQUIPMENT,presets:FITNESS_PRESETS,groups:FITNESS_GROUPS,methods:FITNESS_METHODS,patterns:FITNESS_PATTERNS,paths:FITNESS_PATHS,skillTree:FITNESS_SKILLS,exercises:FITNESS_CATALOG.map(e=>({...e,materials:fitnessTask_(e,true,[]).materials}))};')();
const out=path.join(root,'docs','fitness','catalog.json'),text=JSON.stringify(catalog,null,2)+'\n';
if(process.argv.includes('--check')){if(fs.readFileSync(out,'utf8')!==text)throw Error('Public fitness catalog out of sync');}
else fs.writeFileSync(out,text);
console.log('Fitness catalog: '+catalog.exercises.length+' movements, '+Object.keys(catalog.groups).length+' areas.');
