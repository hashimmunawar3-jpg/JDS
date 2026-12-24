(function(){
'use strict';
var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
d.documentElement.classList.add('js');

/* nav */
var nav=$('#nav'),burger=$('#burger'),menu=$('#menu'),totop=$('#totop');
function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')}
burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
$$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);closeModal()}});
function onScroll(){var y=window.scrollY;nav.classList.toggle('solid',y>30);totop.classList.toggle('show',y>700)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
totop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

/* active link */
var links=$$('.menu a[href^="#"]:not(.btn)');
if('IntersectionObserver' in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('act',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(function(l){var s=$(l.getAttribute('href'));if(s)so.observe(s)});
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12});
  $$('.reveal').forEach(function(el){ro.observe(el)});
}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}

/* preselect service from CTA links */
var sel=$('#service');
$$('[data-service]').forEach(function(a){a.addEventListener('click',function(){sel.value=a.getAttribute('data-service')})});

/* portfolio filter */
var tiles=$$('.tile');
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){
  $$('.filters button').forEach(function(x){x.classList.toggle('on',x===b)});
  var f=b.getAttribute('data-f');
  tiles.forEach(function(t){t.classList.toggle('hide',f!=='all'&&t.getAttribute('data-cat').split(' ').indexOf(f)<0)});
})});

/* modal */
var modal=$('#modal'),mbody=$('#mbody'),lastFocus=null;
function openModal(t){
  lastFocus=t;mbody.innerHTML='';
  var src=t.getAttribute('data-src'),el;
  if(t.getAttribute('data-type')==='video'){el=d.createElement('video');el.controls=true;el.autoplay=true;el.playsInline=true;el.preload='metadata';el.src=src;el.setAttribute('poster',$('img',t).getAttribute('src'))}
  else{el=d.createElement('img');el.src=src;el.alt=$('img',t).alt}
  mbody.appendChild(el);modal.hidden=false;d.body.style.overflow='hidden';$('#mclose').focus();
}
function closeModal(){
  if(modal.hidden)return;
  var v=$('video',mbody);if(v)v.pause();
  mbody.innerHTML='';modal.hidden=true;d.body.style.overflow='';if(lastFocus)lastFocus.focus();
}
tiles.forEach(function(t){t.addEventListener('click',function(){openModal(t)})});
$('#mclose').addEventListener('click',closeModal);
modal.addEventListener('click',function(e){if(e.target===modal||e.target===mbody)closeModal()});

/* enquiry form -> WhatsApp (no backend) */
var form=$('#form'),WA='917904109242';
function check(f){
  var ok=true;
  $$('label',f).forEach(function(l){
    var i=$('input,select,textarea',l),e=$('.err',l),v=i.value.trim(),m='';
    if(!v)m='Please fill in this field.';
    else if(i.name==='phone'&&!/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g,'').replace(/^(\+?91|0)/,'')))m='Enter a valid 10-digit Indian mobile number.';
    else if(i.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Enter a valid email address.';
    else if(i.name==='msg'&&v.length<10)m='Please add a few more details (at least 10 characters).';
    e.textContent=m;l.classList.toggle('bad',!!m);if(m)ok=false;
  });
  return ok;
}
form.addEventListener('submit',function(ev){
  ev.preventDefault();
  if(!check(form)){var b=$('.bad input,.bad select,.bad textarea',form);if(b)b.focus();return}
  var g=function(n){return form.elements[n].value.trim()};
  var text='Hello V SCALE, I would like to make an enquiry.\n\n*Name:* '+g('name')+'\n*Business / Brand:* '+g('brand')+'\n*Mobile:* '+g('phone')+'\n*Email:* '+g('email')+'\n*Service Required:* '+g('service')+'\n*Requirements:* '+g('msg');
  var w=window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank','noopener');
  if(!w)window.location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(text);
});
$$('input,select,textarea',form).forEach(function(i){i.addEventListener('input',function(){var l=i.closest('label');l.classList.remove('bad');$('.err',l).textContent=''})});
})();

(function(){var v=document.getElementById("heroVid"),b=document.getElementById("heroSnd");if(!v||!b)return;b.addEventListener("click",function(){v.muted=!v.muted;if(!v.muted)v.play();b.textContent=v.muted?"🔇":"🔊";b.setAttribute("aria-label",v.muted?"Turn sound on":"Turn sound off")})})();
