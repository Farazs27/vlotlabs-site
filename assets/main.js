(function(){
var d=document.documentElement,EMAIL='j9rh1kqp@mail.grokbot.com';
function setLang(l,save){
  d.lang=l;d.classList.toggle('lang-en',l==='en');
  document.querySelectorAll('[data-set-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-set-lang')===l))});
  document.querySelectorAll('[data-nl]').forEach(function(el){var v=el.getAttribute('data-'+l);if(v==null)return;if(el.tagName==='META')el.setAttribute('content',v);else el.textContent=v});
  document.querySelectorAll('[data-ph-nl]').forEach(function(el){el.setAttribute('placeholder',el.getAttribute('data-ph-'+l))});
  if(save){try{localStorage.setItem('vl-lang',l)}catch(e){}}
}
setLang(d.classList.contains('lang-en')?'en':'nl',false);
document.querySelectorAll('[data-set-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-set-lang'),true)})});
document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear()});
// header + menu
var top=document.querySelector('.top'),burger=document.querySelector('.burger'),menu=document.getElementById('menu');
function onScroll(){if(top)top.classList.toggle('scrolled',window.scrollY>8)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
if(burger&&menu){burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')!=='true';burger.setAttribute('aria-expanded',String(o));menu.classList.toggle('open',o)});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');menu.classList.remove('open')})})}
// reveal
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(el,i){el.style.transitionDelay=(i%3)*70+'ms';io.observe(el)})}else{els.forEach(function(el){el.classList.add('in')})}
// pricing buttons preselect topic
var form=document.getElementById('contact-form');
document.querySelectorAll('[data-topic]').forEach(function(a){a.addEventListener('click',function(){if(form)form.topic.value=a.getAttribute('data-topic')})});
// mailto form
if(form){form.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,first=null;
  ['name','email','message'].forEach(function(n){var f=form[n],bad=!f.value.trim()||(n==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim()));f.setAttribute('aria-invalid',String(bad));if(bad){ok=false;first=first||f}});
  if(!ok){first.focus();return}
  var en=d.lang==='en',v=function(n){return form[n].value.trim()};
  var subject=(en?'Intake request':'Intake-aanvraag')+' – '+v('topic')+' – '+(v('company')||v('name'));
  var body=(en?'Name: ':'Naam: ')+v('name')+'\n'+(en?'Email: ':'E-mail: ')+v('email')+'\n'+(en?'Company: ':'Bedrijf: ')+(v('company')||'-')+'\n'+(en?'Topic: ':'Onderwerp: ')+v('topic')+'\n\n'+v('message')+'\n';
  window.location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  var note=form.querySelector('.form-note');if(note){note.classList.add('ok-msg');note.textContent=en?'Your email app should open now with the message ready. Nothing opened? Email us at '+EMAIL:'Je mailprogramma opent nu met het bericht klaar. Opende er niets? Mail ons op '+EMAIL}});
  form.querySelectorAll('input,textarea').forEach(function(f){f.addEventListener('input',function(){f.removeAttribute('aria-invalid')})})}
})();
