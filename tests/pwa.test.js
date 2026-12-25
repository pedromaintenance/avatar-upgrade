const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const dir=path.join(__dirname,'../docs/app'),read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const manifest=JSON.parse(read('manifest.webmanifest')),config=JSON.parse(read('config.json'));
assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone');
for(const i of manifest.icons){let p=fs.readFileSync(path.join(dir,i.src)),[w,h]=i.sizes.split('x').map(Number);assert.equal(p.readUInt32BE(16),w);assert.equal(p.readUInt32BE(20),h)}
let context=vm.createContext({});vm.runInContext(read('app.js').split('let installEvent')[0],context);context.url=config.appUrl;assert(vm.runInContext('validAppUrl(url)',context));context.url='https://script.google.com.evil.test/macros/s/x/exec';assert(!vm.runInContext('validAppUrl(url)',context));
context.url='javascript:alert(1)';assert(!vm.runInContext('validAppUrl(url)',context));
let sw=read('sw.js');new vm.Script(sw);assert(!sw.match(/const STATIC=[^;]*config\.json/));assert.match(sw,/url.origin!==scope.origin/);assert.match(read('app.js'),/cache:'no-store'/);
console.log('PASS: manifest, actual PNG sizes, destination validation, configuration never cached.');
