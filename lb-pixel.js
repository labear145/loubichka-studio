/* Pixel Meta LOUBICHKA® — relie loubichka.com au Gestionnaire de publicités.
   Pixel principal : 1649812453841707 « LOUBICHKA site », compte pub Loubna El Amri (23829772), actif seulement sur /piercing-party/.
   Événements suivis :
   - PageView : chaque page vue
   - Contact : « Réserver sur WhatsApp » ou « DM Instagram » (Piercing Party, aide, questions)
   - Schedule : réservation Piercing Party envoyée sur WhatsApp, avec le jour et l'heure
   - CustomizeProduct : un bijou posé sur l'oreille dans l'Ear Studio
   - AddToCart : un look ajouté au panier
   - InitiateCheckout : « Commander sur WhatsApp » */
/* 18 déc 2026 : consentement (loi 09-08, délibération CNDP sur les cookies). Rien n'est chargé chez Meta avant « Accepter ».
   Le choix est gardé sur le téléphone de la visiteuse (lbx_ck : 1 = accepté, 0 = refusé). */
var LB_ON=/^\/(piercing-party|party)(\/|$)/.test(location.pathname);
var LB_CK=null;try{LB_CK=localStorage.getItem('lbx_ck')}catch(_){}
var LB_GO=false;
function lbLoad(){if(LB_GO||!LB_ON)return;LB_GO=true;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1649812453841707');fbq('track','PageView')}
function lbBanner(){if(!LB_ON||LB_CK!==null||document.getElementById('lbck'))return;
 var en=/^en/i.test(document.documentElement.lang||'')||(function(){try{return localStorage.getItem('lbx_lang')==='en'}catch(_){return false}})();
 var st=document.createElement('style');st.textContent="#lbck{position:fixed;z-index:9999;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);width:min(440px,calc(100vw - 24px));padding:16px 18px 14px;background:#0A0A0A;color:#F7F6F3;border:1px solid rgba(255,255,255,.22);box-shadow:0 18px 44px rgba(0,0,0,.6);opacity:0;transition:opacity .5s,transform .5s;font-family:Jost,Helvetica,Arial,sans-serif;text-align:center}#lbck.on{opacity:1;transform:translate(-50%,0)}#lbck p{margin:0;font-size:12px;line-height:1.55;font-weight:300;color:rgba(247,246,243,.85)}#lbck p b{display:block;margin-bottom:4px;font:400 10px/1 Jost,Helvetica,sans-serif;letter-spacing:.34em;color:#fff}#lbck sup{font-size:.55em}#lbck div{display:flex;gap:10px;margin-top:12px}#lbck button{flex:1;padding:11px 6px;font:400 9.5px Jost,Helvetica,sans-serif;letter-spacing:.24em;text-transform:uppercase;cursor:pointer}#lbck .ok{background:#F7F6F3;color:#0A0A0A;border:1px solid #F7F6F3}#lbck .no{background:none;color:#F7F6F3;border:1px solid rgba(255,255,255,.35)}";
 document.head.appendChild(st);
 var d=document.createElement('div');d.id='lbck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookies');
 d.innerHTML='<p><b>LOUBICHKA<sup>®</sup></b>'+(en?'We use cookies to measure our campaigns. Nothing is shared without your consent.':'Nous utilisons des cookies pour mesurer nos campagnes. Rien n’est partagé sans ton accord.')+'</p><div><button type="button" class="no">'+(en?'Decline':'Refuser')+'</button><button type="button" class="ok">'+(en?'Accept':'Accepter')+'</button></div>';
 document.body.appendChild(d);requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on')})});
 function set(v){LB_CK=v;try{localStorage.setItem('lbx_ck',v)}catch(_){}d.classList.remove('on');setTimeout(function(){d.remove()},500);if(v==='1')lbLoad()}
 d.querySelector('.ok').onclick=function(){set('1')};d.querySelector('.no').onclick=function(){set('0')}}
if(LB_CK==='1')lbLoad();
else if(LB_ON){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(lbBanner,1200)});else setTimeout(lbBanner,1200)}
window.lbTrack=function(ev,p){if(!LB_ON||!LB_GO)return;try{fbq('track',ev,p||{})}catch(_){}};
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a'):null;if(!a)return;
  if(a.getAttribute('aria-disabled')==='true')return;
  var h=a.getAttribute('href')||'';
  if(a.id==='cpay'||a.id==='cwa'){window.lbTrack('InitiateCheckout',{currency:'MAD'});return}
  if(/wa\.me\/212661435742/.test(h)||/ig\.me\/m\/loubichka/.test(h)){
    window.lbTrack('Contact',{content_name:location.pathname.indexOf('piercing')>=0?'Piercing Party':'Loubichka'})}
},true);
