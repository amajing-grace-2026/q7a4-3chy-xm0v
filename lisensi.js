/* Aktivasi offline: kode ditandatangani ECDSA P-256 oleh penjual; browser hanya menyimpan kunci publik. */
(function(){
'use strict';
var PUB='BAlqOx31scP5//EsRcLciPCT7Qg0mD2nP2hgQbhaMaDT6GvcdBfjnzf8xIKDrezTyk9qZ2nEbDPmEQfZSgcn+lE=';
var K=window.PRODUK||{},ok=false,info=null,key='amj_lis_'+K.id,en=K.lang==='en';
var T=en?{t:'Unlock Pro',p:'Paste the activation code you received after purchase.',b:'Activate',x:'Close',buy:'Buy now',soon:'Sales open soon.',bad:'That code is not valid for this app.',yes:'Pro is active'}:
{t:'Buka versi Pro',p:'Tempel kode aktivasi yang kamu terima setelah membeli.',b:'Aktifkan',x:'Tutup',buy:'Beli sekarang',soon:'Penjualan segera dibuka.',bad:'Kode tidak cocok untuk aplikasi ini.',yes:'Versi Pro aktif'};
function dec(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
async function cek(kode){try{
 var a=String(kode).replace(/\s/g,'').split('.');if(a.length!==3||a[0]!=='AMJ')return null;
 var pk=await crypto.subtle.importKey('raw',dec(PUB),{name:'ECDSA',namedCurve:'P-256'},false,['verify']),body=dec(a[1]);
 if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pk,dec(a[2]),body))return null;
 var d=JSON.parse(new TextDecoder().decode(body));
 if(d.p!==K.id&&d.p!=='*')return null;if(d.x&&Date.now()>d.x)return null;return d}catch(e){return null}}
function kabar(){document.documentElement.classList.toggle('pro',ok);window.dispatchEvent(new Event('lisensi'))}
var siap=(async function(){var s=null;try{s=localStorage.getItem(key)}catch(e){}if(s){info=await cek(s);ok=!!info}kabar()})();
function minta(alasan){var old=document.querySelector('#lisDlg');if(old)old.remove();
 var d=document.createElement('dialog');d.id='lisDlg';d.style.cssText='border:0;border-radius:16px;padding:24px;max-width:420px;width:calc(100% - 32px);font:16px/1.5 system-ui,sans-serif;color:#1c2430;background:#fff';
 d.innerHTML='<h2 style="margin:0 0 8px;font-size:21px"></h2><p class="r" style="margin:0 0 8px"></p><p style="margin:0 0 4px"><b class="h"></b></p><p class="b" style="margin:0 0 12px"></p><p style="margin:0 0 8px;font-size:14px;color:#55606e"></p><textarea rows="3" style="width:100%;box-sizing:border-box;font:13px monospace;padding:8px;border:1px solid #aab;border-radius:8px;background:#fff;color:#111"></textarea><p class="e" role="alert" style="color:#b3261e;margin:4px 0;min-height:1.4em"></p><button class="a" style="padding:11px 18px;border:0;border-radius:9px;background:#1f5eff;color:#fff;font:inherit;font-weight:700"></button> <button class="c" style="padding:11px 18px;border:1px solid #aab;border-radius:9px;background:#fff;color:#223;font:inherit"></button>';
 var q=function(s){return d.querySelector(s)};q('h2').textContent=ok?T.yes:T.t;q('.r').textContent=alasan||'';q('.h').textContent=K.harga||'';
 if(K.beli){var l=document.createElement('a');l.href=K.beli;l.target='_blank';l.rel='noopener';l.textContent=T.buy;q('.b').append(l)}else q('.b').textContent=T.soon;
 d.querySelectorAll('p')[3].textContent=T.p;q('textarea').setAttribute('aria-label',T.p);q('.a').textContent=T.b;q('.c').textContent=T.x;q('.c').onclick=function(){d.close()};
 q('.a').onclick=async function(){var v=q('textarea').value,r=await cek(v);if(!r){q('.e').textContent=T.bad;return}info=r;ok=true;try{localStorage.setItem(key,v)}catch(e){}kabar();d.close()};
 document.body.append(d);d.showModal()}
document.addEventListener('click',function(e){if(e.target.closest('[data-pro]'))minta()});
window.Lisensi={siap:siap,aktif:function(){return ok},minta:minta,info:function(){return info}};
})();
