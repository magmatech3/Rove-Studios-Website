/* ============================================================
   ROVE STUDIOS — shared app logic (all pages)
   ============================================================ */
(function(){
"use strict";
var $  = function(s){ return document.querySelector(s); };
var $$ = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
var fmt = function(n){ return 'Rs. ' + n.toLocaleString('en-US'); };

/* ============================================================
   GLOBAL HEADER CONTROLLER — runs first, on every page.
   Independent of the rest of this file so a later failure can
   never disable the navbar. Hides on scroll down, reveals on
   scroll up, always visible near the top.
   ============================================================ */
(function initHeader(){
  var header = document.getElementById('siteHeader');
  if (!header) return;

  var REVEAL_LINE = 140;   /* always pinned open this close to the top */
  var lastY = 0;
  var ticking = false;

  function currentY(){
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }
  /* pause only while an overlay that owns the scroll is genuinely open —
     never keyed off a body class that can get stuck after a modal/drawer */
  function overlayOpen(){
    return !!(document.querySelector('.drawer.on') ||
              document.querySelector('.search-panel.on') ||
              document.querySelector('.pmodal.on'));
  }

  function sync(){
    var y  = currentY();
    var dy = y - lastY;

    header.classList.toggle('is-scrolled', y > 8);

    if (overlayOpen()){
      header.classList.remove('is-hidden');
    } else if (y <= REVEAL_LINE){
      header.classList.remove('is-hidden');          /* top of page → always shown */
    } else if (dy > 6){
      header.classList.add('is-hidden');             /* scrolling down → slide away */
    } else if (dy < -4){
      header.classList.remove('is-hidden');          /* scrolling up → slide back */
    }

    lastY = y;
    ticking = false;
  }

  function queue(){
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(sync);
  }

  window.addEventListener('scroll', queue, { passive: true });
  /* capture-phase listener also catches document-level scrolling on any page */
  document.addEventListener('scroll', queue, { passive: true, capture: true });
  window.addEventListener('resize', queue);
  window.addEventListener('hashchange', queue);
  /* bfcache restore (back/forward) — resync instead of trusting a stale offset */
  window.addEventListener('pageshow', function(e){ lastY = currentY(); sync(); });
  window.addEventListener('load', function(){ lastY = currentY(); sync(); });

  lastY = currentY();
  sync();
})();

/* ---------- catalog — Drop Vol. 01 (front / side / back views) ---------- */
var CATALOG = {
  p1: {name:'Techwear Utility Jacket', price:5499, cat:"Men's Jacket",
    img:'./assets/pic%201.jpeg',
    views:{front:'./assets/pic%201.jpeg', side:'./assets/pic%201%20side.jpeg', back:'./assets/pic%201%20back.jpeg'},
    desc:'Cut from a ripstop shell with fully taped seams. Utility chest pockets, storm collar and a boxy drop-shoulder fit — engineered for the monsoon commute, styled for everything after.'},
  p2: {name:'Void Graphic Tee', price:2199, cat:"Men's Tee",
    img:'./assets/pic%202.jpeg',
    views:{front:'./assets/pic%202.jpeg', side:'./assets/pic%202%20side.jpeg', back:'./assets/pic%202%20back.jpeg'},
    desc:'240gsm heavyweight cotton with an oversized boxy cut. Chest Turbo graphic, screen-printed in Karachi — pre-washed so it never shrinks out of shape.'},
  p3: {name:'Wide-Leg Cargo Pants', price:3299, cat:"Men's Bottoms",
    img:'./assets/pic%203.jpeg',
    views:{front:'./assets/pic%203.jpeg', side:'./assets/pic%203%20side.jpeg', back:'./assets/pic%203%20back.jpeg'},
    desc:'Bellowed thigh pockets, adjustable hem and a true wide-leg drape. Garment-dyed olive canvas that breaks in like your favorite pair of denim.'},
  p4: {name:'Shadow Oversized Hoodie', price:3899, cat:"Women's Hoodie",
    img:'./assets/pic%204.jpeg',
    views:{front:'./assets/pic%204.jpeg', side:'./assets/pic%204%20side.jpeg', back:'./assets/pic%204%20back.jpeg'},
    desc:'480gsm brushed fleece with drop shoulders and a double-layer hood. Garment-dyed grey that fades exactly like vintage — because it should.'},
  p5: {name:"Women's Varsity Jacket", price:4899, was:5999, cat:"Women's Jacket",
    img:'./assets/pic%205.jpeg',
    views:{front:'./assets/pic%205.jpeg', side:'./assets/pic%205%20side.jpeg', back:'./assets/pic%205%20back.jpeg'},
    desc:'Wool-blend body with contrast sleeves and a chenille chest patch. Cropped, boxy and unapologetically loud — last units from Vol. 01.'},
  p6: {name:"Women's Oversized Tee", price:1999, was:2499, cat:"Women's Tee",
    img:'./assets/pic%206.jpeg',
    views:{front:'./assets/pic%206.jpeg', side:'./assets/pic%206%20side.jpeg', back:'./assets/pic%206%20back.jpeg'},
    desc:'Oversized boyfriend cut in washed black cotton. Asterismic back print with raw-edge sleeves — the one you will steal from your own closet daily.'},
  p7: {name:"Women's Baggy Cargo Jeans", price:3599, was:4499, cat:"Women's Bottoms",
    img:'./assets/pic%207.jpeg',
    views:{front:'./assets/pic%207.jpeg', side:'./assets/pic%207%20side.jpeg', back:'./assets/pic%207%20back.jpeg'},
    desc:'Wide-leg baggy denim with utility cargo pockets and a slouched, floor-grazing drape. Washed indigo that looks broken-in from day one — final run.'},

  /* ---------- fragrance line (bottle front · model side; no back view) ---------- */
  p8: {name:'EMBER OUD', price:6499, cat:"Men's Fragrance",
    img:'./assets/perfume%201.jpeg',
    views:{front:'./assets/perfume%201.jpeg', side:'./assets/perfume%201%20model.jpeg'},
    labels:['Bottle','On Model'], sizes:['50 ml'],
    desc:'Smoked oud wrapped in burnt amber and saffron leather. A slow-burn signature that lingers long after midnight — 50 ml, bottled in matte black glass.'},
  p9: {name:'SURGE AQUA', price:5999, cat:"Men's Fragrance",
    img:'./assets/perfume%202.jpeg',
    views:{front:'./assets/perfume%202.jpeg', side:'./assets/perfume%202%20model.jpeg'},
    labels:['Bottle','On Model'], sizes:['50 ml'],
    desc:'Cold marine accord cut with bergamot and wet stone. Clean, sharp and restless — like the first dive of summer. 50 ml in frosted glass.'},
  p10: {name:'NOIR BLOOM', price:7199, cat:"Women's Fragrance",
    img:'./assets/perfume%203.jpeg',
    views:{front:'./assets/perfume%203.jpeg', side:'./assets/perfume%203%20model.jpeg'},
    labels:['Bottle','On Model'], sizes:['50 ml'],
    desc:'Black orchid and dark rose folded into vanilla smoke. A velvet-floral shadow that wears close and lasts all day — 50 ml, bottled in onyx glass.'},
  p11: {name:'SOLAR AMBER', price:6899, cat:"Women's Fragrance",
    img:'./assets/perfume%204.jpeg',
    views:{front:'./assets/perfume%204.jpeg', side:'./assets/perfume%204%20model.jpeg'},
    labels:['Bottle','On Model'], sizes:['50 ml'],
    desc:'Golden amber, warm tonka and a flash of mandarin. Sunlit skin in a bottle — soft, radiant, endlessly wearable. 50 ml in amber glass.'}
};
var VIEW_LABEL = ['Front','Side','Back'];

/* ---------- toast ---------- */
var toastEl = $('#toast'), toastTimer = null;
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove('on'); }, 2300);
}

/* ---------- reveal — staggered fade + rise ---------- */
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.12});
  $$('.reveal').forEach(function(el){
    var p = el.parentElement;
    if (p) {
      var idx = Array.prototype.filter.call(p.children, function(c){
        return c.classList && c.classList.contains('reveal');
      }).indexOf(el);
      if (idx > 0) el.style.setProperty('--rd', Math.min(idx, 6) * 70 + 'ms');
    }
    io.observe(el);
  });
} else {
  $$('.reveal').forEach(function(el){ el.classList.add('in'); });
}

/* ---------- old inline navbar block removed — see GLOBAL HEADER CONTROLLER at top ---------- */

/* ---------- drawers / search / scrim ---------- */
var scrim = $('#scrim'),
    navDrawer = $('#navDrawer'),
    cartDrawer = $('#cartDrawer'),
    searchPanel = $('#searchPanel');

function anyOpen(){
  return navDrawer.classList.contains('on') ||
         cartDrawer.classList.contains('on') ||
         searchPanel.classList.contains('on');
}
function closeAll(){
  [navDrawer, cartDrawer, searchPanel].forEach(function(p){
    p.classList.remove('on');
    p.setAttribute('aria-hidden','true');
  });
  $('#burger').setAttribute('aria-expanded','false');
  scrim.classList.remove('on');
  document.body.classList.remove('no-scroll');
}
function openPanel(panel){
  closeAll();
  panel.classList.add('on');
  panel.setAttribute('aria-hidden','false');
  scrim.classList.add('on');
  document.body.classList.add('no-scroll');
  var focusable = panel.querySelector('input') || panel.querySelector('button, a');
  if (focusable) setTimeout(function(){ focusable.focus(); }, 240);
}
$('#burger').addEventListener('click', function(){
  var open = navDrawer.classList.contains('on');
  if (open) { closeAll(); }
  else { openPanel(navDrawer); this.setAttribute('aria-expanded','true'); }
});
$('#cartOpen').addEventListener('click', function(){ openPanel(cartDrawer); });
$('#searchOpen').addEventListener('click', function(){
  openPanel(searchPanel);
  renderSearch('');
});
scrim.addEventListener('click', closeAll);
document.addEventListener('keydown', function(e){
  if (e.key === 'Escape') closeAll();
});
$$('[data-close]').forEach(function(el){
  el.addEventListener('click', closeAll);
});

/* ---------- cart (persisted across pages) ---------- */
var cart = {}; /* key: id|size -> qty */
var SHIP_FREE = 3500;
try { cart = JSON.parse(localStorage.getItem('rove_cart_v1')) || {}; } catch(e){ cart = {}; }

function cartCount(){
  var n = 0;
  Object.keys(cart).forEach(function(k){ n += cart[k]; });
  return n;
}
function subtotal(){
  var s = 0;
  Object.keys(cart).forEach(function(k){
    var id = k.split('|')[0];
    s += CATALOG[id].price * cart[k];
  });
  return s;
}
function saveCart(){
  try { localStorage.setItem('rove_cart_v1', JSON.stringify(cart)); } catch(e){}
}
function updateBadge(){
  var badge = $('#cartCount'), n = cartCount();
  badge.textContent = n;
  badge.classList.toggle('on', n > 0);
  badge.classList.remove('pop');
  void badge.offsetWidth;
  if (n > 0) badge.classList.add('pop');
  $('#bagCount').textContent = '(' + n + ')';
}
function renderCart(){
  var wrap = $('#cartItems'), html = '', keys = Object.keys(cart);
  var st = subtotal();
  $('#subTotal').textContent = fmt(st);
  $('#shipBar').style.width = Math.min(100, (st / SHIP_FREE) * 100) + '%';
  $('#shipLeft').textContent = st >= SHIP_FREE ? 'Free delivery unlocked ✳' :
    (st > 0 ? fmt(SHIP_FREE - st) + ' to go' : '');
  if (!keys.length){
    html = '<div class="cart-empty">' +
      '<svg><use href="#i-empty"/></svg>' +
      '<div class="big">Your bag is empty</div>' +
      '<small>New prints drop every Friday ✳</small></div>';
  }
  keys.forEach(function(k){
    var id = k.split('|')[0], size = k.split('|')[1],
        p = CATALOG[id], qty = cart[k];
    html += '<div class="cart-row">' +
      '<div class="cart-thumb"><img src="' + p.img + '" alt="" loading="lazy"></div>' +
      '<div><div class="n">' + p.name + '</div><div class="v">Size ' + size + ' · ' + p.cat + '</div></div>' +
      '<div class="col">' +
        '<div class="p">' + fmt(p.price * qty) + '</div>' +
        '<div class="qty">' +
          '<button data-act="dec" data-key="' + k + '" aria-label="Decrease quantity">−</button>' +
          '<b>' + qty + '</b>' +
          '<button data-act="inc" data-key="' + k + '" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '<button class="rm" data-act="rm" data-key="' + k + '">Remove</button>' +
      '</div>' +
    '</div>';
  });
  wrap.innerHTML = html;
  saveCart();
  updateBadge();
}
$('#cartItems').addEventListener('click', function(e){
  var btn = e.target.closest('[data-act]');
  if (!btn) return;
  var k = btn.getAttribute('data-key'), act = btn.getAttribute('data-act');
  if (act === 'inc') cart[k] = Math.min(9, cart[k] + 1);
  if (act === 'dec') cart[k] -= 1;
  if (act === 'rm' || cart[k] < 1) delete cart[k];
  renderCart();
});
$('#checkoutBtn').addEventListener('click', function(){
  if (!cartCount()) { toast('Your bag is empty ✳ add some heat first'); return; }
  toast('Demo checkout — COD & bank transfer go live with real orders');
});

/* ---------- add to cart — drop cards ---------- */
$$('.drop-add').forEach(function(btn){
  btn.addEventListener('click', function(){
    var card = btn.closest('.drop-card'),
        select = card.querySelector('select'),
        id = btn.getAttribute('data-id'),
        size = select ? select.value : ((CATALOG[id].sizes || [])[0] || 'One Size');
    if (select && !size){
      select.classList.add('err');
      setTimeout(function(){ select.classList.remove('err'); }, 900);
      select.focus();
      toast('Pick a size first ✳');
      return;
    }
    var key = id + '|' + size;
    cart[key] = (cart[key] || 0) + 1;
    renderCart();
    toast(CATALOG[id].name + ' · size ' + size + ' added to bag');
    btn.classList.add('done');
    btn.textContent = 'Added ✓';
    setTimeout(function(){
      btn.classList.remove('done');
      btn.textContent = 'Add to Cart';
    }, 1300);
  });
});

/* ---------- product detail — full-screen quick view modal ---------- */
var qa = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

var pmodal = document.createElement('div');
pmodal.className = 'pmodal'; pmodal.id = 'pmodal';
pmodal.setAttribute('role','dialog'); pmodal.setAttribute('aria-modal','true');
pmodal.setAttribute('aria-hidden','true');
pmodal.innerHTML =
  '<div class="pmodal-back"></div>' +
  '<div class="pmodal-panel">' +
    '<button class="pmodal-x" aria-label="Close product view">✕</button>' +
    '<div class="pmodal-media">' +
      '<div class="pm-stage"></div>' +
      '<div class="pm-thumbs"></div>' +
    '</div>' +
    '<div class="pmodal-info">' +
      '<span class="pm-kicker"></span>' +
      '<h3></h3>' +
      '<div class="pm-price"></div>' +
      '<p class="pm-desc"></p>' +
      '<span class="pm-lab">Select size</span>' +
      '<div class="pm-sizes"></div>' +
      '<button class="pm-add">Add to Cart</button>' +
      '<div class="pm-note"><span>COD available</span><span>Ships in 48h</span><span>Easy 7-day exchange</span></div>' +
    '</div>' +
  '</div>';
document.body.appendChild(pmodal);

var pmState = { id:null, view:0, size:'' };
var pmStage  = pmodal.querySelector('.pm-stage'),
    pmThumbs = pmodal.querySelector('.pm-thumbs');

function pmBuildGallery(p){
  var keys = ['front','side','back'].filter(function(k){ return p.views && p.views[k]; });
  var labels = p.labels || VIEW_LABEL;
  var imgs = '', thumbs = '';
  keys.forEach(function(k, i){
    var src = p.views[k];
    imgs += '<img src="' + src + '" alt="' + p.name + ' — ' + labels[i] + ' view"' + (i ? ' loading="lazy"' : '') + ' decoding="async">';
    thumbs += '<button data-view="' + i + '" aria-label="Show ' + labels[i] + ' view">' +
              '<img src="' + src + '" alt=""' + (i ? ' loading="lazy"' : '') + '><i>' + labels[i] + '</i></button>';
  });
  pmStage.innerHTML = imgs +
    '<button class="pm-arrow prev" aria-label="Previous view">←</button>' +
    '<button class="pm-arrow next" aria-label="Next view">→</button>' +
    '<span class="pm-tag"></span>';
  pmThumbs.innerHTML = thumbs;
}

function pmSetView(i){
  var imgs = qa('img', pmStage), n = imgs.length;
  pmState.view = ((i % n) + n) % n;
  imgs.forEach(function(img, j){ img.classList.toggle('on', j === pmState.view); });
  qa('button', pmThumbs).forEach(function(b, j){ b.classList.toggle('on', j === pmState.view); });
  var labels = (CATALOG[pmState.id] && CATALOG[pmState.id].labels) || VIEW_LABEL;
  pmStage.querySelector('.pm-tag').textContent = '0' + (pmState.view + 1) + ' — ' + labels[pmState.view];
}

function openProduct(id){
  var p = CATALOG[id];
  pmState.id = id; pmState.size = ''; pmState.view = 0;
  pmodal.querySelector('.pm-kicker').textContent = p.cat + ' — Vol. 01';
  pmodal.querySelector('h3').textContent = p.name;
  pmodal.querySelector('.pm-price').innerHTML = '<b>' + fmt(p.price) + '</b>' +
    (p.was ? '<s>' + fmt(p.was) + '</s><em>Save ' + fmt(p.was - p.price) + '</em>' : '');
  pmodal.querySelector('.pm-desc').textContent = p.desc;
  pmodal.querySelector('.pm-sizes').innerHTML = (p.sizes || ['S','M','L','XL']).map(function(s){
    return '<button class="pm-size" data-size="' + s + '">' + s + '</button>';
  }).join('');
  var addBtn = pmodal.querySelector('.pm-add');
  addBtn.classList.remove('done'); addBtn.textContent = 'Add to Cart';
  pmBuildGallery(p);
  pmSetView(0);
  pmodal.classList.add('on');
  pmodal.setAttribute('aria-hidden','false');
  document.body.classList.add('no-scroll');
  setTimeout(function(){ pmodal.querySelector('.pmodal-x').focus(); }, 280);
}

function closeProduct(){
  pmodal.classList.remove('on');
  pmodal.setAttribute('aria-hidden','true');
  document.body.classList.remove('no-scroll');
}

/* card click → product view (size/add controls inside .drop-quick stay put) */
document.addEventListener('click', function(e){
  var card = e.target.closest('.drop-card');
  if (!card) return;
  var id = card.getAttribute('data-card');
  if (!id || e.target.closest('.drop-quick')) return;
  openProduct(id);
});

pmodal.querySelector('.pmodal-x').addEventListener('click', closeProduct);
pmodal.querySelector('.pmodal-back').addEventListener('click', closeProduct);
pmodal.addEventListener('click', function(e){
  var arr = e.target.closest('.pm-arrow');
  if (arr){ pmSetView(pmState.view + (arr.classList.contains('next') ? 1 : -1)); return; }
  var th = e.target.closest('.pm-thumbs button');
  if (th){ pmSetView(+th.getAttribute('data-view')); return; }
  var sz = e.target.closest('.pm-size');
  if (sz){
    pmState.size = sz.getAttribute('data-size');
    qa('.pm-size', pmodal).forEach(function(b){ b.classList.toggle('on', b === sz); });
  }
});
pmodal.querySelector('.pm-add').addEventListener('click', function(){
  if (!pmState.size){
    qa('.pm-size', pmodal).forEach(function(b){ b.classList.add('err'); });
    setTimeout(function(){ qa('.pm-size', pmodal).forEach(function(b){ b.classList.remove('err'); }); }, 900);
    toast('Pick a size first ✳');
    return;
  }
  var key = pmState.id + '|' + pmState.size;
  cart[key] = (cart[key] || 0) + 1;
  renderCart();
  toast(CATALOG[pmState.id].name + ' · size ' + pmState.size + ' added to bag');
  var b = this;
  b.classList.add('done'); b.textContent = 'Added ✓';
  setTimeout(function(){ b.classList.remove('done'); b.textContent = 'Add to Cart'; }, 1300);
});
document.addEventListener('keydown', function(e){
  if (!pmodal.classList.contains('on')) return;
  if (e.key === 'Escape') closeProduct();
  if (e.key === 'ArrowRight') pmSetView(pmState.view + 1);
  if (e.key === 'ArrowLeft')  pmSetView(pmState.view - 1);
});

/* ---------- search (jumps to the card, or to the Shop page) ---------- */
var searchInput = $('#searchInput'), searchRes = $('#searchRes');
function rowHTML(id){
  var p = CATALOG[id];
  return '<button data-goto="' + id + '"><span>' + p.name + '</span><span class="rp">' + fmt(p.price) + '</span></button>';
}
function renderSearch(q){
  var ids = Object.keys(CATALOG);
  if (!q){
    searchRes.innerHTML =
      rowHTML('p1') + rowHTML('p2') + rowHTML('p4') + rowHTML('p6');
    return;
  }
  var hits = ids.filter(function(id){ return CATALOG[id].name.toLowerCase().indexOf(q) !== -1; });
  searchRes.innerHTML = hits.length
    ? hits.map(rowHTML).join('')
    : '<div class="search-none">Nothing yet — new pieces land every Friday ✳</div>';
}
searchInput.addEventListener('input', function(){
  renderSearch(searchInput.value.trim().toLowerCase());
});
searchRes.addEventListener('click', function(e){
  var btn = e.target.closest('[data-goto]');
  if (!btn) return;
  var id = btn.getAttribute('data-goto'),
      card = document.querySelector('[data-card="' + id + '"]');
  closeAll();
  if (card){
    setTimeout(function(){
      card.scrollIntoView({behavior:'smooth', block:'center'});
      card.classList.add('flash');
      setTimeout(function(){ card.classList.remove('flash'); }, 1800);
    }, 120);
  } else {
    location.href = 'shop.html#card-' + id;
  }
});

/* deep link — shop.html#card-pN */
if (location.hash.indexOf('#card-') === 0){
  var target = document.querySelector('[data-card="' + location.hash.slice(6) + '"]');
  if (target) setTimeout(function(){
    target.scrollIntoView({behavior:'smooth', block:'center'});
    target.classList.add('flash');
    setTimeout(function(){ target.classList.remove('flash'); }, 1800);
  }, 400);
}

/* ---------- newsletter ---------- */
var nlForm = $('#nlForm');
if (nlForm) nlForm.addEventListener('submit', function(e){
  e.preventDefault();
  var note = $('#nlNote'), btn = $('#nlBtn'), input = $('#nlEmail');
  input.disabled = true;
  btn.disabled = true;
  btn.textContent = 'On the list ✓';
  note.textContent = 'Signed up — the Vol. 01 restock alert lands in your inbox.';
  note.classList.add('ok');
  toast('You are on the list ✳');
});

/* ---------- contact form (contact page only) ---------- */
var cform = $('#contactForm');
if (cform) cform.addEventListener('submit', function(e){
  e.preventDefault();
  toast('Message sent ✳ we reply within 24 hours');
  cform.reset();
});

/* ---------- welcome popup — HOME ONLY · shows EVERY load (no storage) ---------- */
var popup = $('#popup');
if (popup){
  var page = location.pathname.split('/').pop();
  var onHome = (page === '' || /^index\.html?$/i.test(page));
  var openPopup = function(){
    popup.classList.add('on');
    popup.setAttribute('aria-hidden','false');
    document.body.classList.add('popup-lock');
  };
  var closePopup = function(){
    popup.classList.remove('on');
    popup.setAttribute('aria-hidden','true');
    document.body.classList.remove('popup-lock');
  };
  if (onHome) setTimeout(openPopup, 2000);
  $('#popupX').addEventListener('click', closePopup);
  popup.addEventListener('click', function(e){ if (e.target === popup) closePopup(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && popup.classList.contains('on')) closePopup();
  });
  var pform = $('#popupForm');
  if (pform) pform.addEventListener('submit', function(e){
    e.preventDefault();
    var em = $('#popupEmail');
    if (!em.value || !em.checkValidity()){ em.focus(); toast('Enter a valid email ✳'); return; }
    $('#popupCard').classList.add('ok');
    toast('ROVE15 unlocked — 15% off your first order ✳');
  });
}

/* ---------- preloader (home only) ---------- */
var pre = $('#preloader');
if (pre){
  var reduceMo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMo){
    pre.classList.add('gone');
  } else {
    document.body.classList.add('no-scroll');
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){ pre.classList.add('in'); });
    });
    setTimeout(function(){ pre.classList.add('done'); }, 1500);
    setTimeout(function(){
      pre.classList.add('gone');
      document.body.classList.remove('no-scroll');
    }, 2450);
  }
}

/* ---------- public hook — hero mini-card quick add ---------- */
window.ROVE = {
  add: function(id, size){
    var key = id + '|' + (size || 'M');
    cart[key] = (cart[key] || 0) + 1;
    renderCart();
    toast(CATALOG[id].name + ' · size ' + (size || 'M') + ' added to bag');
  }
};

/* ---------- card hover poses — strict event-driven src binding ----------
   EVERY card's hover layer is strictly bound to the front/bottle image on
   initial render (in the HTML AND here at init). The src changes ONLY via
   mouseenter and reverts on mouseleave:
     · clothing (jacket/tee/hoodie) — even index → BACK, odd → SIDE
     · bottoms (pants) — always → SIDE pose
     · fragrances — bottle → model shot
   So the resting state of every card is always front/bottle. */
(function(){
  var n = 0;
  $$('.drop-card[data-card]').forEach(function(card){
    var p = CATALOG[card.getAttribute('data-card')];
    if (!p || !p.views || !p.views.front) return;
    var isFrag = card.classList.contains('fcard') || /fragrance/i.test(p.cat);
    var isBottoms = /bottoms/i.test(p.cat);
    var even = n % 2 === 0;
    if (!isFrag && !isBottoms) n++;   /* alternation counts jackets/tees/hoodies only */
    var hoverImg = card.querySelector('.drop-img .v-side');
    if (!hoverImg) return;
    var front = p.views.front;
    var alt = isFrag    ? p.views.side :                /* bottle → model */
              isBottoms ? p.views.side :                /* pants → side pose */
              (even && p.views.back) ? p.views.back :   /* even → back */
              p.views.side;                             /* odd → side */
    hoverImg.src = front;             /* strictly bound to front/bottle */
    var pre = new Image(); pre.src = alt;   /* cache warm — no flash on hover */
    var flipped = false;
    var touchMode = 'ontouchstart' in window ||
                    (window.matchMedia && window.matchMedia('(hover: none)').matches);
    if (touchMode){
      /* TOUCH — no hover available: tapping the card image swaps to the
         alternate pose; tapping again reverts. Taps on Quick View / size /
         add-to-cart are ignored so those controls keep working. */
      card.addEventListener('click', function(e){
        if (e.target.closest('.drop-view, .drop-quick, button, select, a')) return;
        if (e.target.closest('.drop-body')) return;   /* body tap = product view (bubbles on) */
        e.stopPropagation();            /* bare image tap toggles the pose, not the modal */
        flipped = !flipped;
        hoverImg.src = flipped ? alt : front;
      });
    } else {
      card.addEventListener('mouseenter', function(){ flipped = true;  hoverImg.src = alt; });
      card.addEventListener('mouseleave', function(){ flipped = false; hoverImg.src = front; });
    }
  });
})();

renderCart();

/* ---------- custom cursor — forest dot that blooms over links ---------- */
(function(){
  if (!window.matchMedia || !window.matchMedia('(pointer:fine)').matches) return;
  var dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);

  var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
  var cx = tx, cy = ty, raf = null, started = false;

  function paint(){
    cx += (tx - cx) * 0.2;
    cy += (ty - cy) * 0.2;
    dot.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0) translate(-50%,-50%)';
    raf = (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) ? requestAnimationFrame(paint) : null;
  }
  window.addEventListener('mousemove', function(e){
    tx = e.clientX; ty = e.clientY;
    if (!started) {
      started = true; cx = tx; cy = ty;
      document.documentElement.classList.add('cursor-on');
    }
    if (!raf) raf = requestAnimationFrame(paint);
  }, {passive:true});

  var HOT = 'a,button,.drop-card,.icon-btn,.social,.foot-col a,.main-nav a,.drop-view,select,input[type="submit"]';
  document.addEventListener('pointerover', function(e){
    var t = e.target;
    if (t && t.closest && t.closest(HOT)) dot.classList.add('hot');
  });
  document.addEventListener('pointerout', function(e){
    var t = e.target;
    if (t && t.closest && t.closest(HOT)) {
      var to = e.relatedTarget;
      if (!to || !to.closest || !to.closest(HOT)) dot.classList.remove('hot');
    }
  });
  document.addEventListener('mousedown', function(){ dot.classList.add('press'); });
  document.addEventListener('mouseup', function(){ dot.classList.remove('press'); });
  window.addEventListener('blur', function(){ dot.style.opacity = '0'; });
  window.addEventListener('focus', function(){ dot.style.opacity = ''; });
})();

/* ---------- image loading — shimmer completion + smooth fade-in ----------
   content images get a fade when they arrive; hero/modal/cart images are
   skipped (their opacity is animated by GSAP / rebuilt dynamically) */
(function(){
  function skip(img){
    return !!(img.closest && (img.closest('.equip-stage') || img.closest('.gthumb') ||
      img.closest('.pm-stage') || img.closest('.pm-thumbs') || img.closest('.cart-thumb')));
  }
  qa('img', document).forEach(function(img){
    if (skip(img)) return;
    if (img.complete && img.naturalWidth > 0) return;   /* cached — show instantly */
    img.classList.add('img-fade');
    var on = function(){ img.classList.add('img-on'); };
    img.addEventListener('load', on, { once: true });
    img.addEventListener('error', on, { once: true });
  });
  $$('.drop-img').forEach(function(box){
    var img = box.querySelector('img:not(.v-side)');
    if (!img) return;
    var ld = function(){ box.classList.add('ld'); };   /* ends the shimmer */
    if (img.complete && img.naturalWidth > 0) ld();
    else {
      img.addEventListener('load', ld, { once: true });
      img.addEventListener('error', ld, { once: true });
    }
  });
})();
})();
