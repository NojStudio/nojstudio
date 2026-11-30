/* No'j Studio · comportamiento común de todas las páginas */
(function(){
  var $=function(s){return document.querySelector(s)};
  var yr=$('#yr'); if(yr) yr.textContent=new Date().getFullYear();

  // menú móvil
  var sheet=$('#sheet'),mb=$('#menuBtn'),top=$('.top');
  if(mb&&sheet){
    mb.addEventListener('click',function(){var o=sheet.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
    sheet.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){sheet.classList.remove('open');mb.setAttribute('aria-expanded',false)})});
  }

  // menú de áreas (escritorio)
  var dd=$('#ddBtn'),mega=$('#mega');
  function megaSet(o){if(!mega)return;mega.classList.toggle('open',o);dd.setAttribute('aria-expanded',o)}
  if(dd&&mega){
    dd.addEventListener('click',function(e){e.stopPropagation();megaSet(!mega.classList.contains('open'))});
    document.addEventListener('click',function(e){if(!mega.contains(e.target))megaSet(false)});
    mega.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){megaSet(false)})});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){megaSet(false);if(sheet)sheet.classList.remove('open')}});

  // la barra se esconde al bajar y regresa al subir; al saltar a una sección se quita del camino
  var lastY=scrollY,jump=0;
  addEventListener('scroll',function(){
    if(!top)return;
    var y=scrollY,open=(sheet&&sheet.classList.contains('open'))||(mega&&mega.classList.contains('open'));
    if(open||y<140){top.classList.remove('hide')}
    else if(Date.now()<jump||y>lastY+4){top.classList.add('hide')}
    else if(y<lastY-4){top.classList.remove('hide')}
    lastY=y;
  },{passive:true});
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){if(a.getAttribute('href')!=='#inicio')jump=Date.now()+1200})});

  // video de portada con sonido
  var v=$('#reel'),snd=$('#snd');
  if(v&&snd){
    snd.addEventListener('click',function(){
      v.muted=!v.muted; if(!v.muted) v.play();
      $('#sndIc').innerHTML='<use href="#'+(v.muted?'vol0':'vol1')+'"/>';
      $('#sndTx').textContent=v.muted?'Activar sonido':'Silenciar';
    });
  }

  // visor de fotos y videos
  var lb=$('#lb'),stage=$('#lbStage'),cap=$('#lbCap'),tiles=[].slice.call(document.querySelectorAll('.tile')),idx=-1;
  function resume(){if(v&&v.paused&&v.dataset.wasPlaying)v.play()}
  function open(html,c,i){if(!lb)return;stage.innerHTML=html;cap.textContent=c||'';idx=i;$('#lbP').style.display=$('#lbN').style.display=(i<0||tiles.length<2)?'none':'grid';lb.classList.add('open');document.body.style.overflow='hidden';if(v&&!v.paused){v.dataset.wasPlaying=1;v.pause()}}
  function close(){lb.classList.remove('open');stage.innerHTML='';document.body.style.overflow='';resume()}
  function show(i){
    idx=(i+tiles.length)%tiles.length;var t=tiles[idx];
    if(t.dataset.video) open('<video src="'+t.dataset.video+'" controls autoplay playsinline></video>',t.dataset.cap,idx);
    else {var im=t.querySelector('img');open('<img src="'+(t.dataset.full||im.getAttribute('src'))+'" alt="'+im.alt+'">',t.dataset.cap,idx)}
  }
  tiles.forEach(function(t,i){t.addEventListener('click',function(){show(i)})});
  var rm=$('#reelMax'); if(rm) rm.addEventListener('click',function(){open('<video src="'+rm.dataset.src+'" controls autoplay playsinline></video>',rm.dataset.cap||'',-1)});
  if(lb){
    $('#lbX').addEventListener('click',close);
    $('#lbP').addEventListener('click',function(){show(idx-1)});
    $('#lbN').addEventListener('click',function(){show(idx+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)close()});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(idx>=0&&e.key==='ArrowRight')show(idx+1);if(idx>=0&&e.key==='ArrowLeft')show(idx-1)});
  }

  // pestañas de precios
  document.querySelectorAll('.seg').forEach(function(seg){
    var bs=[].slice.call(seg.querySelectorAll('button'));
    bs.forEach(function(b){b.addEventListener('click',function(){
      bs.forEach(function(x){x.setAttribute('aria-selected',x===b);var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=x!==b});
    })});
  });

  // brief que se envía por WhatsApp
  document.querySelectorAll('form.brief').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var lines=[f.dataset.intro||'Hola, me gustaría cotizar con No\'j Studio.',''];
      f.querySelectorAll('[name]').forEach(function(el){if(el.value.trim())lines.push(el.dataset.label+': '+el.value.trim())});
      window.open('https://wa.me/525574582059?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    });
  });

  // aparición al hacer scroll
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  } else document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
})();
