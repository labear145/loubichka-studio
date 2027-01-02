/* Compteur anonyme LOUBICHKA® (24 déc 2026). Aucun cookie, aucun nom, aucun numéro, aucun identifiant de cliente.
   Compte : ouvertures, bijoux posés, étapes, et où la visite s'arrête. Outil : GoatCounter.
   CODE vide = tout est éteint, rien n'est envoyé. Les visites de Loubna (clé privée) ne sont jamais comptées. */
(function(){
var CODE='loubichka-studio';
try{if(!CODE||localStorage.getItem('lbx_vip')==='1'||navigator.webdriver&&!window.__lbctest)return}catch(e){return}
var U='https://'+CODE+'.goatcounter.com/count?e=true&rnd=',seen={},q=[],busy=false,step='sans rien toucher',n=0,left=false;
function url(k){return U+Math.random().toString(36).slice(2,8)+'&p='+encodeURIComponent(k)+'&t='+encodeURIComponent(k)}
function pump(){if(busy||!q.length)return;busy=true;var i=new Image();i.referrerPolicy='no-referrer';i.src=url(q.shift());setTimeout(function(){busy=false;pump()},350)}
function hit(k){if(seen[k])return;seen[k]=1;q.push(k);pump()}
var N={"sol": "Mini Clou Blanc", "rond": "Mini Clou Vert Rond", "trinity": "Mini Clou Vert Trinity", "baguette": "Mini Clou Vert Baguette", "izza": "Izza Earring XL", "mizza": "Mini Izza", "triple": "Sexy Earrings", "chain": "Chic Chic", "cherry": "Cherry Chain", "hc": "Handcuff", "stars": "The Stars", "lt": "Boucle Trèfle", "sun": "Sunshine Ear Cuff", "mn": "Piercing Micro", "sc": "Piercing Solitaire", "tri3": "Piercing Étoile", "tf": "Piercing Trèfle", "fl": "Piercing Fleur", "cl": "Piercing Cluster", "mq": "Piercing Marquise", "gt": "Piercing Goutte", "cr": "Piercing Couronne", "ov": "Piercing Navette", "ar": "Piercing Arc", "a5": "Piercing Arc 5 Pierres", "du": "Piercing Duo", "pr": "Piercing Poire Duo", "tb": "Piercing Trio", "bar": "Piercing Barrette", "ecl": "Piercing Éclair", "dg": "Piercing Pampille", "sk": "Piercing Skull", "dag": "Piercing Dague", "cherry2": "Cherry Chain (2)"};
function nom(id){return N[id]||id}
hit('1 · Studio ouvert');
/* d'où vient la visite : ajouter &src=story ou &src=whatsapp au lien */
try{var sr=(location.search.match(/[?&]src=([a-z0-9-]{1,20})/i)||[])[1];if(sr)hit('Vient de · '+sr.toLowerCase())}catch(e){}
var old=window.lbTrack;window.lbTrack=function(ev,d){try{
 if(ev==='CustomizeProduct'){n++;hit('2 · A posé un bijou');hit('Bijou · '+nom(d.content_ids[0]));if(n>=3)hit('3 · A composé 3 bijoux ou plus');step=n>=3?'après 3 bijoux ou plus':'après 1 ou 2 bijoux'}
 if(ev==='AddToCart'){hit('5 · Ajouté au panier');step='au panier'}
}catch(e){}return old&&old.apply(this,arguments)};
addEventListener('click',function(e){try{if(!e.isTrusted||window.__demo)return;var c=function(s){return e.target.closest&&e.target.closest(s)};
 if(c('.sdone,#gbar')&&n){hit('4 · A regardé son total');step='devant son total'}
 if(c('#cpay,#cwa,#iorder')){setTimeout(function(){if(e.defaultPrevented)return;hit('6 · A commandé sur WhatsApp');step='après la commande WhatsApp'},0)}
 else if(c('a[href*="wa.me/"]'))hit('WhatsApp ouvert');
}catch(x){}},true);
/* la conseillère : seulement l'étape ou le thème, jamais ce que la cliente écrit */
addEventListener('lbcons',function(e){hit('Conseillère · '+e.detail)});
document.addEventListener('visibilitychange',function(){if(!document.hidden||left)return;left=true;try{q.splice(0).concat(['Partie · '+step]).forEach(function(k){navigator.sendBeacon(url(k))})}catch(e){}});
})();
