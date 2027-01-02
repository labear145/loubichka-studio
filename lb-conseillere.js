/* Ta conseillère LOUBICHKA® (2 janv 2027)
   Styliste (compose un combo et le pose sur l'oreille) + réponses pratiques.
   Tout se passe dans le téléphone : aucune conversation n'est envoyée ni gardée. Ce qu'elle ne sait pas, elle le confie à WhatsApp.
   Pour changer une réponse : bloc FAQ. Pour changer les propositions : blocs LOBE et HAUT. */
(function(){'use strict';
var L=window.__lb,A=L&&L.adv;if(!A)return;
var q=function(s){return document.querySelector(s)},B=document.body,en=function(){return L.en()},tr=function(f,e){return en()?e:f};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,en()?',':' ')+' DH'};
var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
function ev(k){try{dispatchEvent(new CustomEvent('lbcons',{detail:k}))}catch(_){}}

/* ---------- le goût de la maison : par style, du premier lobe au quatrième ; chaque ligne est une idée ---------- */
var LOBE={
 discret:[['sol','sol','mn','mn'],['lt','sol','mn','mn'],['baguette','sol','mn','mn'],['sol','mn','mn','mn']],
 chic:[['mizza','sol','sol','mn'],['chain','sol','baguette','mn'],['mizza','baguette','sol','mn'],['chain','lt','sol','mn']],
 fort:[['izza','mizza','sol','sol'],['hc','sol','sol','mn'],['triple','chain','sol','mn'],['izza','izza','mizza','sol']],
 vert:[['rond','baguette','sol','mn'],['trinity','rond','mn','mn'],['rond','sol','mn','mn'],['mizza','rond','baguette','mn']]};
var HAUT={HX:['tf','fl','sc','mn'],FL:['tri3','fl','pr','sc','mn'],TR:['sc','mn'],CQ:{jaune:['cr','gt','mq'],blanc:['ar','a5'],rose:[]}};
var ORD=['L1','L2','L3','L4','HX','FL','TR','CQ'];

/* ---------- réponses pratiques (la maison) ---------- */
var FAQ=[
 {k:'qui',r:/\b(robot|humain\w*|ia|intelligence|bot|chatgpt|qui es|t es qui|vraie personne|are you|human|real person)\b/,f:'Je suis la conseillère digitale de la maison, pas une personne. Pour parler à Loubichka elle-même, c’est sur WhatsApp.',e:'I am the house’s digital advisor, not a person. To speak with Loubichka herself, write on WhatsApp.',w:1},
 {k:'sante',r:/infect|gonfl|\bpus\b|saign|cicatri|allerg|enceinte|douleur|\bmal\b|diabet|heal|swoll|bleed|pregnan|hurt|pain/,f:'Là, je préfère te laisser entre de bonnes mains : écris-nous sur WhatsApp, on te répond personnellement. Et si ton oreille est rouge, gonflée ou douloureuse, montre-la à un médecin. Nos bijoux sont nickel free.',e:'For this, I would rather leave you in good hands: write to us on WhatsApp for a personal answer. If your ear is red, swollen or painful, please see a doctor. Our jewellery is nickel free.',w:1},
 {k:'echange',r:/echang|retour|rembours|exchange|return|refund/,f:'Un bijou jamais porté s’échange sous 7 jours contre un autre article Loubichka. Les bijoux portés ne sont ni repris ni échangés, et il n’y a pas de remboursement.',e:'A piece never worn can be exchanged within 7 days for another Loubichka piece. Worn pieces are neither taken back nor exchanged, and there are no refunds.'},
 {k:'livraison',r:/livr|deliver|shipping|expedi|recevoir|delai/,f:function(){return 'À Casablanca, tu es livrée le jour même. Partout ailleurs au Maroc, en 24 h. La livraison est offerte dès '+fmt(A.free())+'.'},e:function(){return 'In Casablanca, same-day delivery. Everywhere else in Morocco, within 24 h. Delivery is complimentary from '+fmt(A.free())+'.'},x:/etranger|france|europe|abroad|international|espagne|paris|dubai/,xf:'Nous livrons partout au Maroc. Pour l’étranger, demande-nous sur WhatsApp : on te dira ce qui est possible.',xe:'We deliver across Morocco. For other countries, ask us on WhatsApp and we will tell you what is possible.'},
 {k:'paiement',r:/paie|payer|paye|carte bancaire|cash|espece|\bpay|payment/,f:'À Casablanca, tu paies à la livraison. Pour les autres villes, on confirme tout avec toi sur WhatsApp.',e:'In Casablanca, you pay on delivery. For other cities, we confirm everything with you on WhatsApp.'},
 {k:'cadeau',r:/carte cadeau|gift card|bon cadeau/,f:'La carte cadeau commence à 800 DH. Elle est valable sur tous les bijoux et piercings, et présentée dans son packaging cadeau.',e:'The gift card starts at 800 DH. It is valid on all jewellery and piercings, and comes in our gift packaging.',a:'gift'},
 {k:'party',r:/piercing party|me (faire )?percer|percer|perceu|mercredi|pierced|wednesday/,f:'La Piercing Party, c’est tous les mercredis, de 14 h à 20 h, au showroom de Casablanca, uniquement sur rendez-vous.',e:'The Piercing Party is every Wednesday, 2 to 8 PM, at our Casablanca showroom, by appointment only.',a:'party'},
 {k:'showroom',r:/showroom|adresse|boutique|magasin|etes ou|es ou|trouvez ou|ou (etes|es|se trouve|vous trouv)|rendez|\brdv\b|address|where are you|appointment|store/,f:'Notre showroom est à Casablanca, et il est privé : on t’y reçoit sur rendez-vous, et on te donne l’adresse à ce moment-là.',e:'Our showroom is in Casablanca and it is private: we welcome you by appointment and share the address then.',a:'rdv'},
 {k:'entretien',r:/entreti|nettoy|noirci|ternir|parfum|douche|piscine|\bmer\b|\beau\b|clean|tarnish|shower|water|care\b/,f:'Pour garder leur éclat : pas de parfum, pas d’eau de mer, pas de piscine, et chaque bijou rangé séparément.',e:'To keep their shine: no perfume, no sea water, no swimming pool, and store each piece separately.'},
 {k:'matiere',r:/matier|metal|nickel|plaque|carat|argent|laiton|massif|zircon|diamant|qualite|material|silver|solid|plated|diamond|quality/,f:'Tout est dessiné par nous et fabriqué dans nos ateliers. Les boucles d’oreilles sont plaquées or 18 carats, les piercings sont en argent 925 plaqué or 18 carats. Nickel free, avec des zircons 5A.',e:'Everything is designed by us and made in our workshops. Earrings are 18-carat gold plated, piercings are 925 silver, 18-carat gold plated. Nickel free, with 5A zircons.'},
 {k:'tige',r:/\btige|\b[68] ?mm|longueur|length|\bbar size/,f:'Nos piercings existent en tige de 6 mm ou de 8 mm. Si tu hésites, on choisit la bonne avec toi sur WhatsApp.',e:'Our piercings come with a 6 mm or 8 mm post. If you are unsure, we choose the right one with you on WhatsApp.',w:1},
 {k:'offre',r:/promo|reduc|remise|solde|\bcode\b|maison15|maison20|discount|offer/,f:function(){return A.fetes()?'Les offres spéciales de saison sont dans le menu, et s’appliquent à ton Ear ID.':'Pour ta première commande, la maison t’offre une attention de 20 % sur les boucles d’oreilles. Elle est déjà déduite dans les combos que je te propose. Les piercings n’en font pas partie.'},e:function(){return A.fetes()?'The seasonal specials are in the menu and apply to your Ear ID.':'For your first order, the house offers you 20% off earrings. It is already taken off in the combos I suggest. Piercings are not included.'}},
 {k:'commande',r:/command|achet|order|\bbuy\b/,f:'Pose tes bijoux, touche « Commander », et ton look part sur WhatsApp. On confirme tout avec toi.',e:'Place your pieces, tap “Order”, and your look goes to WhatsApp. We confirm everything with you.'}];
/* noms que la cliente peut écrire → bijou */
var NOMS=[['baguette',/baguette/],['trinity',/trinity/],['rond',/clou\w* vert|green (mini )?stud|vert rond/],['sol',/mini clou|clou blanc/],['mizza',/mini izza/],['izza',/izza/],['triple',/sexy/],['chain',/chic chic/],['cherry',/cherry/],['hc',/handcuff|menotte/],['stars',/the stars/],['lt',/boucle trefle/],['sun',/sunshine|ear ?cuff/],['mn',/micro/],['sc',/solitaire/],['tri3',/piercing etoile/],['tf',/piercing trefle/],['fl',/fleur/],['cr',/couronne/],['gt',/goutte/],['mq',/marquise/],['a5',/arc 5/],['ar',/piercing arc/],['dg',/pampille/]];

/* ---------- mise en scène ---------- */
var css=document.createElement('style');css.textContent=
'.csb{position:absolute;z-index:14;right:max(12px,env(safe-area-inset-right,0px));bottom:14px;height:40px;display:flex;align-items:center;gap:9px;padding:0 15px 0 13px;color:var(--iv);background:rgba(36,18,7,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(226,192,127,.6);border-radius:20px;font:italic 400 16px/1 var(--serif);box-shadow:0 8px 22px rgba(0,0,0,.35);transition:opacity .35s,bottom .35s cubic-bezier(.2,.7,.2,1)}'+
'.csb svg{width:15px;height:15px;color:#e2c07f}'+
'body.fs .csb{bottom:var(--wbb,22px)}body.fs.shid .csb{bottom:calc(74px + env(safe-area-inset-bottom,0px))}body.fs.shid:has(#adjh.on) .csb{bottom:calc(122px + env(safe-area-inset-bottom,0px))}'+
'body.demo .csb,body.mini .csb,body.gd .csb,body.pre .csb,body.cpk .csb,body.holes .csb,body.myear .csb,body.cons .csb{opacity:0!important;pointer-events:none!important}'+
'body.noel .csb{background:rgba(10,10,10,.82);border-color:rgba(255,255,255,.4)}'+
'#csv{position:fixed;z-index:78;left:0;right:0;bottom:0;display:flex;justify-content:center;pointer-events:none;visibility:hidden;transition:visibility 0s .5s}#csv.on{visibility:visible;transition:none}'+
'#csv .cp{position:relative;width:100%;max-width:520px;height:min(74dvh,620px);display:flex;flex-direction:column;color:var(--iv);background:linear-gradient(200deg,#4a2913 0%,#2a1408 46%,#150a04 100%);border-top:1px solid rgba(226,192,127,.45);transform:translateY(102%);transition:transform .5s cubic-bezier(.2,.7,.2,1);padding-bottom:env(safe-area-inset-bottom,0px)}'+
'body.noel #csv .cp{background:linear-gradient(200deg,#1d1c1b,#0a0a0a 60%)}'+
'#csv.on .cp{transform:none;pointer-events:auto}'+
'#csv .hd{flex:none;display:flex;align-items:center;justify-content:space-between;padding:11px 8px 9px 20px;border-bottom:1px solid var(--hair)}'+
'#csv .hd b{display:block;font:italic 400 22px/1.1 var(--serif)}#csv .hd small{display:block;margin-top:5px;font:400 11px/1.3 var(--sans);color:var(--iv2)}'+
'#csv .hd small i{font-style:normal;letter-spacing:.14em;color:var(--iv)}#csv .hd button{width:44px;height:44px;font:200 26px/1 var(--sans);color:var(--iv)}'+
'#csl{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:18px 20px 10px;display:flex;flex-direction:column;gap:12px}'+
'#csl .m{max-width:88%;font:300 15.5px/1.5 var(--sans);animation:csin .4s both}#csl .me{align-self:flex-end;padding:9px 14px;background:rgba(245,241,234,.13);border-radius:16px 16px 3px 16px;overflow-wrap:anywhere}'+
'#csl .lk{display:flex;flex-wrap:wrap;gap:8px}#csl .lk a,#csl .lk button{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid rgba(226,192,127,.6);border-radius:22px;color:var(--iv);text-decoration:none;font:400 13.5px var(--sans)}'+
'#csl .cb{border:1px solid rgba(226,192,127,.4);background:rgba(0,0,0,.18);animation:csin .5s both}#csl .cb ul{list-style:none;margin:0;padding:4px 14px}#csl .cb li{display:flex;align-items:center;gap:12px;padding:5px 0;border-bottom:1px solid var(--hair);font:300 12.5px/1.35 var(--sans);color:var(--iv2)}#csl .cb li img{width:38px;height:38px;object-fit:cover;flex:none}#csl .cb li span{flex:1}#csl .cb li b{display:block;font:400 17px/1.2 var(--serif);color:var(--iv)}#csl .cb li em{font-style:normal;color:var(--iv);white-space:nowrap}'+
'#csl .cb .t{display:flex;justify-content:space-between;align-items:baseline;padding:7px 14px;font:400 13px var(--sans)}#csl .cb .t b{font:400 21px var(--serif)}'+
'#csv s{margin-right:9px;font:300 14px var(--sans);color:var(--iv2)}#csl .cb .t.r{padding-bottom:0;color:#e2c07f}'+
'.cgo{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;padding:0 12px;background:linear-gradient(180deg,#f6e1ad 0%,#d3a24f 55%,#b07f33 100%);color:#3a2010;font:500 14px var(--sans);letter-spacing:.03em;text-decoration:none}'+
'body.cons #adjh{opacity:0!important;pointer-events:none!important}'+
'#csc.one{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#csc.one button{flex:none}#csc{flex:none;display:flex;gap:8px;padding:8px 20px 10px}#csc:not(.one){flex-wrap:wrap}#csc:empty{display:none}#csc button{min-height:44px;padding:0 16px;border:1px solid rgba(245,241,234,.34);border-radius:22px;color:var(--iv);font:400 14px var(--sans)}#csc button[aria-pressed="true"]{background:var(--iv);color:#2c170a;border-color:var(--iv)}#csc button.ok{flex:1 0 100%;border:0;background:linear-gradient(180deg,#f6e1ad,#b98a3e);color:#3a2010;font-weight:500}#csc button:disabled{opacity:.4}'+
'#csf{flex:none;display:flex;gap:8px;padding:8px 20px 14px;border-top:1px solid var(--hair)}#csf input{flex:1;min-width:0;height:46px;padding:0 14px;border:1px solid rgba(245,241,234,.28);border-radius:23px;background:rgba(0,0,0,.22);color:var(--iv);font:300 16px var(--sans);outline:none;-webkit-user-select:text;user-select:text}#csf input:focus{border-color:#e2c07f}#csf input::placeholder{color:var(--iv2)}#csf button{width:46px;height:46px;flex:none;border-radius:50%;background:var(--iv);color:#2c170a;display:flex;align-items:center;justify-content:center}#csf svg{width:19px;height:19px}'+
/* une fois le combo posé : la conseillère se fait petite, l'oreille reste visible */
'#csr{display:none}#csv.res .cp{height:auto;min-height:var(--csh,0px);justify-content:center}#csv.res .hd,#csv.res #csl,#csv.res #csc,#csv.res #csf{display:none}#csv.res #csr{display:block;padding:14px 20px 16px}#csr p{margin:0 0 12px;display:flex;justify-content:space-between;align-items:baseline;gap:12px;font:300 13px/1.4 var(--sans);color:var(--iv2)}#csr p b{font:400 23px/1 var(--serif);color:var(--iv);white-space:nowrap}#csr .two{display:flex;gap:8px;margin-top:8px}#csr .two>*{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;min-height:46px;padding:0 8px;border:1px solid rgba(245,241,234,.34);color:var(--iv);text-decoration:none;font:400 13px/1.25 var(--sans)}#csr .mod{display:block;width:100%;min-height:44px;margin:4px 0 -8px;font:400 13px var(--sans);color:var(--iv2);text-decoration:underline;text-underline-offset:4px}'+
'#csv button:focus-visible,#csv a:focus-visible,.csb:focus-visible{outline:2px solid #e2c07f;outline-offset:2px}'+
'@keyframes csin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#csl .m,#csl .cb{animation:none}#csv .cp{transition:none}}';
document.head.appendChild(css);

var btn=document.createElement('button');btn.type='button';btn.className='csb';btn.id='csb';
btn.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.9 5.6 4.4 9.1 10 10-5.600.9-9.100 4.400-10 10-.9-5.600-4.400-9.100-10-10 5.600-.9 9.100-4.400 10-10z"/></svg><span></span>';
q('#stage').appendChild(btn);
var v=document.createElement('div');v.id='csv';v.setAttribute('role','dialog');v.setAttribute('aria-hidden','true');
v.innerHTML='<div class="cp"><div class="hd"><div><b></b><small></small></div><button type="button" id="csx">×</button></div><div id="csl" aria-live="polite"></div><div id="csc"></div><form id="csf"><input id="csi" maxlength="240" autocomplete="off" enterkeyhint="send"><button type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form><div id="csr"></div></div>';
document.body.appendChild(v);
['pointerdown','pointerup','pointermove','touchstart','touchend','mousedown','mouseup','dblclick'].forEach(function(n){btn.addEventListener(n,function(e){e.stopPropagation()})});

var list=q('#csl'),chips=q('#csc'),S=null,lg='',step='',last=null,busy=false,turn=0,wasFs=false;
function fresh(){return{spots:null,style:null,occ:null,gold:null,max:0,want:[],seed:0}}
function lab(){btn.querySelector('span').textContent=tr('Ta conseillère','Your stylist');v.setAttribute('aria-label',tr('Ta conseillère Loubichka','Your Loubichka stylist'));
 q('#csv .hd b').textContent=tr('Ta conseillère','Your stylist');q('#csv .hd small').innerHTML='<i>LOUBICHKA<sup class="r">®</sup></i> · '+tr('conseillère digitale','digital stylist');
 q('#csi').placeholder=tr('Écris-moi ta question…','Write your question…');q('#csi').setAttribute('aria-label',q('#csi').placeholder);q('#csx').setAttribute('aria-label',tr('Fermer','Close'));q('#csf button').setAttribute('aria-label',tr('Envoyer','Send'))}
function down(){list.scrollTop=list.scrollHeight}
function me(t){var d=document.createElement('div');d.className='m me';d.textContent=t;list.appendChild(d);down()}
function say(t){var d=document.createElement('div');d.className='m';d.textContent=t;list.appendChild(d);down();return d}
function acts(a){var d=document.createElement('div');d.className='lk';a.forEach(function(x){var e=document.createElement(x.h?'a':'button');e.textContent=x.t;if(x.h){e.href=x.h;e.target='_blank';e.rel='noopener'}else{e.type='button';e.onclick=x.f}d.appendChild(e)});list.appendChild(d);down()}
function wa(t,x){return{t:t,h:A.wa(x)}}
function opts(a,one){chips.innerHTML='';chips.classList.toggle('one',!!one);chips.scrollLeft=0;a.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];if(x[2])b.className=x[2];b.onclick=function(){if(!busy)x[1](b)};chips.appendChild(b)});down()}

/* ---------- la conversation ---------- */
var STY=function(){return[[tr('Discret et fin','Fine and discreet'),'discret'],[tr('Chic','Chic'),'chic'],[tr('Affirmé','Bold'),'fort'],[tr('Émeraude','Emerald'),'vert']]};
var OCC=function(){return[[tr('Tous les jours','Every day'),'jour'],[tr('Une soirée','An evening out'),'soir'],[tr('Un mariage','A wedding'),'mariage'],[tr('Pour offrir','A gift'),'offrir']]};
var ORS=function(){return[[tr('Or rose','Rose gold'),'rose'],[tr('Or jaune','Yellow gold'),'jaune'],[tr('Or blanc','White gold'),'blanc']]};
function home(){step='home';opts([[tr('Compose mon combo','Compose my combo'),function(){me(tr('Compose mon combo','Compose my combo'));next()},'ok'],
 [tr('Livraison','Delivery'),function(){ask(tr('Livraison','Delivery'))}],[tr('Matières','Materials'),function(){ask(tr('Matières','Materials'))}],[tr('Me faire percer','Get pierced'),function(){ask(tr('Me faire percer','Get pierced'))}],[tr('Showroom','Showroom'),function(){ask('Showroom')}]])}
function next(){
 if(!S.spots){step='spots';say(tr('Avec plaisir. Parle-moi de ton oreille : combien de trous au lobe, et en as-tu plus haut ?','With pleasure. Tell me about your ear: how many lobe piercings, and any higher up?'));return pickSpots()}
 if(!S.style){step='style';say(tr('Quel style te ressemble ?','Which style is you?'));return opts(STY().map(function(x){return[x[0],function(){me(x[0]);S.style=x[1];next()}]}))}
 if(!S.occ){step='occ';say(tr('Et c’est pour quelle occasion ?','And what is the occasion?'));return opts(OCC().map(function(x){return[x[0],function(){me(x[0]);S.occ=x[1];next()}]}))}
 if(!S.gold){step='gold';say(tr('Ton or préféré ?','Your favourite gold?'));return opts(ORS().map(function(x){return[x[0],function(){me(x[0]);S.gold=x[1];next()}]}))}
 propose()}
function pickSpots(){var n=1,up={},T=[['HX',tr('Hélix','Helix')],['FL','Flat'],['TR','Tragus'],['CQ','Conch']];chips.innerHTML='';chips.classList.remove('one');
 function add(t,on,f,c){var b=document.createElement('button');b.type='button';b.textContent=t;if(c)b.className=c;else b.setAttribute('aria-pressed',on);b.onclick=f;chips.appendChild(b)}
 (function draw(){chips.innerHTML='';[1,2,3,4].forEach(function(k){add(k+tr(k>1?' trous':' trou',k>1?' lobes':' lobe'),n===k,function(){n=k;draw()})});
  T.forEach(function(x){add(x[1],!!up[x[0]],function(){up[x[0]]=!up[x[0]];draw()})});
  add(tr('C’est mon oreille','This is my ear'),0,function(){S.spots=ORD.filter(function(k){return k[0]==='L'?+k[1]<=n:up[k]});me(ear(S.spots));next()},'ok');down()})()}
function ear(s){var n=s.filter(function(k){return k[0]==='L'}).length,h=s.filter(function(k){return k[0]!=='L'}).map(A.spot);return (n?n+tr(n>1?' trous au lobe':' trou au lobe',n>1?' lobe piercings':' lobe piercing'):'')+(n&&h.length?' + ':'')+h.join(', ')}

/* compose un plan [[bijou, emplacement]…] ; chaque nouvelle idée change de ligne */
function plan(seed){var st=S.style||'chic',rows=LOBE[st].slice(),c=S.gold,i=0,out=[];
 if(S.occ==='soir'&&st==='chic')rows=[rows[1],rows[3],rows[0],rows[2]];
 if(S.occ==='mariage'&&st==='discret')rows=[rows[2],rows[0],rows[1],rows[3]];
 var row=rows[seed%rows.length];
 S.spots.forEach(function(k){var id=null;
  if(k[0]==='L')id=row[+k[1]-1];
  else{var p=HAUT[k];p=p.length===undefined?p[c]:p.filter(function(x){return A.has(x,c)});if(p.length)id=p[(seed+(i++))%Math.max(1,Math.min(p.length,2))]}
  if(id)out.push([id,k])});
 S.want.forEach(function(w){if(out.some(function(o){return o[0]===w}))return;var s=out.find(function(o){return A.ok(w,o[1])&&S.want.indexOf(o[0])<0});if(s)s[0]=w});
 return out}
function find(){var best=null,k,p,pr;for(k=0;k<4;k++){p=plan(S.seed+k);if(!p.length)return null;pr=A.price(p,S.gold);if(!S.max||pr<=S.max){S.seed+=k;return{p:p,t:pr}}if(!best||pr<best.t)best={p:p,t:pr}}
 /* budget serré : on garde le premier bijou et on allège */
 for(k=0;k<8;k++){p=plan(S.seed+k%4);while(p.length>1&&A.price(p,S.gold)>S.max)p.pop();pr=A.price(p,S.gold);if(pr<=S.max)return{p:p,t:pr,cut:1}}
 p=[['mn',S.spots[0]]];pr=A.price(p,S.gold);return pr<=S.max?{p:p,t:pr,cut:1}:{p:p,t:pr,over:1}}
function why(r){var o=S.occ,s=S.style,a={discret:tr('Des pièces fines, posées comme des points de lumière.','Fine pieces, set like points of light.'),chic:tr('Une pièce qui accroche le regard au premier lobe, puis de la lumière.','One piece to catch the eye on the first lobe, then light.'),fort:tr('Du volume devant, et des pierres pour l’équilibre.','Volume in front, and stones for balance.'),vert:tr('Le vert émeraude en vedette, et un peu de blanc pour le faire vibrer.','Emerald green in the lead, with a touch of white to make it glow.')}[s],b={jour:tr(' Tu peux le porter du matin au soir.',' You can wear it from morning to night.'),soir:tr(' Cheveux attachés, c’est tout ce qu’il te faut.',' Hair up, and that is all you need.'),mariage:tr(' Lumineux sur les photos, sans voler la vedette à la tenue.',' Luminous in photos, without stealing the scene from the dress.'),offrir:tr(' On te le prépare dans notre packaging cadeau.',' We prepare it in our gift packaging.')}[o]||'';
 return(r.p.length>1?a:tr('Une seule pièce, bien choisie.','A single piece, well chosen.'))+b}
function red(){return A.fetes()?tr('Offre sur les boucles d’oreilles','Offer on earrings'):tr('−20 % sur les boucles d’oreilles','20% off earrings')}
function propose(){step='combo';var r=find();if(!r){say(tr('En or rose, je n’ai pas encore de piercing pour le conch. Essaie en or jaune ou en or blanc.','In rose gold, I do not have a conch piercing yet. Try yellow or white gold.'));S.gold=null;return next()}
 last=r;
 if(r.over&&!S.soft)say(tr('Notre première pièce est à ','Our first piece is ')+fmt(r.t)+tr('. Je te la montre quand même.','. Let me show it to you anyway.'));
 else if(r.cut)say(tr('J’ai composé au plus juste pour rester dans ton budget. Tu pourras compléter plus tard.','I kept it light to stay within your budget. You can add to it later.'));
 say(why(r));
 if(S.spots.indexOf('CQ')>=0&&S.gold==='rose')say(tr('Pour le conch, nos piercings existent en or jaune et en or blanc seulement : je l’ai laissé libre.','For the conch, our piercings come in yellow and white gold only, so I left it free.'));
 var full=A.full(r.p,S.gold),d=document.createElement('div');d.className='cb';d.innerHTML='<ul>'+A.lines(r.p,S.gold).map(function(x){return'<li><img src="'+x.img+'" alt=""><span><b>'+x.n+(x.q>1?' × '+x.q:'')+'</b>'+x.g+' · '+x.at.join(', ')+(x.pair?tr(' · la paire',' · the pair'):'')+'</span><em>'+fmt(x.p)+'</em></li>'}).join('')+'</ul>'+(full>r.t?'<div class="t r"><span>'+red()+'</span><span>− '+fmt(full-r.t)+'</span></div>':'')+'<div class="t"><span>'+tr('Ton combo','Your combo')+'</span><b>'+(full>r.t?'<s>'+fmt(full)+'</s>':'')+fmt(r.t)+'</b></div>';
 var g=document.createElement('button');g.type='button';g.className='cgo';g.textContent=tr('Essayer sur l’oreille','Try it on');g.onclick=function(){wear(r)};d.appendChild(g);list.appendChild(d);down();
 opts([[tr('Une autre idée','Another idea'),function(){me(tr('Une autre idée','Another idea'));S.seed++;S.want=[];propose()}],[tr('Plus doux en prix','A gentler price'),function(){me(tr('Plus doux en prix','A gentler price'));S.max=Math.max(100,last.t-100);S.soft=1;S.seed=0;S.want=[];propose()}],[tr('Changer d’or','Change the gold'),function(){S.gold=null;next()}],[tr('Recommencer','Start again'),function(){S=fresh();me(tr('Recommencer','Start again'));next()}]].filter(function(x,i){return i!==1||r.t>300}),1);ev('Combo proposé')}
async function wear(r){if(busy)return;busy=true;var my=turn;q('#csi').blur();var R=q('#csr'),items=A.lines(r.p,S.gold),u=S.gold;
 v.classList.add('res');R.innerHTML='<p><span>'+tr('Je compose…','Composing…')+'</span></p>';
 /* l'oreille entière au-dessus du panneau : on quitte le grand écran le temps de regarder */if(B.classList.contains('fs')){q('#fsb').click();wasFs=true}
 var fitR=function(){v.style.setProperty('--csh',Math.max(0,innerHeight-q('.sheet').getBoundingClientRect().top)+'px')};fitR();setTimeout(fitR,700);
 try{await A.put(r.p,u)}catch(_){}busy=false;if(my!==turn)return;ev('Combo essayé');
 R.innerHTML='<p><span>'+tr('Ton combo est posé.','Your combo is on.')+(A.tot()>A.due()?'<br>'+red():'')+'</span><b>'+(A.tot()>A.due()?'<s>'+fmt(A.tot())+'</s>':'')+fmt(A.due())+'</b></p><button type="button" class="cgo">'+tr('Commander mon combo','Order my combo')+'</button><div class="two"><a target="_blank" rel="noopener">'+tr('Réserver au showroom','Book the showroom')+'</a><button type="button">'+tr('Une autre idée','Another idea')+'</button></div><button type="button" class="mod">'+tr('L’ajuster moi-même','Adjust it myself')+'</button>';
 R.querySelector('.cgo').onclick=function(){ev('Commander');close();setTimeout(A.order,300)};
 R.querySelector('a').href=A.wa(tr('Bonjour Loubichka, je souhaite prendre rendez-vous au showroom pour essayer ce combo :\n','Hello Loubichka, I would like a showroom appointment to try this combo:\n')+items.map(function(x){return'• '+x.n+(x.q>1?' × '+x.q:'')+' · '+x.g+' · '+x.at.join(', ')}).join('\n')+'\n'+tr('Total : ','Total: ')+fmt(A.due()));
 R.querySelector('.two button').onclick=function(){v.classList.remove('res');S.seed++;S.want=[];me(tr('Une autre idée','Another idea'));propose()};
 R.querySelector('.mod').onclick=close}

/* ---------- comprendre ce qu'elle écrit ---------- */
function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/\s+/g,' ').trim()}
var NB={un:1,une:1,one:1,deux:2,two:2,trois:3,three:3,quatre:4,four:4};
function read(s){var got=0,m,sp={},n=0;
 if((m=s.match(/(\d|\bun|\bune|deux|trois|quatre|one|two|three|four)\s*(trous?|piercings?|lobes?|holes?)/))&&!/\b(un|une|one) piercings?\b/.test(s)){n=Math.min(4,NB[m[1]]||+m[1]||0)}
 [['HX',/helix/],['FL',/\bflat\b/],['TR',/tragus/],['CQ',/conch|conque/]].forEach(function(x){if(x[1].test(s))sp[x[0]]=1});
 if(n||Object.keys(sp).length){var lob=n||(S.spots?S.spots.filter(function(k){return k[0]==='L'}).length:/lobe/.test(s)?1:0);S.spots=ORD.filter(function(k){return k[0]==='L'?+k[1]<=lob:sp[k]});got=1}
 [['vert',/\bvert|emeraude|green|emerald/],['discret',/discret|\bfine?s?\b|minimal|simple|delicat|subtle/],['fort',/affirm|rock|audac|\bosee?\b|voyant|\bbold\b|grosse|\bxl\b/],['chic',/\bchic\b(?! chic)|elegan|class|glam/]].some(function(x){if(x[1].test(s.replace(/chic chic/g,''))){S.style=x[0];return got=1}});
 [['soir',/soiree|\bsoir\b|diner|\bfete|party night|evening/],['mariage',/mariage|fiancail|wedding/],['offrir',/offrir|cadeau|anniversaire|\bgift\b|birthday/],['jour',/quotidien|tous les jours|bureau|travail|every ?day|work\b/]].some(function(x){if(x[1].test(s)){S.occ=x[0];return got=1}});
 [['rose',/\brose\b/],['jaune',/jaune|yellow/],['blanc',/or blanc|white gold|argente/]].some(function(x){if(x[1].test(s)){S.gold=x[0];return got=1}});
 if(m=s.match(/(\d[\d .]{1,6})\s*(dh|dhs|mad|dirham)/)){var b=+m[1].replace(/[ .]/g,'');if(b>=100){S.max=b;S.seed=0;got=1}}
 return got}
function ask(t){me(t);var s=norm(t),f,w,a,bare=/\bpiercings?\b|compos|conseil|combo|\blook\b|propose|aide moi|idee|suggest|advice|style me/;
 var hello=/^(bonjour|bonsoir|salut|salam|hello|hi|coucou|hey)\b/.test(s);
 var nom=NOMS.find(function(x){return x[1].test(s)}),prix=/prix|combien|coute|tarif|how much|price|cost/.test(s);
 /* ne pas prendre « me faire percer » ou « carte cadeau » pour une consigne de style */
 f=FAQ.find(function(x){return x.r.test(s)});
 if(f&&!(bare.test(s)&&f.k==='commande')){if(f.k==='party'&&/\d|deux|trois/.test(s)&&bare.test(s))f=null}
 if(f&&nom&&prix)f=null;
 if(f){var ab=f.x&&f.x.test(s),x=ab?tr(f.xf,f.xe):tr(f.f,f.e);say(typeof x==='function'?x():x);ev('Question · '+f.k);a=[];
  if(f.a==='party')a.push({t:tr('Réserver ma place','Book my spot'),f:function(){close();setTimeout(A.party,300)}});
  if(f.a==='rdv')a.push(wa(tr('Prendre rendez-vous','Book an appointment'),tr('Bonjour Loubichka, j’aimerais prendre un rendez-vous au showroom.','Hello Loubichka, I would like a showroom appointment.')));
  if(f.a==='gift')a.push({t:tr('Voir la carte cadeau','See the gift card'),f:function(){close();setTimeout(A.gift,300)}});
  if(f.w||ab)a.push(wa(tr('Écrire sur WhatsApp','Write on WhatsApp'),tr('Bonjour Loubichka, ','Hello Loubichka, ')+t));
  if(a.length)acts(a);if(step==='home'||step==='combo'||step==='')home();return}
 if(nom&&prix){var i=A.info(nom[0]),n1=A.net(nom[0],1,2),f1=i.po?i.pp:i.p;say(i.n+(i.po?tr(' : ',': ')+fmt(i.pp)+tr(' la paire.',' the pair.'):tr(' : ',': ')+fmt(i.p)+tr(' l’unité',' each')+(i.pp?tr(', ',', ')+fmt(i.pp)+tr(' la paire.',' the pair.'):'.'))+(n1<f1?tr(' Avec l’attention de 20 %, ',' With your 20% courtesy, ')+fmt(n1)+(i.po?tr(' la paire.',' the pair.'):tr(' l’unité.',' each.')):''));acts([{t:tr('Composer avec ce bijou','Compose with this piece'),f:function(){if(!busy){S.want=[nom[0]];next()}}}]);return}
 if(S.soft){S.max=0;S.soft=0}var g=read(s);if(g)S.want=[];if(nom){S.want=[nom[0]];g=1}
 if(g||bare.test(s)){if(step==='combo')S.seed=0;return next()}
 if(prix){say(tr('Nos piercings commencent à 300 DH, nos boucles d’oreilles à 500 DH l’unité. Donne-moi ton budget, par exemple « 1 500 DH », et je compose avec.','Our piercings start at 300 DH, our earrings at 500 DH each. Give me your budget, for example “1500 DH”, and I will compose with it.'));return}
 if(hello){say(tr('Bonjour et bienvenue. On compose ton oreille, ou tu as une question ?','Hello and welcome. Shall we compose your ear, or do you have a question?'));return home()}
 if(/^(merci|thank|thanks|shukran|choukran)/.test(s)){say(tr('Avec plaisir.','My pleasure.'));return}
 /* hors de ce qu'elle sait : on ne devine pas */
 say(tr('Je ne veux pas te répondre au hasard. Loubichka te le dira elle-même sur WhatsApp, ta question est déjà écrite.','I would rather not guess. Loubichka will tell you herself on WhatsApp, and your question is already written.'));acts([wa(tr('Poser ma question','Ask my question'),tr('Bonjour Loubichka, ','Hello Loubichka, ')+t)]);ev('Question · confiée à WhatsApp');if(step==='home')home()}

function open(){if(window.__demo||busy)return;try{window.LBG&&window.LBG.stop(true)}catch(_){}L.mini.desel();lab();B.classList.add('cons');v.classList.add('on');v.setAttribute('aria-hidden','false');
 if(!S||lg!==en()){lg=en();S=fresh();list.innerHTML='';say(tr('Bonjour. Décris-moi ton oreille, ton style, ton occasion : je compose ton combo et je te le pose dessus. Tu peux aussi me poser toutes tes questions.','Hello. Tell me about your ear, your style, your occasion: I compose your combo and set it on. You can also ask me anything.'));home()}
 v.classList.remove('res');down();ev('Ouverte')}
function close(){turn++;q('#csi').blur();v.classList.remove('on');v.setAttribute('aria-hidden','true');B.classList.remove('cons');if(wasFs){wasFs=false;if(!B.classList.contains('fs'))q('#fsb').click()}setTimeout(function(){if(!v.classList.contains('on'))v.classList.remove('res')},500)}
btn.onclick=function(e){e.stopPropagation();open()};q('#csx').onclick=close;
q('#csf').onsubmit=function(e){e.preventDefault();var i=q('#csi'),t=i.value.trim();if(!t||busy)return;i.value='';ask(t)};
addEventListener('keydown',function(e){if(e.key==='Escape'&&v.classList.contains('on'))close()});
/* clavier du téléphone : le champ reste au-dessus */
if(window.visualViewport){var vv=window.visualViewport,fit=function(){var k=Math.max(0,innerHeight-vv.height-vv.offsetTop);if(k<80)k=0;v.style.bottom=k+'px';q('#csv .cp').style.maxHeight=k?(vv.height-10)+'px':'';if(k)down()};vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit)}
lab();setInterval(function(){if(!v.classList.contains('on'))lab()},1500);
window.LBCONS={open:open,close:close};
})();
