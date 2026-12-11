(function(){
  var $=function(i){return document.getElementById(i)};
  var stage=$('stage');
  function upd(){
    var t=$('to').value.trim()||'Dost';
    var f=$('from').value.trim();
    $('toOut').textContent=t;
    $('coverTo').textContent='For '+t;
    $('coverFrom').textContent=f?('From '+f):'';
    $('fromOut').textContent=f?('With love, '+f):'With love';
  }
  $('to').addEventListener('input',upd);
  $('from').addEventListener('input',upd);
  function toggle(){stage.classList.toggle('open')}
  function lbl(){$('toggle').textContent=stage.classList.contains('open')?'Card band karein':'Card kholein'}
  new MutationObserver(lbl).observe(stage,{attributes:true});lbl();
  $('toggle').addEventListener('click',toggle);
  $('card').addEventListener('click',toggle);
  $('again').addEventListener('click',function(){
    stage.classList.remove('open');
    var t=$('toOut');t.style.animation='none';void t.offsetWidth;t.style.animation='';
    setTimeout(function(){stage.classList.add('open')},900);
  });
  setTimeout(function(){stage.classList.add('open')},900);

  var BASE='https://claude.ai/artifact/5uNn7WNr1PwgeLuDqKR1Eu';
  function hx(t){return Array.prototype.map.call(new TextEncoder().encode(t),function(b){return ('0'+b.toString(16)).slice(-2)}).join('')}
  function unhx(h){try{var a=[];for(var i=0;i<h.length;i+=2)a.push(parseInt(h.substr(i,2),16));return new TextDecoder().decode(new Uint8Array(a))}catch(e){return ''}}
  function mkLink(){return BASE+'#c'+hx($('to').value.trim())+'-'+hx($('from').value.trim())}
  function drawShare(){
    var u=mkLink(),q=$('qr');$('link').value=u;
    if(typeof qrcode==='undefined'){q.textContent='';return}
    var m=qrcode(0,'M');m.addData(u);m.make();
    var n=m.getModuleCount(),d='';
    for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(m.isDark(r,k))d+='M'+(k+4)+','+(r+4)+'h1v1h-1z';
    q.innerHTML='<svg viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'"/></svg>';
  }
  function refresh(){if(!$('share').hidden)drawShare()}
  $('mk').addEventListener('click',function(){var s=$('share');s.hidden=!s.hidden;if(!s.hidden)drawShare()});
  $('to').addEventListener('input',refresh);
  $('from').addEventListener('input',refresh);
  $('copy').addEventListener('click',function(){
    var l=$('link');l.select();
    try{navigator.clipboard.writeText(l.value).then(function(){$('copy').textContent='Copy ho gaya!'},function(){document.execCommand('copy')})}catch(e){document.execCommand('copy')}
    setTimeout(function(){$('copy').textContent='Link copy karein'},1800);
  });
  function recv(){
    var m=/^#c([0-9a-f]*)-([0-9a-f]*)$/.exec(location.hash);
    if(m){$('to').value=unhx(m[1]).slice(0,24);$('from').value=unhx(m[2]).slice(0,24);upd();document.body.classList.add('recv')}
    else document.body.classList.remove('recv');
  }
  recv();addEventListener('hashchange',recv);
  $('own').addEventListener('click',function(){location.hash='';document.body.classList.remove('recv')});

  var c=$('snow'),x=c.getContext('2d'),w,h,flakes=[];
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){w=c.width=innerWidth;h=c.height=innerHeight}
  size();addEventListener('resize',size);
  for(var i=0;i<(reduce?30:110);i++)flakes.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.6+.8,s:Math.random()*.9+.3,d:Math.random()*6});
  var a=0;
  function draw(){
    x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.85)';x.beginPath();
    a+=.01;
    flakes.forEach(function(f){
      x.moveTo(f.x,f.y);x.arc(f.x,f.y,f.r,0,6.3);
      if(!reduce){f.y+=f.s+f.r*.15;f.x+=Math.sin(a+f.d)*.5;
        if(f.y>h){f.y=-5;f.x=Math.random()*w}}
    });
    x.fill();
    if(!reduce)requestAnimationFrame(draw);
  }
  draw();
})();
