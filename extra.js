(function(){
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var B=window.__book;
/* ----- le carnet : couverture, ouverture, fermeture, bibliotheque ----- */
var book=el('div');book.id='book';
book.innerHTML='<div class="vol"><div class="pagesedge"></div><div class="inside"></div><div class="cover"><div class="front"><div class="label"><i></i><span>Lison</span><small>portfolio</small><img src="pearlpin.png" alt=""></div><img class="cord" src="v3/cord.webp" alt="" draggable="false"></div><div class="back"></div></div><div class="rings"></div></div>';
document.body.appendChild(book);
var vol=book.querySelector('.vol'),VW=750,VH=500;
document.body.classList.add('cov');
var pc=document.getElementById('precover');if(pc)pc.remove();
function fillScale(){return Math.max(innerWidth/VW,innerHeight/VH)*1.02}
/* les anneaux ont, a l'arrivee, exactement la largeur de ceux des pages */
function sizeRings(){var sp=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp'))||100;book.style.setProperty('--rw',Math.max(46,sp/fillScale())+'px')}
sizeRings();addEventListener('resize',sizeRings);
function T(s,r){return 'translate(-50%,-50%) scale('+s+') rotate('+(r||0)+'deg)'}
function baseScale(){return Math.min(innerWidth*.56/VW,innerHeight*.62/VH)}
function openBook(done){
var s=fillScale(),k=baseScale();
var a=vol.animate([{transform:T(k*.55,-12),opacity:0},{transform:T(k*.8,-6),opacity:1,offset:.18},{transform:T(k*1.1,2.5),opacity:1,offset:.62},{transform:T(k,0),opacity:1}],{duration:1700,easing:'cubic-bezier(.4,.05,.25,1)',fill:'forwards'});
setTimeout(function(){book.classList.add('untie')},1150);
a.onfinish=function(){setTimeout(function(){book.classList.add('opening');
var b=vol.animate([{transform:T(k),opacity:1},{transform:T(s),opacity:1}],{duration:1100,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
b.onfinish=function(){book.classList.add('fade');document.body.classList.remove('cov');setTimeout(function(){book.classList.add('hidden');done&&done()},450)}},250)}}
var started=false;
function start(){if(started)return;started=true;B.start()}
function intro(){if(B.skip){book.classList.add('hidden');document.body.classList.remove('cov');start();return}openBook(start)}
book.addEventListener('click',function(){if(!started){vol.getAnimations().forEach(function(a){a.finish()})}});
var f=document.fonts&&document.fonts.load?Promise.all([document.fonts.load('60px "Pinyon Script"'),document.fonts.load('30px Cormorant'),document.fonts.load('30px Reenie')]):Promise.resolve();
var pics=['v3/cover.webp','v3/cord.webp','v3/rings.png'].map(function(u){return new Promise(function(ok){var i=new Image();i.onload=i.onerror=ok;i.src=u})});
var gone=false;function g(){if(!gone){gone=true;intro()}}Promise.all(pics.concat(f)).then(g,g);setTimeout(g,3500);
})();
