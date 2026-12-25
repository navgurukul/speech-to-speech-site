/* Home page: product cards hanging from the coral line, with a real pendulum swing. */
(function(){
  var products = window.NG_PRODUCTS || [];
  var shelf = document.getElementById('shelf');
  if(!shelf) return;

  var LENS = [24, 52, 34];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bodies = [], cols = 0, raf = 0, last = 0;

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function columns(){
    var w = window.innerWidth;
    return w >= 1024 ? 3 : (w >= 640 ? 2 : 1);
  }

  function makeCard(p, i){
    var L = LENS[i % LENS.length];
    var el = document.createElement('div');
    el.className = 'hang';
    el.style.setProperty('--L', L + 'px');
    el.innerHTML =
      '<span class="thread" aria-hidden="true"></span>' +
      '<a class="card" href="' + esc(p.url) + '" draggable="false" data-id="' + esc(p.id) + '">' +
        '<span class="pic"><img src="' + esc(p.image) + '" alt="" width="1000" height="600" loading="lazy" decoding="async" draggable="false"></span>' +
        '<span class="name">' + esc(p.name) + '</span>' +
        '<span class="tag">' + esc(p.tagline) + '</span>' +
      '</a>';
    var img = el.querySelector('img');
    img.addEventListener('error', function(){ img.remove(); });   // picture not added yet: keep the grey frame
    return { el: el, a: el.querySelector('a'), L: L, k: 5200 / (L + 90), th: 0, v: 0, drag: null };
  }

  function rail(){ var r = document.createElement('div'); r.className = 'rail'; r.setAttribute('aria-hidden','true'); return r; }

  function render(){
    var n = columns();
    if(n === cols) return;
    cols = n;
    if(raf){ cancelAnimationFrame(raf); raf = 0; }
    shelf.innerHTML = '';
    bodies = products.map(makeCard);
    shelf.className = 'shelf ' + (n === 1 ? 'chain' : 'cols-' + n);

    if(n === 1){
      shelf.appendChild(rail());
      var col = document.createElement('div');
      col.className = 'wrap'; 
      var inner = document.createElement('div'); inner.className = 'col';
      bodies.forEach(function(b){ inner.appendChild(b.el); });
      col.appendChild(inner); shelf.appendChild(col);
    } else {
      for(var i = 0; i < bodies.length; i += n){
        shelf.appendChild(rail());
        var wrap = document.createElement('div'); wrap.className = 'wrap';
        var row = document.createElement('div'); row.className = 'row';
        bodies.slice(i, i + n).forEach(function(b){ row.appendChild(b.el); });
        wrap.appendChild(row); shelf.appendChild(wrap);
      }
    }

    bodies.forEach(attach);
    if(!reduce){
      bodies.forEach(function(b, i){ b.th = (i % 2 ? -0.05 : 0.05); set(b); });
      start();
    }
  }

  function set(b){ b.el.style.transform = b.th ? 'rotate(' + b.th.toFixed(5) + 'rad)' : ''; }

  function start(){ if(!raf){ last = 0; raf = requestAnimationFrame(tick); } }

  function tick(t){
    var dt = last ? Math.min((t - last) / 1000, 1/30) : 1/60;
    last = t;
    var moving = false;
    for(var i = 0; i < bodies.length; i++){
      var b = bodies[i];
      if(b.drag){ moving = true; continue; }
      b.v += (-b.k * Math.sin(b.th) - 1.5 * b.v) * dt;
      b.th += b.v * dt;
      if(Math.abs(b.th) < 0.0008 && Math.abs(b.v) < 0.0008){ b.th = 0; b.v = 0; }
      else moving = true;
      set(b);
    }
    raf = moving ? requestAnimationFrame(tick) : 0;
  }

  function angleTo(b, x, y){ return -Math.atan2(x - b.drag.px, y - b.drag.py); }

  function attach(b){
    var a = b.a;

    a.addEventListener('click', function(e){
      if(a._dragged){ e.preventDefault(); a._dragged = false; }
    });

    if(reduce) return;

    // a small push when the mouse arrives, only if the card is at rest
    a.addEventListener('pointerenter', function(e){
      if(e.pointerType !== 'mouse' || b.drag) return;
      if(Math.abs(b.th) < 0.002 && Math.abs(b.v) < 0.01){
        var r = a.getBoundingClientRect();
        b.v += 0.22 * (e.clientX < r.left + r.width / 2 ? -1 : 1);
        start();
      }
    });

    a.addEventListener('pointerdown', function(e){
      if(e.button !== 0) return;
      var r = b.el.getBoundingClientRect();
      b.drag = { px: r.left + r.width / 2, py: r.top, sx: e.clientX, sy: e.clientY,
                 moved: false, id: e.pointerId, th0: b.th, g0: 0, lastTh: b.th, lastT: performance.now() };
      b.drag.g0 = angleTo(b, e.clientX, e.clientY);
      b.v = 0;
    });

    a.addEventListener('pointermove', function(e){
      var d = b.drag;
      if(!d || e.pointerId !== d.id) return;
      if(!d.moved){
        if(Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
        d.moved = true;
        try{ a.setPointerCapture(e.pointerId); }catch(err){}
      }
      var th = d.th0 + (angleTo(b, e.clientX, e.clientY) - d.g0);
      th = Math.max(-0.7, Math.min(0.7, th));
      var now = performance.now(), dt = Math.max((now - d.lastT) / 1000, 0.001);
      b.v = (th - d.lastTh) / dt;
      d.lastTh = th; d.lastT = now;
      b.th = th; set(b);
    });

    function release(e){
      var d = b.drag;
      if(!d || e.pointerId !== d.id) return;
      if(d.moved){ a._dragged = true; b.v = Math.max(-4, Math.min(4, b.v)); }
      b.drag = null;
      start();
    }
    a.addEventListener('pointerup', release);
    a.addEventListener('pointercancel', release);
  }

  render();
  var tmr;
  window.addEventListener('resize', function(){ clearTimeout(tmr); tmr = setTimeout(render, 120); });
})();
