(function(){
var hd=document.getElementById('hd');
function sc(){hd.classList.toggle('on',scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
var m=document.getElementById('mnav'),bu=document.getElementById('burger');
function mo(o){m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);bu.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
bu.onclick=function(){mo(true)};document.getElementById('mclose').onclick=function(){mo(false)};
m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mo(false)})});
// karuzela pytań: strzałki + przeciąganie myszą
var t=document.getElementById('track');
function step(d){var c=t.querySelector('.karta');t.scrollBy({left:d*(c.offsetWidth+24),behavior:'smooth'})}
document.getElementById('prev').onclick=function(){step(-1)};document.getElementById('next').onclick=function(){step(1)};
var dn=false,sx=0,sl=0,mv=false;
t.addEventListener('mousedown',function(e){dn=true;mv=false;sx=e.pageX;sl=t.scrollLeft;t.classList.add('drag')});
addEventListener('mousemove',function(e){if(!dn)return;var dx=e.pageX-sx;if(Math.abs(dx)>4)mv=true;t.scrollLeft=sl-dx});
addEventListener('mouseup',function(){if(!dn)return;dn=false;t.classList.remove('drag')});
// mapa Google dopiero przy przewinięciu
var mp=document.getElementById('mapa');
function mapa(){if(mp.firstChild)return;var f=document.createElement('iframe');f.src='https://www.google.com/maps?q='+encodeURIComponent(mp.dataset.q)+'&output=embed';f.title='Mapa dojazdu';f.loading='lazy';mp.appendChild(f)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){mapa();io.disconnect()}},{rootMargin:'300px'});io.observe(mp)}else mapa();
// formularz pokazowy
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();document.getElementById('finfo').hidden=false});
})();
