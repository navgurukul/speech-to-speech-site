/* Detail pages: build the page from products.js, using the id on <body data-product="..."> */
(function(){
  var id = document.body.getAttribute('data-product');
  var p = (window.NG_PRODUCTS || []).filter(function(x){ return x.id === id; })[0];
  var root = document.getElementById('detail');
  if(!p || !root) return;
  var contact = window.NG_CONTACT || '';

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function list(a, fn){ return (a || []).map(fn).join(''); }

  var mail = 'mailto:' + contact + '?subject=' + encodeURIComponent(p.name + ' for our organisation');
  var store = '<a class="btn" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.cta) + '</a>';

  var html = '';

  // hero
  html +=
    '<section class="d-hero"><div class="wrap d-hero-grid">' +
      '<div>' +
        '<p class="d-name">' + esc(p.name) + '</p>' +
        '<h1>' + esc(p.headline || p.tagline) + '</h1>' +
        '<p class="lede">' + esc(p.lede || '') + '</p>' +
        '<div class="d-actions">' + store +
          (p.orgs ? '<a class="btn btn-ghost" href="#orgs">For schools and NGOs</a>' : '') +
        '</div>' +
      '</div>' +
      '<span class="pic d-pic"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' screens" width="1000" height="600" decoding="async"></span>' +
    '</div></section>';

  // quick facts
  if(p.facts) html +=
    '<section class="d-facts"><div class="wrap"><dl class="facts">' +
      list(p.facts, function(f){ return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }) +
    '</dl></div></section>';

  // why
  if(p.why) html +=
    '<section class="d-sec"><div class="wrap narrow"><h2>Why we built it</h2><p class="body">' + esc(p.why) + '</p></div></section>';

  // how it works
  if(p.steps) html +=
    '<section class="d-sec"><div class="wrap"><h2>How it works</h2><ol class="d-steps">' +
      list(p.steps, function(s, i){ return '<li><span class="n">' + (i + 1) + '</span><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></li>'; }) +
    '</ol></div></section>';

  // features
  if(p.features) html +=
    '<section class="d-sec"><div class="wrap"><h2>What\u2019s inside</h2><div class="d-tiles">' +
      list(p.features, function(f){ return '<div class="d-tile"><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>'; }) +
    '</div></div></section>';

  // for organisations
  if(p.orgs) html +=
    '<section class="d-sec" id="orgs"><div class="wrap"><div class="d-orgs">' +
      '<h2>For schools and NGOs</h2><p>' + esc(p.orgs) + '</p>' +
      '<div class="d-actions">' + (contact ? '<a class="btn btn-light" href="' + esc(mail) + '">Talk to us</a>' : '') +
      '<a class="btn btn-ghost-light" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.cta) + '</a></div>' +
    '</div></div></section>';

  // faq
  if(p.faq) html +=
    '<section class="d-sec"><div class="wrap narrow"><h2>Questions</h2>' +
      list(p.faq, function(q){ return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }) +
    '</div></section>';

  // closing
  html +=
    '<section class="d-end"><div class="wrap"><h2>' + esc(p.name) + '</h2><p>' + esc(p.tagline) + '</p>' + store + '</div></section>';

  root.innerHTML = html;
  var img = root.querySelector('.d-pic img');
  if(img) img.addEventListener('error', function(){ img.remove(); });
})();
