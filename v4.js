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
c.innerHTML='<div class="ph"><img loading="lazy" alt="" src="art/'+a[0]+'.webp"></div><b>'+a[1]+'</b><small>LinkedIn</small>';return c}
window.v4articles=function(g){var s=el('div','show4','<h3>Mes articles</h3><p class="sub">LinkedIn &amp; Substack</p>'),w=el('div','clips');
ART.forEach(function(a,i){w.appendChild(clip(a,i))});s.appendChild(w);
var l=el('p','steps');l.style.marginTop='30px';var k=el('a','', 'Mon Substack →');k.href='https://substack.com/@lisoncrombcabanes/notes';k.target='_blank';k.rel='noopener';k.style.color='inherit';l.appendChild(k);s.appendChild(l);g.appendChild(s)};
window.v4prev=function(g){var s=el('div','show4','<h3>Printemps-été 2027 : le goût retrouvé de l’excès</h3><p class="sub">Une analyse en trois chapitres</p><p class="steps">Podiums → Rue → Tendances macro → Prévisions</p>'),w=el('div','trio');
TR.forEach(function(a,i){var c=el('a','clip');c.href=a[2];c.target='_blank';c.rel='noopener';c.style.setProperty('--r',[-1.2,.8,-.6][i]+'deg');c.style.setProperty('--d',(i*.18)+'s');
c.innerHTML='<div class="ph"><img alt="" src="'+a[3]+'"></div><b>'+a[0]+'</b><small>'+a[1]+'</small><dl><dt>Podiums</dt><dd>'+a[4]+'</dd><dt>Rue</dt><dd>'+a[5]+'</dd><dt>Tendance macro</dt><dd>'+a[6]+'</dd><dt>Prévision 2027</dt><dd>'+a[7]+'</dd></dl>';
c.querySelector('img').onerror=function(){this.remove()};w.appendChild(c)});s.appendChild(w);
var w2=el('div','clips');w2.style.marginTop='44px';w2.appendChild(clip(['annee','Nouvelle année, nouveau style : les tendances 2026',ANNEE],3));s.appendChild(w2);g.appendChild(s)};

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
var S='fill="none" stroke="#511419" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
var ICO={hat:'<path d="M50 24L94 42 50 60 6 42Z" fill="#511419"/><path d="M24 52v20q26 16 52 0V52" '+S+'/><path d="M88 45v26" '+S+'/>',
star:'<rect x="14" y="14" width="72" height="72" fill="#c4202c" transform="rotate(-6 50 50)"/><path d="M50 28l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fff6e8"/>',
eye:'<rect x="18" y="10" width="62" height="80" fill="#fffaf0" stroke="#511419" stroke-width="3"/><path d="M28 24h42M28 36h42M28 66h42M28 76h30" '+S+'/><rect x="28" y="43" width="42" height="16" fill="#c4202c"/>',
env:'<rect x="10" y="24" width="80" height="54" rx="4" fill="#fffaf0" stroke="#511419" stroke-width="4"/><path d="M12 28l38 30 38-30" '+S+'/>'};
var PG=[['Ma formation','hat',2,'14%','44%','-8deg'],['Mes réalisations','star',3,'33%','19%','5deg'],['Ma veille quotidienne','eye',4,'67%','19%','-5deg'],['Contact','env',5,'86%','44%','8deg']];
var POUCH='<svg viewBox="0 0 320 190"><path class="mouth" d="M40 62Q160 20 280 62Q160 96 40 62Z" fill="#2a070b"/><path d="M34 62h252q20 60 2 100-6 16-28 17H60q-22-1-28-17-18-40 2-100z" fill="#6b1d26"/><path d="M46 78h228q12 44-2 78-4 10-18 11H66q-14-1-18-11-14-34-2-78z" fill="none" stroke="#e9d9bb" stroke-width="2" stroke-dasharray="7 6"/><path d="M38 62h244" stroke="#c9b48c" stroke-width="7" stroke-dasharray="3 3"/><g class="zip"><rect x="34" y="54" width="20" height="16" rx="3" fill="#c9b48c"/><path d="M42 68l-8 30h16l-4-30z" fill="#c9b48c"/></g><text x="160" y="136" text-anchor="middle" font-family="Pinyon Script,cursive" font-size="54" fill="#f4e7d4">Lison</text></svg>';
var QC=[
['Histoire de la mode',[['Podcast Superficielle','L’histoire d’un vêtement féminin','@supf'],['Alaïa et l’Afrique','Article','@perso'],['Marlène Dietrich','Post','@perso'],['À la manière de Rick Owens','Étude ESMOD','@rick'],['Dior Homme','L’héritage Poiret',ART[5][2]],['Brigitte Bardot','Héritage stylistique',ART[8][2]]]],
['Journalisme',[['Mes magazines','Deux numéros à feuilleter','@poizon'],['Les mots etc','Interviews','@media'],['Mes articles','Posts et articles','@perso'],['Podcast','Superficielle','@supf'],['Une parenthèse à Paris','Haute Couture',ART[2][2]],['Chanel vs Dior','Analyse de défilés',ART[0][2]]]],
['Tendances',[['Dress to play','SS27, le playful',TR[0][2]],['SEXposition','SS27, le sexy',TR[1][2]],['Corps à l’ouvrage','SS27, l’arty',TR[2][2]],['Tendances 2026','Nouvelle année, nouveau style',ANNEE],['Rapport de tendance','La rue et la société','@rap']]],
['Communication',[['Ellebeline','Alternance','@ell'],['J. Simone','Newsletters et stories','@js'],['BDE IAE Tours','Responsable com','@bde'],['PURE','Refonte de plaquette','@pure']]],
['Événementiel',[['J. Simone','Pop-up','@js'],['BDE IAE Tours','Événements étudiants','@bde'],['Ellebeline','Salons et shooting','@ell'],['Wedding planner','Gestion de projet','@wed']]]];
var somm=$('#somm'),quick=$('#quick');
var h=el('h2','stitle','Sommaire'),kit=el('div','kit'),pouch=el('button','pouch',POUCH);pouch.setAttribute('aria-label','Ouvrir la trousse');
kit.appendChild(pouch);PG.forEach(function(p,i){var b=el('button','obj','<svg viewBox="0 0 100 100">'+ICO[p[1]]+'</svg><span>'+p[0]+'</span>');b.style.setProperty('--x',p[3]);b.style.setProperty('--y',p[4]);b.style.setProperty('--r',p[5]);b.style.transitionDelay=(.25+i*.09)+'s';b.onclick=function(e){e.stopPropagation();window.__jump(p[2])};kit.appendChild(b)});
pouch.onclick=function(e){e.stopPropagation();kit.classList.toggle('open')};somm.appendChild(h);somm.appendChild(kit);
quick.innerHTML='<h3>Pas beaucoup de temps ?</h3><p>Accédez directement à ce qui vous intéresse</p>';
var chips=el('div','chips'),fan=el('div','fan');quick.appendChild(chips);quick.appendChild(fan);
QC.forEach(function(c){var b=el('button','chip',c[0]);b.onclick=function(){[].forEach.call(chips.children,function(x){x.classList.toggle('on',x===b)});fan.innerHTML='';
c[1].forEach(function(it,i){var ext=it[2].charAt(0)!=='@',n=el(ext?'a':'button','note2','<b>'+it[0]+'</b><small>'+it[1]+'</small>');
if(ext){n.href=it[2];n.target='_blank';n.rel='noopener'}else n.onclick=function(){window.__open(it[2].slice(1))};
n.style.setProperty('--r',ROT[i%6]+'deg');n.style.setProperty('--d',(i*.09)+'s');fan.appendChild(n)});
var w=fan.getBoundingClientRect();[].forEach.call(fan.children,function(n){n.style.setProperty('--fx',(w.left+w.width/2-n.offsetLeft-n.offsetWidth/2-fan.getBoundingClientRect().left)+'px');n.style.setProperty('--fy',(-n.offsetTop)+'px')});
setTimeout(function(){fan.scrollIntoView({behavior:'smooth',block:'nearest'})},250)};chips.appendChild(b)});
var back=el('button','back2','sommaire');back.onclick=function(){window.__jump(1)};document.body.appendChild(back);
window.__onPage=function(i){back.style.display=i>1?'block':'none'};
window.v4somm=function(on){if(!on)kit.classList.remove('open');else $('#sc2').scrollTop=0};

/* surligneur sur "francais" */
var fr=$('#langs button[data-l=fr]');fr.appendChild(el('i','hl'));
var mk=el('div','','<svg viewBox="0 0 250 70"><path d="M2 68L18 52l16 8z" fill="#c4202c"/><path d="M16 50L46 26l22 26-34 9z" fill="#2c2826"/><path d="M44 27L70 10h160q14 0 14 14v16q0 14-14 14H70L68 52z" fill="#c4202c"/><rect x="92" y="10" width="92" height="44" fill="#f6ead6"/><text x="138" y="39" text-anchor="middle" font-family="Label,serif" font-size="21" fill="#511419">surligneur</text></svg>');mk.id='marker';$('#st1').appendChild(mk);
var mt=[];
window.v4hl=function(){mt.forEach(clearTimeout);mt=[];fr.classList.remove('lit');mk.getAnimations().forEach(function(a){a.cancel()});
mt.push(setTimeout(function(){var st=$('#st1').getBoundingClientRect(),r=fr.getBoundingClientRect(),k=1600/st.width;var x0=(r.left-st.left)*k-10,x1=(r.right-st.left)*k+10,y=(r.top-st.top)*k+r.height*k*.62-70;
function T(x,y){return 'translate('+x+'px,'+y+'px) rotate(-18deg)'}
mk.animate([{transform:T(x0+260,y-150),opacity:0},{transform:T(x0,y),opacity:1,offset:.3},{transform:T(x1,y),opacity:1,offset:.72},{transform:T(x1+260,y-110),opacity:0}],{duration:2100,easing:'ease-in-out',fill:'forwards'});
mt.push(setTimeout(function(){fr.classList.add('lit')},630))},650))};
window.__redraw&&window.__redraw();
})();
