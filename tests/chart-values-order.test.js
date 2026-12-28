const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../apps-script/Index.html'),'utf8');
const js=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('function tableData'));
const test=new Function('assert',js.slice(js.indexOf('function tableData('),js.indexOf('async function mountCharts('))+`
const esc=x=>String(x),fmt=x=>String(x),chartJobs=[];
const labels=['25/12','26/12','28/12'],sets=[{label:'Sistólica',data:[110,125,130]},{label:'Diastólica',data:[70,null,80]}];
const output=chartPanel('Pressão','Histórico','line',labels,sets,{recentFirst:true});
assert.ok(output.includes('<tr><th>28/12</th><td>130</td><td>80</td></tr><tr><th>26/12</th><td>125</td><td>—</td></tr><tr><th>25/12</th><td>110</td><td>70</td></tr>'));
assert.deepEqual(chartJobs[0].labels,['25/12','26/12','28/12']);assert.deepEqual(chartJobs[0].sets[0].data,[110,125,130]);
const categorical=tableData(['Força','Destreza'],[{label:'XP',data:[10,20]}]);
assert.ok(categorical.indexOf('Força')<categorical.indexOf('Destreza'));
assert.equal(tableData([],[],true).includes('<tbody></tbody>'),true);
console.log('PASS: recent-first chronological tables, aligned series, unchanged graph order and categorical order');
`);
test(assert);
