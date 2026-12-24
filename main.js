(function(){
'use strict';
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var nb=$('#nb'),pages=$$('.page'),T=pages.length,cur=0,busy=false,FL=1100;
var root=document.documentElement,prev=$('#prev'),next=$('#next');
var hash=location.hash.slice(1),lang=hash==='en'?'en':'fr',applied=null,skipIntro=(hash==='en'||hash==='fr');
var q=new URLSearchParams(location.search);if(q.get('police')==='main')document.body.classList.add('hand');
function t(fr,en){return lang==='en'?en:fr}
var timers=[];function later(f,ms){var i=setTimeout(f,ms);timers.push(i);return i}
function clearT(){timers.forEach(clearTimeout);timers=[]}
function labels(){$$('[data-fr]').forEach(function(e){e.textContent=e.getAttribute('data-'+lang)})}
function applyLang(){if(applied===lang)return;applied=lang;labels();window.__setLang&&window.__setLang(lang)}
window.__T=t;

/* ---------- grain + teinte vintage ---------- */
(function(){var c=document.createElement('canvas');c.width=c.height=220;var x=c.getContext('2d'),d=x.createImageData(220,220);
for(var i=0;i<d.data.length;i+=4){var v=128+(Math.random()-.5)*150+(Math.random()<.004?-90:0);d.data[i]=v+6;d.data[i+1]=v;d.data[i+2]=v-8;d.data[i+3]=255}x.putImageData(d,0,0);
root.style.setProperty('--grain','url('+c.toDataURL()+')');
var g=el('div');g.id='grain';var w=el('div');w.id='warm';document.body.appendChild(w);document.body.appendChild(g)})();

function layout(){var W=innerWidth,H=innerHeight,sp=Math.min(170*H/1068,W*.12);root.style.setProperty('--sp',sp+'px');
var cw=W-sp,fs=Math.min(cw/1600,H/900);$$('.fst').forEach(function(f){f.style.transform='translate('+((cw-1600*fs)/2)+'px,'+((H-900*fs)/2)+'px) scale('+fs+')'})}
layout();addEventListener('resize',layout);
function stack(){pages.forEach(function(p,i){p.style.zIndex=T-i})}stack();

/* ---------- crayon ---------- */
var PENCIL='<svg viewBox="0 0 520 64"><defs><linearGradient id="pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2a30"/><stop offset=".33" stop-color="#7a2a30"/><stop offset=".34" stop-color="#56161c"/><stop offset=".66" stop-color="#56161c"/><stop offset=".67" stop-color="#390d12"/><stop offset="1" stop-color="#390d12"/></linearGradient><linearGradient id="pm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e2a8"/><stop offset=".5" stop-color="#b8913f"/><stop offset="1" stop-color="#6d521f"/></linearGradient></defs><path d="M0 32L74 8 66 24 76 32 66 42 74 56Z" fill="#d9b48a"/><path d="M0 32L26 23.5V40.5Z" fill="#2a2624"/><path d="M74 8H436V56H74L66 42 76 32 66 24Z" fill="url(#pw)"/><rect x="436" y="7" width="48" height="50" fill="url(#pm)"/><path d="M446 7v50M474 7v50" stroke="#6d521f" stroke-width="3"/><path d="M484 9h18q18 0 18 23t-18 23h-18Z" fill="#c98d86"/><text x="300" y="37" font-family="Cormorant,serif" font-size="15" letter-spacing="5" fill="#d9bd7a">LISON · PARIS</text></svg>';
$('#pencil').innerHTML=PENCIL;$('#pencil2').innerHTML=PENCIL;$('#pencil').className=$('#pencil2').className='away';
function anim(dur,f,done){var t0=null,dead=false;function s(ts){if(dead)return;if(t0===null)t0=ts;var k=Math.min(1,(ts-t0)/dur);f(k);if(k<1)requestAnimationFrame(s);else done&&done()}requestAnimationFrame(s);return function(){dead=true}}
function pen(p,x,y,a){p.style.transform='translate('+x+'px,'+(y-32)+'px) rotate('+(a==null?-42:a)+'deg)'}
var stops=[];function stopAll(){stops.forEach(function(s){s()});stops=[]}

/* ---------- Page 1 : la lettre ---------- */
var st1=$('#st1'),ln1=$('#ln1'),ln2=$('#ln2'),und=$('#und'),langs=$('#langs'),turn=$('#turn'),pc=$('#pencil');
function words(){ln1.textContent=t('Cher recruteur,','Dear recruiter,');ln2.innerHTML=t('voilà pourquoi je devrais <span>travailler pour vous</span>.','here is why I should <span>work for you</span>.')}
function underline(){var s=ln2.querySelector('span');var x=ln2.offsetLeft-ln2.offsetWidth/2+s.offsetLeft,y=ln2.offsetTop+s.offsetTop+s.offsetHeight*.94,w=s.offsetWidth;
und.setAttribute('d','M'+(x-6)+' '+y+' C'+(x+w*.3)+' '+(y-9)+' '+(x+w*.7)+' '+(y+7)+' '+(x+w+14)+' '+(y-8)+' M'+(x+w*.16)+' '+(y+13)+' Q'+(x+w*.55)+' '+(y+4)+' '+(x+w*.9)+' '+(y+9));return und.getTotalLength()}
function reveal(e,k){e.style.clipPath='inset(-40% '+(100-k*106)+'% -40% -5%)'}
function finishLetter(){[ln1,ln2].forEach(function(e){reveal(e,1)});und.style.strokeDasharray='none';und.style.strokeDashoffset=0;langs.classList.add('show');turn.classList.add('show');pc.classList.add('away')}
function writeLetter(){stopAll();clearT();words();reveal(ln1,0);reveal(ln2,0);var L=underline();und.style.strokeDasharray=L;und.style.strokeDashoffset=L;langs.classList.remove('show');turn.classList.remove('show');pc.classList.remove('away');
function line(e,dur,done){stops.push(anim(dur,function(k){reveal(e,k);pen(pc,e.offsetLeft-e.offsetWidth/2+e.offsetWidth*k,e.offsetTop+e.offsetHeight*.66+Math.sin(k*dur/55)*13,-42+Math.sin(k*dur/90)*4)},done))}
pen(pc,ln1.offsetLeft-ln1.offsetWidth/2,ln1.offsetTop+60);
later(function(){line(ln1,650,function(){line(ln2,1500,function(){stops.push(anim(650,function(k){und.style.strokeDashoffset=L*(1-k);var p=und.getPointAtLength(L*k);pen(pc,p.x,p.y)},function(){langs.classList.add('show');turn.classList.add('show');pc.classList.add('away')}))})})},150)}
$$('#langs button').forEach(function(b){b.onclick=function(e){e.stopPropagation();var l=b.dataset.l;if(busy)return;if(applied&&applied!==l){try{sessionStorage.setItem('froisse','1')}catch(x){}location.hash=l;location.reload();return}
lang=l;$$('#langs button').forEach(function(x){x.classList.toggle('on',x===b)});stopAll();clearT();words();labels();underline();finishLetter();chosen=true;later(function(){go(1)},650)}});
var chosen=false;
$$('#langs button').forEach(function(x){x.classList.toggle('on',x.dataset.l===lang)});
st1.addEventListener('click',function(){if(!langs.classList.contains('show')){stopAll();clearT();underline();finishLetter()}});

/* ---------- la page s'arrache, se froisse, se jette ---------- */
function snapshot(){var W=innerWidth,H=innerHeight,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.fillStyle='#efe9dc';x.fillRect(0,0,W,H);
var face=pages[0].querySelector('.face'),bg=getComputedStyle(face).backgroundImage.match(/url\("?(.*?)"?\)/);
return new Promise(function(res){function draw(im){if(im){var s=Math.max(W/im.width,H/im.height);x.drawImage(im,(W-im.width*s)/2,(H-im.height*s)/2,im.width*s,im.height*s)}
var m=st1.getBoundingClientRect(),s2=m.width/1600;x.save();x.translate(m.left,m.top);x.scale(s2,s2);var cs=getComputedStyle(ln2);x.fillStyle=cs.color;x.textBaseline='middle';
[ln1,ln2].forEach(function(e){x.font=cs.fontSize+' '+cs.fontFamily;x.fillText(e.textContent,e.offsetLeft-e.offsetWidth/2,e.offsetTop+e.offsetHeight/2)});
x.strokeStyle=cs.color;x.lineWidth=3.5;x.lineCap='round';x.stroke(new Path2D(und.getAttribute('d')));
x.font='34px Cormorant,serif';x.fillStyle='#1c1714';x.textAlign='center';x.fillText('français  /  english',800,langs.offsetTop+28);x.restore();
x.globalCompositeOperation='multiply';x.globalAlpha=.2;x.fillStyle=x.createPattern($('#grain')._img||document.createElement('canvas'),'repeat')||'transparent';x.globalAlpha=1;x.globalCompositeOperation='source-over';res(c)}
if(bg){var im=new Image();im.onload=function(){draw(im)};im.onerror=function(){draw()};im.src=bg[1]}else draw()})}
function rnd(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
function ease(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}
/* boule de papier : rendu pre-calcule */
var BALL=new Image();BALL.src='v3/ball.png';

function crumple(snap,done){var W=innerWidth,H=innerHeight,c=el('canvas');c.id='crumple';var d=Math.min(1.5,devicePixelRatio||1);c.width=W*d;c.height=H*d;document.body.appendChild(c);var x=c.getContext('2d');
var sp=parseFloat(getComputedStyle(root).getPropertyValue('--sp'))||0,x0=sp*.55,w=W-x0,NX=11,NY=8,P=[],cx=x0+w/2,cy=H/2,R=Math.min(W,H)*.17;
for(var j=0;j<=NY;j++)for(var i=0;i<=NX;i++){var n=j*(NX+1)+i,edge=i===0;var sx=x0+w*i/NX+(i&&i<NX?(rnd(n)-.5)*w/NX*.55:0),sy=H*j/NY+(j&&j<NY?(rnd(n+99)-.5)*H/NY*.55:0);if(edge)sx+=(rnd(n+5)-.5)*26;
var u=(sx-cx)/(w/2),v=(sy-cy)/(H/2),an=Math.atan2(v,u)+(rnd(n+3)-.5)*.5,m=Math.max(Math.abs(u),Math.abs(v)),rr=R*Math.min(1,m)*(.9+rnd(n+7)*.22)*(1-.1*(m>.75?rnd(n+8):0));
P.push({sx:sx,sy:sy,bx:cx+Math.cos(an)*rr+(rnd(n+4)-.5)*R*.15,by:cy+Math.sin(an)*rr+(rnd(n+14)-.5)*R*.15,n:n})}
var tris=[];for(j=0;j<NY;j++)for(i=0;i<NX;i++){var a0=j*(NX+1)+i,b0=a0+1,c0=a0+NX+1,d0=c0+1;tris.push([a0,b0,d0],[a0,d0,c0])}
var B0=BALL,BS=R*2.55;
tris.sort(function(a,b){function d(t){var q=P[t[0]];return -Math.hypot(q.sx-cx,q.sy-cy)}return d(a)-d(b)});
anim(2300,function(k){x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
var tear=ease(Math.min(1,k/.2)),cr=ease(Math.max(0,Math.min(1,(k-.16)/.48))),th=Math.max(0,(k-.7)/.3);
var V=P.map(function(p){var mid=Math.sin(cr*Math.PI)*46,px=p.sx+(p.bx-p.sx)*cr+(rnd(p.n+11)-.5)*mid,py=p.sy+(p.by-p.sy)*cr+(rnd(p.n+12)-.5)*mid;
/* dechirure de haut en bas cote reliure */var tk=Math.max(0,Math.min(1,tear*1.7-p.sy/H*.7));px+=tk*(34+(1-(p.sx-x0)/w)*30)*(1-cr);py+=tk*14*((p.sx-x0)/w)*(1-cr);return[px,py]});
x.save();if(th>0){var e=th*th;x.translate(cx+e*W*.72,cy-Math.sin(th*Math.PI*.75)*H*.45+e*H*.2);x.rotate(th*7);var sc=1-th*.45;x.scale(sc,sc);x.translate(-cx,-cy)}
x.shadowColor='rgba(40,20,10,.35)';x.shadowBlur=30;x.shadowOffsetY=18;x.fillStyle='#e9e2d2';
/* dos opaque de la feuille : aucun trou entre les facettes */
var bo=[],q;for(q=0;q<=NX;q++)bo.push(V[q]);for(q=1;q<=NY;q++)bo.push(V[q*(NX+1)+NX]);for(q=NX-1;q>=0;q--)bo.push(V[NY*(NX+1)+q]);for(q=NY-1;q>0;q--)bo.push(V[q*(NX+1)]);
x.beginPath();bo.forEach(function(p,m){x[m?'lineTo':'moveTo'](p[0],p[1])});x.closePath();x.fill();
x.shadowColor='transparent';
tris.forEach(function(tr,ti){var A=V[tr[0]],B=V[tr[1]],C=V[tr[2]],a=P[tr[0]],b=P[tr[1]],cc=P[tr[2]];
var s1x=a.sx,s1y=a.sy,s2x=b.sx,s2y=b.sy,s3x=cc.sx,s3y=cc.sy,den=(s2x-s1x)*(s3y-s1y)-(s3x-s1x)*(s2y-s1y);if(!den)return;
var m11=((B[0]-A[0])*(s3y-s1y)-(C[0]-A[0])*(s2y-s1y))/den,m21=((C[0]-A[0])*(s2x-s1x)-(B[0]-A[0])*(s3x-s1x))/den,
m12=((B[1]-A[1])*(s3y-s1y)-(C[1]-A[1])*(s2y-s1y))/den,m22=((C[1]-A[1])*(s2x-s1x)-(B[1]-A[1])*(s3x-s1x))/den;
x.save();var gx=(A[0]+B[0]+C[0])/3,gy=(A[1]+B[1]+C[1])/3;function g(p){var dx=p[0]-gx,dy=p[1]-gy,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*1.2,p[1]+dy/l*1.2]}
var a1=g(A),b1=g(B),c1=g(C);x.beginPath();x.moveTo(a1[0],a1[1]);x.lineTo(b1[0],b1[1]);x.lineTo(c1[0],c1[1]);x.closePath();x.save();x.clip();
x.transform(m11,m12,m21,m22,A[0]-m11*s1x-m21*s1y,A[1]-m12*s1x-m22*s1y);x.drawImage(snap,0,0,W,H);x.restore();
var sh=(rnd(ti+70)-.55)*cr*.8;x.fillStyle=sh>0?'rgba(255,252,244,'+sh*.7+')':'rgba(72,52,38,'+(-sh*.75)+')';x.fill();if(cr>.15&&rnd(ti+33)>.55){x.strokeStyle='rgba(84,62,44,'+cr*.3+')';x.lineWidth=1;x.beginPath();x.moveTo(a1[0],a1[1]);x.lineTo(b1[0],b1[1]);x.stroke()}x.restore()});
/* bord dechire blanc */if(tear>0&&cr<.3){x.strokeStyle='rgba(255,253,247,'+(1-cr/.3)+')';x.lineWidth=4;x.beginPath();for(var jj=0;jj<=NY*6;jj++){var f=jj/6,j0=Math.min(NY-1,f|0),ff=f-j0,p0=V[j0*(NX+1)],p1=V[(j0+1)*(NX+1)];x[jj?'lineTo':'moveTo'](p0[0]+(p1[0]-p0[0])*ff+(rnd(jj+200)-.5)*9,p0[1]+(p1[1]-p0[1])*ff)}x.stroke()}
var bk=ease(Math.max(0,Math.min(1,(cr-.62)/.38)));if(bk>0){var bs=BS*(1.14-.14*bk);x.globalAlpha=bk;x.shadowColor='rgba(40,20,10,.4)';x.shadowBlur=26;x.shadowOffsetY=16;x.drawImage(B0,cx-bs/2,cy-bs/2,bs,bs);x.shadowColor='transparent';x.globalAlpha=1}
x.restore()},function(){c.remove();done()})}

/* ---------- Page 2 : chapeau dessine + post-it ---------- */
var stage=$('#stage'),cap=$('#cap'),pc2=$('#pencil2'),pits=$('#pits'),note=$('#note'),open=false,drawn=false;
var STROKES=['M300 52L560 152 302 250 38 154 300 52','M306 60L548 150 300 241 52 153 296 61','M150 196C152 240 148 280 142 314 200 372 398 374 458 310 452 276 448 232 450 196','M146 300C212 350 392 350 455 298','M286 150c4-16 34-16 36 0s-34 20-36 0','M304 152C380 160 460 176 500 190 512 214 508 262 506 300','M492 298c10-8 22-8 30 0 2 8-2 14-4 18-10 4-18 4-24-1-4-6-5-11-2-17','M494 318c-6 28-14 54-22 76M502 320c-3 30-5 56-7 82M510 320c1 30 3 52 6 78M518 317c6 26 14 48 22 70','M170 205l-6 108M196 214l-7 122M420 214l8 118','M70 160l40 18M96 156l52 24M128 152l46 22'];
STROKES.forEach(function(d,i){var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);if(i>=8)p.setAttribute('class','hatch');cap.appendChild(p)});
function drawCap(done){var ps=[].slice.call(cap.children);ps.forEach(function(p){p.style.visibility='hidden';var L=p.getTotalLength();p.style.strokeDasharray=L+' '+L;p.style.strokeDashoffset=L});cap.classList.remove('done');pc2.classList.remove('away');
var i=0;(function step(){if(i>=ps.length){pc2.classList.add('away');cap.classList.add('done');drawn=true;done&&done();return}var p=ps[i++],L=p.getTotalLength();p.style.visibility='';
stops.push(anim(Math.max(80,L*.42),function(k){p.style.strokeDashoffset=L*(1-k);var pt=p.getPointAtLength(L*k);pen(pc2,545+pt.x*510/600,245+pt.y*357/420)},step))})()}
var PITS=[
{n:'Collège',x:300,y:95,r:-6,w:[['mention très bien','circle',-262,75],['jeune sapeur-pompier','',235,25]]},
{n:'Lycée',x:130,y:370,r:4,w:[['bac mention bien','under',-85,238],['grand oral : la mode','',225,75]]},
{n:'Licence',x:330,y:625,r:-4,w:[['concours d’éloquence','circle',238,40],['BDE : responsable com','under',242,128],['Erasmus','strike0',-150,200]]},
{n:'Master',x:1190,y:150,r:5,w:[['business marathon : gagnante !','circle',-190,-58],['ESMOD','under',95,240]]},
{n:'Certifications',x:1120,y:520,r:-5,w:[['LVMH','circle',245,40],['Bocconi','',244,116],['TOEIC','under',100,238]]}];
var WEN={'mention très bien':'highest honours','jeune sapeur-pompier':'junior firefighter','bac mention bien':'baccalauréat with honours','grand oral : la mode':'oral exam: fashion','concours d’éloquence':'public speaking contest','BDE : responsable com':'student union: head of comms','business marathon : gagnante !':'business marathon: winner!'};
PITS.forEach(function(P){var b=el('button','pit');b.style.left=P.x+'px';b.style.top=P.y+'px';b.style.setProperty('--r',P.r+'deg');b.innerHTML='<i class="scotch"></i><span>'+P.n+'</span>';
P.w.forEach(function(w){var s=el('em','mot '+w[1]);s.style.left=w[2]+'px';s.style.top=w[3]+'px';s.setAttribute('data-fr',w[0]);s.setAttribute('data-en',WEN[w[0]]||w[0]);s.textContent=w[0];
s.insertAdjacentHTML('beforeend','');b.appendChild(s)});
b.onclick=function(e){e.stopPropagation();openPit(b,P.n)};pits.appendChild(b)});
function motsLabels(){$$('.mot').forEach(function(s){s.textContent=s.getAttribute('data-'+lang)})}
function showPits(on){open=on;$$('.pit').forEach(function(b,i){later(function(){b.classList.toggle('show',on)},on?i*230:0)});if(!on){closeNote()}}
cap.addEventListener('click',function(e){e.stopPropagation();clearT();if(!drawn){return}showPits(!open)});
var srcPit=null;
function openPit(b,name){if(srcPit)closeNote(true);srcPit=b;var r=b.getBoundingClientRect(),g=el('div','ghost');g.style.left=r.left+'px';g.style.top=r.top+'px';g.style.width=r.width+'px';g.style.height=r.height+'px';g.innerHTML='<span>'+b.querySelector('span').textContent+'</span>';document.body.appendChild(g);b.classList.add('gone');
var s=note.parentNode.getBoundingClientRect(),tx=innerWidth/2-r.left-r.width/2,ty=innerHeight/2-r.top-r.height/2,sc=Math.min(innerHeight*.86/r.height,innerWidth*.7/r.width);
g.animate([{transform:'none',clipPath:'inset(0 0 0 0)'},{transform:'perspective(700px) rotateX(38deg) translateY(16px) rotate(-3deg)',offset:.22},{transform:'perspective(700px) rotateX(-14deg) translate('+tx*.25+'px,'+(ty*.25-40)+'px) rotate(6deg) scale(1.3)',offset:.45},{transform:'translate('+tx+'px,'+ty+'px) rotate(-1deg) scale('+sc*1.04+')',offset:.86},{transform:'translate('+tx+'px,'+ty+'px) rotate(-1deg) scale('+sc+')'}],{duration:760,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'}).onfinish=function(){
note.classList.add('rich');note.innerHTML=window.RICH[name];initDeck();note.querySelector('.rx').onclick=function(ev){ev.stopPropagation();closeNote()};note.classList.add('show');
g.style.transition='opacity .35s';g.style.opacity=0;setTimeout(function(){g.remove()},380)}}
function closeNote(){note.classList.remove('show');if(srcPit){srcPit.classList.remove('gone');srcPit=null}$$('.ghost').forEach(function(g){g.remove()})}
function initDeck(){[].forEach.call(note.querySelectorAll('img[data-src]'),function(im){if(!im.src)im.src=im.dataset.src});var tb=[].slice.call(note.querySelectorAll('.tb')),tp=[].slice.call(note.querySelectorAll('.tp'));tb.forEach(function(x,i){x.onclick=function(ev){ev.stopPropagation();tb.forEach(function(y,j){y.classList.toggle('on',i===j);tp[j].classList.toggle('on',i===j)})}});
var dk=note.querySelector('.deck');if(!dk)return;var cs=[].slice.call(dk.querySelectorAll('.ph')),b=false;dk.onclick=function(ev){ev.stopPropagation();if(b)return;b=true;var top=cs[0];top.classList.add('fly');setTimeout(function(){top.classList.remove('fly');cs.push(cs.shift());cs.forEach(function(c,i){c.classList.remove('p0','p1','p2');c.classList.add('p'+i)});b=false},460)}}
$('#clip').addEventListener('click',function(e){if(!note.contains(e.target))closeNote()});
function p2(){p2reset();motsLabels();drawCap(function(){later(function(){if(!open)showPits(true)},2200)})}
function p2reset(){pc2.classList.add('away');stopAll();clearT();open=false;drawn=false;closeNote();$$('.pit').forEach(function(b){b.classList.remove('show')});[].forEach.call(cap.children,function(p){p.style.strokeDasharray='0 9999';p.style.visibility='hidden'})}

/* ---------- Page 3 : grattage, globe, epingles ---------- */
var sc3=$('#sc3'),scard=$('#scard'),foil=$('#foil'),fx=foil.getContext('2d'),scratched=false,touched=false,down=false,last=null,strokes=0;
function paintFoil(){var w=foil.clientWidth,h=foil.clientHeight;if(!w||touched)return;var d=Math.min(2,devicePixelRatio||1);foil.width=w*d;foil.height=h*d;fx.setTransform(d,0,0,d,0,0);fx.globalCompositeOperation='source-over';
var g=fx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#b59a72');g.addColorStop(.25,'#eadcbc');g.addColorStop(.48,'#a98c62');g.addColorStop(.72,'#e4d3ae');g.addColorStop(1,'#96784f');fx.fillStyle=g;fx.beginPath();fx.arc(w/2,h/2,w/2-1,0,6.29);fx.fill();
fx.save();fx.clip();for(var i=0;i<w*h/10;i++){fx.fillStyle='rgba('+(Math.random()<.5?'255,246,225':'74,54,32')+','+Math.random()*.2+')';fx.fillRect(Math.random()*w,Math.random()*h,1.5,1.5)}fx.restore()}
function pos(e){var r=foil.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*foil.clientWidth,y:(e.clientY-r.top)/r.height*foil.clientHeight}}
function scratch(a,b){touched=true;fx.globalCompositeOperation='destination-out';fx.lineCap=fx.lineJoin='round';fx.lineWidth=foil.clientWidth*.14;fx.beginPath();fx.moveTo(a.x,a.y);fx.lineTo(b.x,b.y);fx.stroke();if(++strokes%6===0)check()}
var mk=document.createElement('canvas');mk.width=mk.height=40;var mc=mk.getContext('2d');
function check(){if(scratched)return;mc.clearRect(0,0,40,40);mc.drawImage(foil,0,0,40,40);var d=mc.getImageData(0,0,40,40).data,c=0,n=0;for(var y=0;y<40;y++)for(var x=0;x<40;x++)if(Math.hypot(x-20,y-20)<19){n++;if(d[(y*40+x)*4+3]<110)c++}if(c/n>.42)revealGlobe()}
function revealGlobe(){if(scratched)return;scratched=true;scard.classList.add('done');var c=$('#cap1');c.setAttribute('data-fr','clique sur une épingle');c.setAttribute('data-en','click on a pin');labels();$$('.ppin').forEach(function(p,i){setTimeout(function(){p.classList.add('in');later(function(){scard.classList.add('hit');setTimeout(function(){scard.classList.remove('hit')},260)},430)},350+i*420)})}
foil.addEventListener('pointerdown',function(e){down=true;last=pos(e);try{foil.setPointerCapture(e.pointerId)}catch(x){}scratch(last,{x:last.x+.1,y:last.y});e.preventDefault()});
foil.addEventListener('pointermove',function(e){if(!down)return;var p=pos(e);scratch(last,p);last=p});
['pointerup','pointercancel'].forEach(function(n){foil.addEventListener(n,function(){down=false;check()})});
function openReal(pl){var r=$('#real');window.__setPlace&&window.__setPlace(pl);r.classList.add('open');setTimeout(function(){r.scrollIntoView({behavior:'smooth',block:'start'});watch()},90)}
$$('.ppin').forEach(function(p){p.onclick=function(e){e.stopPropagation();openReal(p.dataset.p)}});
$('#skip').onclick=function(){revealGlobe();openReal('fr')};
var io=window.IntersectionObserver&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{root:sc3,threshold:.12});
function watch(){if(!io)return;$$('#grid .rc,#chips').forEach(function(e,i){if(!e.classList.contains('sr')){e.classList.add('sr');e.style.setProperty('--sd',(i%4)*.09+'s');io.observe(e)}})}
new MutationObserver(watch).observe($('#grid'),{childList:true});
function p3(){paintFoil();var h=$('#rtitle');h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}
addEventListener('resize',paintFoil);

/* ---------- Page 4 : papier dechire + enveloppes ---------- */
var st5=$('#st5'),ov=$('#ov'),ovOpen=null,curSheet=null,curEnv=null,rip=$('#rip');
window.LETTERS.forEach(function(L,i){var e=el('div','env');e.style.left=(235+(i%3)*400)+'px';e.style.top='470px';
e.innerHTML=(i===0?'<div class="ticket"><div class="tk1"><b>Girls</b><span>adolescence, mode, rébellion</span><small>Grand Palais · Paris</small></div><div class="tk2"></div></div>':'')+'<img class="ec" src="envelope_closed_w.png" alt="" draggable="false"><div class="eo"><img src="envelope_open_w.png" alt="" draggable="false"><div class="pclip"><div class="peekp"><img src="sheet.png" alt="" draggable="false"></div></div></div>';
var nm=el('b','nm');nm.textContent=L.n;e.appendChild(nm);e.addEventListener('click',function(ev){ev.stopPropagation();openLetter(e,L)});st5.appendChild(e)});
function ovShow(k){ov.className='on '+k;document.body.classList.add('ovopen');ovOpen=k}
function ovHide(){ov.className='';document.body.classList.remove('ovopen');ovOpen=null}
function spw(){return parseFloat(getComputedStyle(root).getPropertyValue('--sp'))||0}
function sheetSize(r){r=r||1.63;var W=innerWidth-spw(),H=innerHeight,w=Math.min(W*.82,H*.84*r,1060);return{w:w,h:w/r}}
function fillSheet(s,L){var d=s.querySelector('.sh');d.innerHTML='';function E(a,c,x){var e=el(a,c);if(x)e.textContent=x;return e}
d.appendChild(E('h3','',L.t||L.n));if(L.x)d.appendChild(E('p','',L.x));function ul(a,c){var u=E('ul',c);a.forEach(function(x){u.appendChild(E('li','',x))});d.appendChild(u)}
function photos(groups,all){groups.forEach(function(g){if(g.c)d.appendChild(E('h4','',g.c));var w=E('div','phs');g.p.forEach(function(u){var im=new Image();im.loading='lazy';im.alt='';im.src=u;im.onclick=function(ev){ev.stopPropagation();window.lbShow&&window.lbShow(all,all.indexOf(u))};w.appendChild(im)});d.appendChild(w)});s.classList.add('pho')}
function flat(gs){var a=[];gs.forEach(function(g){g.p.forEach(function(u){a.push(u)})});return a}
if(L.l)ul(L.l,L.cols?'two':'');if(L.h)d.appendChild(E('h4','',L.h));if(L.l2)ul(L.l2);
if(L.s){var all=[];L.s.forEach(function(x){all=all.concat(flat(x.g||[]))});L.s.forEach(function(x){d.appendChild(E('h4','',x.h));ul(x.l,x.cols?'two':'');if(x.g)photos(x.g,all)})}
if(L.g)photos(L.g,flat(L.g))}
function openLetter(env,L){if(ovOpen)return;var peek=env.querySelector('.peekp'),eo=env.querySelector('.eo');peek.style.transition='none';var o=eo.getBoundingClientRect();peek.style.top='20%';void peek.offsetWidth;var r=peek.getBoundingClientRect();peek.style.top='';peek.style.transition='';
var vis=Math.max(.1,Math.min(1,(o.top+.62*o.height-r.top)/r.height)),inset=(1-vis)*100,s=el('div','sheet','<div class="sh"></div>');fillSheet(s,L);
s.style.cssText+='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;clip-path:inset(0 0 '+inset+'% 0);transform:rotate(-1.5deg)';ov.appendChild(s);env.classList.add('sent');curSheet=s;curEnv=env;s._from={l:r.left,t:r.top,w:r.width,h:r.height,i:inset};ovShow('letter');void s.offsetWidth;var z=sheetSize(L.r);
s.style.left=(spw()+(innerWidth-spw())/2-z.w/2)+'px';s.style.top=(innerHeight/2-z.h/2)+'px';s.style.width=z.w+'px';s.style.height=z.h+'px';s.style.clipPath='inset(0 0 0% 0)';s.style.transform='none';s.classList.add('big')}
function closeLetter(){if(!curSheet)return;var s=curSheet,env=curEnv,f=s._from;curSheet=curEnv=null;s.classList.remove('big');s.style.left=f.l+'px';s.style.top=f.t+'px';s.style.width=f.w+'px';s.style.height=f.h+'px';s.style.clipPath='inset(0 0 '+f.i+'% 0)';s.style.transform='rotate(-1.5deg)';ovHide();setTimeout(function(){env.classList.remove('sent');s.style.opacity='0'},650);setTimeout(function(){s.remove()},1000)}
(function(){function poly(off){var a=[],i,n=90;for(i=0;i<=n;i++)a.push((i/n*100)+'% '+(11+off+Math.sin(i*.23)*3+(rnd(i+900)-.5)*6)+'%');for(i=n;i>=0;i--)a.push((i/n*100)+'% '+(88-off+Math.sin(i*.31)*3+(rnd(i+1300)-.5)*6)+'%');return 'polygon('+a.join(',')+')'}
var f=el('div','under2 fibre');rip.insertBefore(f,rip.firstChild);f.style.clipPath=poly(-3);rip.children[1].style.clipPath=poly(0)})();
function p4(){rip.classList.remove('go');void rip.offsetWidth;rip.classList.add('go')}

/* ---------- Page 5 : competences embossees ---------- */
var SK=[['Image & vidéo','Image & video',[['Adobe Creative Cloud','Retouche, mise en page et design graphique.','Retouching, layout and graphic design.'],['Canva','Affiches, posts, stories et newsletters.','Posters, posts, stories and newsletters.'],['CapCut','Montage vidéo : reels, TikTok, stories animées.','Video editing: reels, TikTok, animated stories.'],['Audacity','Montage audio pour le podcast.','Audio editing for the podcast.']]],
['Réseaux & veille','Social & research',[['Instagram','Posts, stories, reels et animation de communauté.','Posts, stories, reels and community management.'],['TikTok','Création de contenu et gestion de compte.','Content creation and account management.'],['Pinterest','Moodboards et recherche d’inspiration.','Moodboards and inspiration research.'],['LinkedIn','Réseau professionnel et veille sur la mode.','Professional network and fashion monitoring.']]],
['Organisation','Organisation',[['Google Workspace','Docs, Sheets, Slides et Drive pour travailler en équipe.','Docs, Sheets, Slides and Drive for teamwork.'],['WhatsApp','Communication au quotidien avec les équipes et les partenaires.','Daily communication with teams and partners.']]]];
function p5(){var g=$('#embg'),d=$('#embd'),n=0;g.innerHTML='';d.textContent=t('passe la souris sur un mot','hover over a word');
SK.forEach(function(G){var row=el('div','erow'),h=el('small');h.textContent=t(G[0],G[1]);row.appendChild(h);G[2].forEach(function(s){var w=el('span','ew');w.textContent=s[0];w.style.setProperty('--d',(.25+n++*.16)+'s');w.onmouseenter=w.onclick=function(){d.textContent=t(s[1],s[2])};row.appendChild(w)});g.appendChild(row)})}

/* ---------- Page 6 : le desordre, le telephone, contact ---------- */
var mess=$('#mess'),beads=$('#beads'),st6=$('#st6'),phone=$('#phone');
'contact'.split('').forEach(function(ch,i){var im=new Image();im.src='bead_'+ch+'.png';im.alt=ch;im.draggable=false;im.style.setProperty('--fx',(590+i*66)+'px');beads.appendChild(im)});
var SC='<svg viewBox="0 0 220 120"><g fill="none" stroke="#8d7a55" stroke-width="9"><ellipse cx="34" cy="30" rx="24" ry="19"/><ellipse cx="34" cy="90" rx="24" ry="19"/></g><path d="M52 40L214 82 208 90 96 68Z" fill="#c9c5ba"/><path d="M52 80L214 38 208 30 96 52Z" fill="#a9a498"/><circle cx="104" cy="60" r="6" fill="#6d6152"/></svg>';
function lace(){var s='<svg viewBox="0 0 420 80"><path d="M0 8H420V38';for(var i=0;i<14;i++)s+='q-15 40 -30 0';s+='Z" fill="#fbf6ea"/>';for(i=0;i<14;i++){var c=15+i*30;s+='<circle cx="'+c+'" cy="44" r="5" fill="#d8ccb4"/><circle cx="'+c+'" cy="27" r="3" fill="#d8ccb4"/><circle cx="'+(c-9)+'" cy="36" r="2.4" fill="#d8ccb4"/><circle cx="'+(c+9)+'" cy="36" r="2.4" fill="#d8ccb4"/><circle cx="'+c+'" cy="17" r="2" fill="#d8ccb4"/>'}return s+'</svg>'}
var RIB='<svg viewBox="0 0 300 140"><path d="M4 100C60 20 110 130 160 70S250 30 296 60" fill="none" stroke="#5a171d" stroke-width="17" stroke-linecap="round"/><path d="M4 96C60 16 110 126 160 66S250 26 296 56" fill="none" stroke="#8c3b40" stroke-width="3" opacity=".6"/></svg>';
var J=[['scissors',SC,1180,500,28,240],['lace',lace(),80,130,-12,470],['lace',lace(),1010,110,16,430],['rib',RIB,330,420,-8,330],['rib',RIB,930,340,24,300],['scrap a','',150,520,-14,270],['scrap b','',1240,240,11,220],['scrap c','',520,90,7,190],['scrap b','',760,450,-21,160],['lace',lace(),260,300,31,300]];
for(var i=0;i<34;i++)J.push(['pearl','',120+rnd(i+500)*1360,90+rnd(i+600)*600,0,16+rnd(i+700)*30]);
J.forEach(function(j,i){var e=el('div','junk '+j[0],j[1]);e.style.left=j[2]+'px';e.style.top=j[3]+'px';e.style.width=j[5]+'px';if(j[0]==='pearl')e.style.height=j[5]+'px';e.style.setProperty('--r',j[4]+'deg');var dx=j[2]+j[5]/2-800,dy=j[3]-520,l=Math.hypot(dx,dy)||1;e.style.setProperty('--ox',dx/l*1300+'px');e.style.setProperty('--oy',dy/l*900+'px');e.style.setProperty('--d',rnd(i)*.25+'s');mess.appendChild(e)});
function p6(){p6reset();[].forEach.call(beads.children,function(b,i){b.style.left=(150+rnd(i+31)*1200)+'px';b.style.top=(120+rnd(i+77)*430)+'px';b.style.transform='rotate('+((rnd(i+5)-.5)*140)+'deg)'});
later(function(){st6.classList.add('ring')},900);later(function(){st6.classList.add('clear');[].forEach.call(beads.children,function(b,i){b.style.transitionDelay=(i*.09)+'s';b.style.left=b.style.getPropertyValue('--fx');b.style.top='110px';b.style.transform='rotate('+[-5,3,-3,5,-4,2,-6][i]+'deg)'})},2100);later(function(){st6.classList.add('ready')},3300)}
function p6reset(){clearT();st6.classList.remove('ring','clear','ready');[].forEach.call(beads.children,function(b){b.style.transitionDelay='0s'})}
phone.addEventListener('click',function(e){e.stopPropagation();ovShow('contact')});
ov.addEventListener('click',function(e){if(ovOpen==='contact'){if(!(e.target.closest&&e.target.closest('a')))ovHide()}else if(ovOpen==='letter'){if(!(curSheet&&curSheet.classList.contains('pho')&&e.target.closest&&e.target.closest('.sh')))closeLetter()}});

/* ---------- navigation ---------- */
function enter(i){if(i===0){if(applied){words();underline();finishLetter()}else writeLetter()}if(i===1)p2();if(i===2)p3();if(i===3)p4();if(i===4)p5();if(i===5)p6()}
function leave(i){if(i===0){stopAll();clearT()}if(i===1)p2reset();if(i===3){rip.classList.remove('go');if(curSheet){curSheet.remove();curSheet=null;curEnv&&curEnv.classList.remove('sent');curEnv=null;ovHide()}}if(i===5){p6reset();if(ovOpen)ovHide()}}
function ui(){prev.hidden=cur===0;next.hidden=cur===0||cur===T-1}
function go(d){if(busy||ovOpen||window.__shut)return;var n=cur+d;if(n<0||n>=T)return;busy=true;
if(cur===0&&d>0){if(!chosen){busy=false;return}chosen=false;stopAll();clearT();words();underline();finishLetter();snapshot().then(tearOut);return}
leave(cur);nb.classList.add('pp');var tp=d>0?pages[cur]:pages[n];tp.style.zIndex=T+10;tp.classList.add('flipping');tp.classList[d>0?'add':'remove']('turned');
cur=n;ui();setTimeout(function(){tp.classList.remove('flipping');nb.classList.remove('pp');stack();enter(cur);busy=false},FL);}
function tearOut(snap){var p=pages[0];applyLang();crumple(snap,function(){cur=1;ui();enter(1);busy=false});
p.style.transition='none';p.classList.add('turned');p.style.visibility='hidden';setTimeout(function(){p.style.transition=''},50)}
/* au retour, la page arrachee revient en place */
var _go=go;go=function(d){if(cur===1&&d<0)pages[0].style.visibility='';_go(d)};
next.onclick=function(){go(1)};prev.onclick=function(){go(-1)};$('#turn').onclick=function(e){e.stopPropagation();go(1)};
addEventListener('keydown',function(e){if(e.key==='Escape'){if(ovOpen==='letter')closeLetter();else if(ovOpen)ovHide();return}if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
var wl=false;addEventListener('wheel',function(e){if(e.ctrlKey)return;var ax=Math.abs(e.deltaX),ay=Math.abs(e.deltaY);
if(ax>ay){e.preventDefault();if(ovOpen||wl||busy||ax<12)return;wl=true;go(e.deltaX>0?1:-1);setTimeout(function(){wl=false},FL+350);return}
if(cur!==2||ovOpen){var t2=e.target.closest?e.target:null;if(!(t2&&(t2.closest('.sheet .sh')||t2.closest('#note'))))e.preventDefault()}},{passive:false});
var sx=0,sy=0;addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
addEventListener('touchend',function(e){if(e.target===foil)return;var p=e.changedTouches[0],dx=p.clientX-sx,dy=p.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(dx<0?1:-1)},{passive:true});

p2reset();
window.__book={start:function(){ui();cur=0;if(skipIntro){lang=hash;words();applyLang();underline();finishLetter()}else writeLetter();var f=null;try{f=sessionStorage.getItem('froisse');sessionStorage.removeItem('froisse')}catch(x){}if(f){chosen=true;later(function(){go(1)},800)}},skip:skipIntro,lang:function(){return lang},
reset:function(){leave(cur);pages.forEach(function(p){p.style.transition='none';p.classList.remove('turned');p.style.visibility=''});cur=0;stack();ui();void nb.offsetWidth;pages.forEach(function(p){p.style.transition=''});words();underline();finishLetter()}};
})();
