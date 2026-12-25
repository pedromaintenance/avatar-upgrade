'use strict';
const validAppUrl=value=>typeof value==='string'&&/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(value);
let installEvent=null,requestSeq=0;
const status=document.getElementById('status'),openApp=document.getElementById('openApp'),install=document.getElementById('install');
async function refresh(){
 const seq=++requestSeq;openApp.hidden=true;openApp.removeAttribute('href');status.textContent='Verificando o endereço do aplicativo…';
 try{
  const response=await fetch('./config.json',{cache:'no-store',credentials:'omit'});if(!response.ok)throw Error('Configuração indisponível');
  const config=await response.json();if(!validAppUrl(config.appUrl))throw Error('Endereço inválido');if(seq!==requestSeq)return;
  openApp.href=config.appUrl;openApp.hidden=false;status.textContent='Portal pronto. Entre com sua conta Google.';
 }catch(e){if(seq!==requestSeq)return;status.textContent='Sem conexão ou endereço indisponível. Tente atualizar quando estiver online.'}
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;install.hidden=false});
install.addEventListener('click',async()=>{if(!installEvent)return;let e=installEvent;installEvent=null;install.hidden=true;try{await e.prompt();await e.userChoice}catch{}});
window.addEventListener('appinstalled',()=>{install.hidden=true;document.getElementById('help').hidden=true});
document.getElementById('reload').addEventListener('click',refresh);
window.addEventListener('online',refresh);
window.addEventListener('offline',()=>{requestSeq++;openApp.hidden=true;openApp.removeAttribute('href');status.textContent='Você está offline. Conecte-se para entrar.'});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)document.getElementById('help').hidden=true;
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
refresh();
