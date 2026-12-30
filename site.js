// Dil: kayıtlı seçim > tarayıcı dili; TR değilse EN
(function(){
  var k='lm-lang',s=null;try{s=localStorage.getItem(k)}catch(e){}
  var l=s||((navigator.language||'').toLowerCase().indexOf('tr')===0?'tr':'en');
  var d=document.documentElement;d.setAttribute('data-l',l);d.lang=l;
  window.setLang=function(x){d.setAttribute('data-l',x);d.lang=x;try{localStorage.setItem(k,x)}catch(e){}
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===x)})};
  document.addEventListener('DOMContentLoaded',function(){setLang(l)});
})();
