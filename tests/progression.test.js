// Run: node tests/progression.test.js
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'../apps-script',file),'utf8');
const extract=source=>{const i=source.indexOf('function levelForXp_('),end=source.indexOf('\n}',i);assert.ok(i>=0&&end>i);return new Function(source.slice(i,end+2)+';return levelForXp_')()};
const server=extract(read('Code.gs')),client=extract(read('Index.html'));
const thresholds=[0,100,235,418,665,998,1447];
for(let i=0;i<thresholds.length;i++){
 const x=thresholds[i],r=server(x);
 assert.equal(r.level,i+1);assert.equal(r.start,x);assert.equal(r.progress,0);
 if(i+1<thresholds.length)assert.equal(r.next,thresholds[i+1]);
 if(i>0)assert.equal(server(x-1).level,i);
}
assert.equal(server(600).level,4);
assert.equal(server(600).remaining,65);
assert.equal(server(600).cost,247);
assert.ok(Math.abs(server(600).progress-182/247*100)<1e-9);
assert.equal(server(120,120).level,2);
for(const x of [-1,0,0.5,99,100,160,235,600,1000,10000,1000000,Number.MAX_SAFE_INTEGER,NaN,Infinity]){
 const a=server(x),b=client(x);
 assert.deepEqual(a,b);assert.ok(a.progress>=0&&a.progress<100);assert.ok(a.remaining>0);
}
let p=server(0);
for(let n=1;n<=60;n++){
 assert.equal(p.cost,Math.ceil(100*Math.pow(1.35,n-1)));
 const next=server(p.next);assert.equal(next.level,p.level+1);assert.ok(next.cost>p.cost);p=next;
}
console.log('PASS: exponential thresholds, current XP recalculation, next level, boundary and client/server parity.');
