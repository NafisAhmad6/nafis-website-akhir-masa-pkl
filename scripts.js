(function(){
  var nav=document.getElementById('nav'),btn=document.getElementById('menu');
  btn.addEventListener('click',function(){
    var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);
  });
  var links=[].slice.call(nav.querySelectorAll('a'));
  links.forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)})});
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function setActive(){
    var y=window.scrollY+120,cur=0;
    secs.forEach(function(s,i){if(s.offsetTop<=y)cur=i});
    if(window.innerHeight+window.scrollY>=document.body.scrollHeight-4)cur=secs.length-1;
    links.forEach(function(a,i){a.classList.toggle('active',i===cur)});
  }
  window.addEventListener('scroll',setActive,{passive:true});setActive();
})();
