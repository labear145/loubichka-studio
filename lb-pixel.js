/* Pixel Meta LOUBICHKA® — relie loubichka.com au Gestionnaire de publicités.
   Pixel principal : 1649812453841707 « LOUBICHKA site », compte pub Loubna El Amri (23829772), actif seulement sur /piercing-party/.
   Événements suivis :
   - PageView : chaque page vue
   - Contact : « Réserver sur WhatsApp » ou « DM Instagram » (Piercing Party, aide, questions)
   - Schedule : réservation Piercing Party envoyée sur WhatsApp, avec le jour et l'heure
   - CustomizeProduct : un bijou posé sur l'oreille dans l'Ear Studio
   - AddToCart : un look ajouté au panier
   - InitiateCheckout : « Commander sur WhatsApp » */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
/* Le pixel LOUBICHKA site ne s'active que sur la page de réservation de la Piercing Party (choix du 12 nov 2026) */
var LB_ON=!/^\/(agenda|accueil-)/.test(location.pathname); /* à l'ouverture : actif sur tout le site sauf l'agenda privé */
/* 3 déc 2026 : ancien pixel 2216300182651479 (mauvais compte) retiré ; seul « LOUBICHKA site » reste. */
if(LB_ON){fbq('init','1649812453841707');fbq('track','PageView')}
window.lbTrack=function(ev,p){if(!LB_ON)return;try{fbq('track',ev,p||{})}catch(_){}};
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a'):null;if(!a)return;
  if(a.getAttribute('aria-disabled')==='true')return;
  var h=a.getAttribute('href')||'';
  if(a.id==='cpay'||a.id==='cwa'){window.lbTrack('InitiateCheckout',{currency:'MAD'});return}
  if(/wa\.me\/212661435742/.test(h)||/ig\.me\/m\/loubichka/.test(h)){
    window.lbTrack('Contact',{content_name:location.pathname.indexOf('piercing')>=0?'Piercing Party':'Loubichka'})}
},true);
