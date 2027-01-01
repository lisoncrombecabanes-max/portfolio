(function(){
'use strict';
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var $=function(s){return document.querySelector(s)};
var LI='https://www.linkedin.com/feed/update/urn:li:activity:',PU='https://www.linkedin.com/pulse/',SB='https://lisoncrombcabanes.substack.com/p/';
var SIMG='https://substackcdn.com/image/fetch/w_800,c_limit,f_jpg,q_auto:good/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F';
var ART=[
['chanel','Chanel vs Dior : deux défilés, un top et un flop',LI+'7538211208785494017/'],
['sapin','Le sapin de Castelbajac aux Galeries Lafayette, et ce qu’il dit de 2027',LI+'7535999230503743489/'],
['parenthese','Une parenthèse enchantée à Paris',PU+'une-parenth%C3%A8se-enchant%C3%A9e-%C3%A0-paris-lison-cromb%C3%A9-cabanes-htlme/'],
['valeurs','Aimer le luxe et défendre des valeurs de partage',LI+'7437056119677628416/'],
['badbunny','Le look de Bad Bunny au Super Bowl',LI+'7426901968473849857/'],
['dior','Dior Homme : l’héritage Poiret sublimé',PU+'dior-homme-lh%C3%A9ritage-poiret-sublim%C3%A9-lison-cromb%C3%A9-cabanes-s1cve/'],
['dg','Dolce & Gabbana : un « Portrait de l’Homme » sans relief ?',LI+'7418998405395517440/'],
['fastfashion','La mode de demain face à l’attrait des jeunes pour la fast fashion',PU+'la-mode-de-demain-face-%C3%A0-lattrait-pour-fast-fashion-cromb%C3%A9-cabanes-tqpje/'],
['bardot','Brigitte Bardot : héritage stylistique et controverses',LI+'7410997336937644032/']];
var ANNEE=PU+'nouvelle-ann%C3%A9e-nouveau-style-lison-cromb%C3%A9-cabanes-w0qpe/';
var TR=[
['Dress to play','Chapitre 1 : le playful',SB+'dress-to-play',SIMG+'e8f279e8-adbf-4cd1-9fe5-4b5f84cdd5b1_1452x818.png',
 'Années 80-90, babydoll, latex et vinyle, pastels, turquoise et jaune beurre.','Retour du Y2K : écouteurs filaires, stickers, paillettes.','Anxiété face à la tech et nostalgie de l’enfance.','Maximalisme et nostalgie, bonnets à visière, jeans à strass.'],
['SEXposition','Chapitre 2 : le sexy',SB+'sexposition',SIMG+'c786e54b-ac42-4a90-9ad9-fb234ae254a4_1576x884.png',
 'Lingerie portée dessus, tailles très basses, dos et décolletés mis en lumière.','Rouge à lèvres, bijoux de hanches, talons à plumes.','Moins d’acheteurs du luxe et lassitude du quiet luxury.','Découvertes précises et modulables, croco, transparence.'],
['Corps à l’ouvrage','Chapitre 3 : l’arty',SB+'corps-a-louvrage',SIMG+'87c2aa2e-9934-4050-846e-b9f881b452a6_1580x890.png',
 'Dentelle, crochet, corsets, paniers et tournures.','Bohème et références culturelles que l’on porte sur soi.','Face à l’IA générative, le savoir-faire devient précieux.','Rococo, bloomers, textiles d’Inde, akwete et bijoux africains.']];
var ROT=[-3,2,-1.5,2.5,-2,1.5];
function clip(a,i){var c=el('a','clip');c.href=a[2];c.target='_blank';c.rel='noopener';c.style.setProperty('--r',ROT[i%6]+'deg');c.style.setProperty('--d',(i*.1)+'s');
c.innerHTML='<div class="ph"><img loading="lazy" alt="" src="'+a[0]+'.webp"></div><b>'+a[1]+'</b><small>LinkedIn</small>';return c}
function more(s,label,url){var l=el('p','steps');l.style.marginTop='34px';var k=el('a','',label);k.href=url;k.target='_blank';k.rel='noopener';k.style.color='inherit';l.appendChild(k);s.appendChild(l)}
window.v4articles=function(g){var s=el('div','show4'),Y=['annee','Nouvelle année, nouveau style : les tendances 2026',ANNEE],n=0;
[['Histoire de la mode',[ART[5],ART[8]]],['Analyses de défilés',[ART[0],ART[6],ART[2]]],['Tendances & prédictions',[Y,ART[1]]],['Mode & société',[ART[3],ART[4],ART[7]]]].forEach(function(c){
s.appendChild(el('h4','cat4',c[0]));var w=el('div','clips');c[1].forEach(function(a){w.appendChild(clip(a,n++%6))});s.appendChild(w)});
more(s,'Mon LinkedIn →','https://www.linkedin.com/in/lison-crombe-cabanes');g.appendChild(s)};
window.v4prev=function(g){var s=el('div','show4','<p class="steps">Analyse du printemps-été 2027, « le goût retrouvé de l’excès », en trois chapitres, des défilés à la rue jusqu’aux prévisions.</p>'),w=el('div','trio');
TR.forEach(function(a,i){var c=el('a','clip');c.href=a[2];c.target='_blank';c.rel='noopener';c.style.setProperty('--r',[-1.2,.8,-.6][i]+'deg');c.style.setProperty('--d',(i*.18)+'s');
c.innerHTML='<div class="ph"><img alt="" src="'+a[3]+'"></div><b>'+a[0]+'</b><small>'+a[1]+'</small>';
c.querySelector('img').onerror=function(){this.remove()};w.appendChild(c)});s.appendChild(w);
more(s,'Mon Substack →','https://substack.com/@lisoncrombcabanes/notes');g.appendChild(s)};

/* magazines : feuilleter */
window.v4mags=function(list){var w=el('div','covers');list.forEach(function(p){var b=el('button'),im=el('img');im.src=p[0];im.alt='Magazine';b.appendChild(im);b.onclick=function(){book(p)};w.appendChild(b)});return w};
function book(p){var o=el('div');o.id='flipb';var bk=el('div','bk'),n=Math.ceil(p.length/2),cur=0,L=[],ct=el('div','ct');
for(var i=0;i<n;i++){var lf=el('div','lf'),h='<div class="pg"><img src="'+p[2*i]+'" alt=""></div><div class="pg v">'+(p[2*i+1]?'<img src="'+p[2*i+1]+'" alt="">':'')+'</div>';lf.innerHTML=h;bk.appendChild(lf);L.push(lf);
(function(i){lf.onclick=function(e){e.stopPropagation();go(cur>i?-1:1)}})(i)}
function draw(){L.forEach(function(l,i){l.classList.toggle('t',i<cur);l.style.zIndex=i<cur?i+1:n-i});bk.style.translate=cur===0?'-25% 0':cur===n?'25% 0':'0 0';ct.textContent=Math.min(p.length,Math.max(1,cur*2))+' / '+p.length}
function go(d){cur=Math.max(0,Math.min(n,cur+d));draw()}
var r=.72;function size(){var h=innerHeight*.84,pw=h*r;if(pw*2>innerWidth*.9){pw=innerWidth*.45;h=pw/r}bk.style.width=pw*2+'px';bk.style.height=h+'px'}
var probe=new Image();probe.onload=function(){r=probe.width/probe.height;size()};probe.src=p[0];size();
function btn(c,t,f){var b=el('button',c,t);b.onclick=function(e){e.stopPropagation();f()};o.appendChild(b)}
function close(){o.remove();removeEventListener('keydown',key,true);removeEventListener('resize',size)}
function key(e){e.stopPropagation();if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}
o.appendChild(bk);o.appendChild(ct);btn('x','×',close);btn('p','‹',function(){go(-1)});btn('n','›',function(){go(1)});
var sx=0;o.addEventListener('touchstart',function(e){e.stopPropagation();sx=e.touches[0].clientX},{passive:true});o.addEventListener('touchend',function(e){e.stopPropagation();var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(d<0?1:-1)},{passive:true});
o.addEventListener('wheel',function(e){e.stopPropagation();e.preventDefault()},{passive:false});
o.onclick=function(e){if(e.target===o)close()};addEventListener('keydown',key,true);document.body.appendChild(o);draw()}

/* sommaire */
/* objets vintage : de vraies pieces decoupees, patinees */
var ICO={hat:['hat.png'],mags:['cover_docu.jpg','cover_jsimone.jpg','cover_ellebeline.jpg'],env:['envelope_closed_w.png'],phone:['phone.png']};
var PG=[['Ma formation','hat',2,'13%','43%','-7deg'],['Mes réalisations','mags',3,'32%','17%','4deg'],['Culture mode','env',4,'68%','17%','-4deg'],['Contact','phone',5,'87%','43%','7deg']];
var QC=[
['Histoire de la mode',[['Cours d’histoire de la mode','Dans mes certifications','!Certifications'],['Rédaction d’articles','Sur l’histoire de la mode','@perso'],['Réalisation d’un podcast','L’histoire d’un vêtement','@supf'],['Rédaction de posts','Sur les icônes de mode','@perso:2'],['Études de créateurs','Travaux ESMOD','@rick']]],
['Journalisme',[['Rédaction de magazines','Deux numéros à feuilleter','@poizon'],['Co-création d’un média','Interviews','@media'],['Rédaction d’articles','Analyses de défilés et société','@perso'],['Réalisation d’un podcast','SUPERficielle','@supf'],['Documentaire sur le luxe','Stage à Los Angeles','@docu'],['Promotion d’un livre','Stage à Los Angeles','@aniston']]],
['Tendances',[['Analyses de tendances','Rédigées sur Substack','@perso:1'],['Prédictions de tendances','Articles LinkedIn','@perso']]],
['Communication et RP',[['Ellebeline','Alternance','@ell'],['J. Simone','Stage','@js'],['BDE IAE Tours','Responsable com','@bde'],['PURE','Refonte de plaquette','@pure']]],
['Événementiel',[['J. Simone','Pop-up et défilé','@js'],['BDE IAE Tours','Événements étudiants','@bde'],['Ellebeline','Salons et shooting','@ell']]]];
var somm=$('#somm'),quick=$('#quick');
var h=el('h2','stitle','Sommaire'),kit=el('div','kit'),pouch=el('button','pouch','<img src="trousse.webp" alt="">');pouch.setAttribute('aria-label','Ouvrir la trousse');
kit.appendChild(pouch);PG.forEach(function(p,i){var b=el('button','obj','<i class="pic o-'+p[1]+'">'+ICO[p[1]].map(function(u){return '<img src="'+u+'" alt="">'}).join('')+'</i><span>'+p[0]+'</span>');b.style.setProperty('--x',p[3]);b.style.setProperty('--y',p[4]);b.style.setProperty('--r',p[5]);b.style.transitionDelay=(.25+i*.09)+'s';b.onclick=function(e){e.stopPropagation();window.__jump(p[2])};kit.appendChild(b)});
pouch.onclick=function(e){e.stopPropagation();kit.classList.toggle('open')};somm.appendChild(h);somm.appendChild(kit);
quick.innerHTML='<h3>Pas beaucoup de temps ?</h3><p>Accédez directement à ce qui vous intéresse</p>';
var chips=el('div','chips'),fan=el('div','fan');quick.appendChild(chips);quick.appendChild(fan);
var go=el('button','godown','<span>Pas beaucoup de temps ?</span><i>↓</i>');go.onclick=function(e){e.stopPropagation();quick.scrollIntoView({behavior:'smooth',block:'start'})};somm.appendChild(go);
QC.forEach(function(c){var b=el('button','chip',c[0]);b.onclick=function(){[].forEach.call(chips.children,function(x){x.classList.toggle('on',x===b)});fan.innerHTML='';
c[1].forEach(function(it,i){var crt=it[2].charAt(0)==='!',ext=!crt&&it[2].charAt(0)!=='@',n=el(ext?'a':'button','note2','<b>'+it[0]+'</b><small>'+it[1]+'</small>');
if(ext){n.href=it[2];n.target='_blank';n.rel='noopener'}else n.onclick=function(){if(crt){window.__openNote(it[2].slice(1));return}var q=it[2].slice(1).split(':');window.__open(q[0],+q[1]||0)};
n.style.setProperty('--r',ROT[i%6]+'deg');n.style.setProperty('--d',(i*.09)+'s');fan.appendChild(n)});
var w=fan.getBoundingClientRect();[].forEach.call(fan.children,function(n){n.style.setProperty('--fx',(w.left+w.width/2-n.offsetLeft-n.offsetWidth/2-fan.getBoundingClientRect().left)+'px');n.style.setProperty('--fy',(-n.offsetTop)+'px')});
setTimeout(function(){fan.scrollIntoView({behavior:'smooth',block:'nearest'})},250)};chips.appendChild(b)});
var back=el('button','back2','sommaire');back.onclick=function(){window.__jump(1)};document.body.appendChild(back);
window.__onPage=function(i){back.style.display=i>1?'block':'none'};
window.v4somm=function(on){if(!on)kit.classList.remove('open');else $('#sc2').scrollTop=0};

/* surligneur sur "francais" */
var fr=$('#langs button[data-l=fr]');fr.appendChild(el('i','hl'));
var mk=el('div','','<svg viewBox="0 0 120 120"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#2c2826"/><stop offset="1" stop-color="#2c2826" stop-opacity="0"/></linearGradient></defs><g transform="translate(0 120) rotate(-45)"><path d="M0 0L20 -13L34 -11V11L14 13Z" fill="#511419"/><path d="M34 -15H46V15H34Z" fill="#1d1a19"/><path d="M46 -19L62 -23H130V23H62L46 19Z" fill="url(#hg)"/></g></svg>');mk.id='marker';$('#st1').appendChild(mk);
var mt=[],hlDone=false;
window.v4hlReset=function(){mt.forEach(clearTimeout);mt=[];hlDone=false;fr.classList.remove('lit');mk.getAnimations().forEach(function(a){a.cancel()})};
window.v4hl=function(){if(hlDone)return;hlDone=true;
mt.push(setTimeout(function(){var st=$('#st1').getBoundingClientRect(),r=fr.getBoundingClientRect(),k=1600/st.width;var x0=(r.left-st.left)*k-10,x1=(r.right-st.left)*k+10,y=(r.top-st.top)*k+r.height*k*.6-120;
function T(x,y){return 'translate('+x+'px,'+y+'px)'}
mk.animate([{transform:T(x0+70,y-70),opacity:0},{transform:T(x0,y),opacity:1,offset:.25,easing:'cubic-bezier(.45,0,.25,1)'},{transform:T(x1,y),opacity:1,offset:.78},{transform:T(x1+60,y-60),opacity:0}],{duration:1800,fill:'forwards'});
mt.push(setTimeout(function(){fr.classList.add('lit')},450))},550))};
window.__redraw&&window.__redraw();
})();
