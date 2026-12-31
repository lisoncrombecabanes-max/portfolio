/* Entree : un portant arrive en roulant, des magazines suspendus a des cintres */
(function(){
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var B=window.__book,N=7,MID=3;
var pre=document.getElementById('precover');if(pre)pre.remove();
var started=false;function start(){if(started)return;started=true;B.start()}
if(B.skip){start();return}
var HANGER='<svg class="hg" viewBox="0 0 220 110"><path class="m" d="M110 52V38c0-8 16-10 16-23 0-9-7-14-15-14s-14 6-14 13"/><path class="m" d="M110 52L14 96q-8 6 3 7H203q11-1 3-7z"/></svg>';
var RED='<svg viewBox="0 0 300 410" preserveAspectRatio="none"><rect width="300" height="410" fill="#9d1620"/><text x="150" y="34" text-anchor="middle" fill="#f6ead6" font-family="Cormorant,serif" font-size="17" letter-spacing="6">PORTFOLIO</text><text x="2" y="406" textLength="296" lengthAdjust="spacingAndGlyphs" fill="#f6ead6" font-family="Cormorant,serif" font-weight="700" font-size="178">LISON</text></svg>';
var door=el('div');door.id='rackwrap';
var h='<div class="stage"><div class="rack"><div class="bar"></div><div class="leg lg"></div><div class="leg rg"></div><div class="foot lg"><i></i><i></i></div><div class="foot rg"><i></i><i></i></div>';
for(var i=0;i<N;i++)h+='<button class="mag'+(i===MID?' red':'')+'" style="left:'+(164+i*180)+'px;--d:'+(i*.07)+'s" aria-label="Ouvrir le portfolio">'+HANGER+'<span class="cov">'+(i===MID?RED:'<span class="blank"></span>')+'</span></button>';
door.innerHTML=h+'</div></div>';
document.body.appendChild(door);document.body.classList.add('cov');
var stage=door.firstChild;
function fit(){var s=Math.min(innerWidth/1600,innerHeight/900);if(innerWidth<innerHeight)s=innerWidth/1420;stage.style.transform='translate(-50%,-50%) scale('+s+')'}
fit();addEventListener('resize',fit);
var done=false;
[].forEach.call(door.querySelectorAll('.mag'),function(m){m.onclick=function(e){e.stopPropagation();if(done)return;done=true;
var i=[].indexOf.call(m.parentNode.querySelectorAll('.mag'),m);
door.classList.add('picked');m.classList.add('pick');
var cv=m.querySelector('.cov'),r=cv.getBoundingClientRect();if(i!==MID)cv.innerHTML=RED;
var book=el('div','',RED);book.id='bookcover';
book.style.cssText='position:fixed;z-index:1600;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;transform-origin:0 50%;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:14px 18px 40px rgba(60,40,20,.3)';
book.firstChild.style.cssText='display:block;width:100%;height:100%';
document.body.appendChild(book);cv.style.visibility='hidden';
/* 1. le magazine grandit jusqu'a la taille du carnet */
book.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'},{left:'0px',top:'0px',width:'100%',height:'100%'}],{duration:850,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'}).onfinish=function(){
door.remove();document.body.classList.remove('cov');start();
/* 2. la couverture se tourne comme une page */
book.animate([{transform:'perspective(3200px) rotateY(0deg)',filter:'brightness(1)'},{transform:'perspective(3200px) rotateY(-100deg)',filter:'brightness(.7)'}],{duration:1100,easing:'cubic-bezier(.45,.05,.35,1)',fill:'forwards'}).onfinish=function(){book.remove()}}}});
})();
