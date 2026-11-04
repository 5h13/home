/* 5H13 landing page — builds the menu, product groups, pricing, partner
   stores, sponsors and contact sections from site-data.js.
   You normally don't need to edit this file. */

(function () {
  document.documentElement.classList.add('js');

  var data = window.SITE_DATA || {};
  var products = data.products || [];
  var groups = data.groups && data.groups.length
    ? data.groups
    : [{ id: '', title: 'Our products & tools', description: '' }];

  var STATUS = {
    free:    { text: 'Free',         cls: 'badge-green' },
    promo:   { text: 'Free (Promo)', cls: 'badge-green' },
    premium: { text: 'Premium',      cls: 'badge-gold'  },
    'new':   { text: 'New',          cls: 'badge-blue'  },
    soon:    { text: 'Coming soon',  cls: 'badge-grey'  }
  };

  // Builds elements safely (text is never treated as HTML).
  function el(tag, props, children) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      var v = props[key];
      if (v === undefined || v === null || v === false) return;
      if (key === 'className') node.className = v;
      else if (key === 'text') node.textContent = v;
      else if (key === 'onClick') node.addEventListener('click', v);
      else node.setAttribute(key, v === true ? '' : v);
    });
    (children || []).forEach(function (child) { if (child) node.appendChild(child); });
    return node;
  }

  function byId(id) { return document.getElementById(id); }
  function isLive(p) { return p.status !== 'soon' && !!p.url; }
  function isApk(url) { return /\.apk(\?|#|$)/i.test(url || ''); }

  function link(url, props, children) {
    props = props || {};
    props.href = url;
    if (/^https?:\/\//.test(url) && url.indexOf(location.host) === -1) {
      props.target = '_blank';
      props.rel = 'noopener noreferrer';
    }
    return el('a', props, children);
  }

  function badge(status) {
    var s = STATUS[status];
    return s ? el('span', { className: 'badge ' + s.cls, text: s.text }) : null;
  }


  /* ---- Preview pop-up ---------------------------------------------------- */
  var dialog = byId('preview-dialog');
  var dialogMedia = byId('preview-media');
  var dialogTitle = byId('preview-title');
  var dialogActions = byId('preview-actions');
  var lastTrigger = null;

  function openPreview(p, trigger) {
    lastTrigger = trigger || null;
    dialogTitle.textContent = p.name;
    dialogMedia.textContent = '';
    dialogActions.textContent = '';

    if (p.video) {
      var v = el('video', {
        src: p.video, poster: p.poster || null,
        autoplay: true, loop: true, playsinline: true, controls: true,
        preload: 'auto', 'aria-label': p.name + ' preview'
      });
      v.muted = true;  // muted is required for autoplay on phones
      dialogMedia.appendChild(v);
    } else if (p.gif) {
      dialogMedia.appendChild(el('img', { src: p.gif, alt: p.name + ' preview' }));
    } else if (p.poster) {
      dialogMedia.appendChild(el('img', { src: p.poster, alt: p.name }));
    }

    if (isLive(p)) {
      dialogActions.appendChild(link(p.url, { className: 'btn btn-primary', text: p.buttonText || 'Open' }));
    }

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function closePreview() {
    var v = dialogMedia.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  byId('preview-close').addEventListener('click', closePreview);
  // Tap outside the frame closes it.
  dialog.addEventListener('click', function (e) { if (e.target === dialog) closePreview(); });
  dialog.addEventListener('close', function () {
    var v = dialogMedia.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (lastTrigger) lastTrigger.focus();
  });
  dialogActions.addEventListener('click', function (e) { if (e.target.tagName === 'A') closePreview(); });

  /* ---- Product card ------------------------------------------------------ */
  function productMedia(p) {
    var hasMotion = !!(p.video || p.gif);
    var children = [];

    if (p.poster) {
      children.push(el('img', { src: p.poster, alt: '', loading: 'lazy', decoding: 'async', width: '600', height: '600' }));
    } else {
      children.push(el('span', { className: 'media-placeholder', 'aria-hidden': 'true' }, [
        el('img', { src: 'assets/5h13-logo-192.png', alt: '' }),
        el('span', { text: p.status === 'soon' ? 'Coming soon' : '5H13' })
      ]));
    }

    if (!hasMotion) {
      return el('div', { className: 'product-media' }, children);
    }

    children.push(el('span', { className: 'play-icon', 'aria-hidden': 'true' }));
    var btn = el('button', {
      type: 'button',
      className: 'product-media is-playable',
      'aria-label': 'Play preview of ' + p.name
    }, children);
    btn.addEventListener('click', function () { openPreview(p, btn); });
    return btn;
  }

  function productCard(p) {
    var live = isLive(p);
    var cls = 'product-card';
    if (!live) cls += ' is-soon';
    if (p.size === 'wide') cls += ' is-wide';
    if (p.size === 'full') cls += ' is-full';

    return el('article', { className: cls }, [
      productMedia(p),
      el('div', { className: 'product-body' }, [
        p.category ? el('span', { className: 'product-category', text: p.category }) : null,
        el('div', { className: 'product-head' }, [
          el('h4', { text: p.name }),
          badge(live || p.status === 'soon' ? p.status : 'soon')
        ]),
        el('p', { className: 'product-desc', text: p.description || '' }),
        (p.cardPrice || live) ? el('div', { className: 'product-foot' }, [
          p.cardPrice ? el('span', { className: 'product-price', text: p.cardPrice }) : null,
          live ? link(p.url, { className: 'btn btn-secondary btn-small', text: p.buttonText || 'Open' }) : null
        ]) : null
      ])
    ]);
  }

  /* ---- Product groups + menu --------------------------------------------- */
  var productsSection = byId('products');
  var nav = byId('main-nav');
  var firstNavLink = nav.querySelector('a');

  groups.forEach(function (g, i) {
    var items = products.filter(function (p) {
      return groups.length === 1 && !g.id ? true : (p.group || groups[0].id) === g.id;
    });
    if (!items.length) return;
    var anchor = 'group-' + (g.id || i);

    productsSection.appendChild(el('div', { className: 'product-group', id: anchor }, [
      el('div', { className: 'group-head' }, [
        el('h3', { text: g.title }),
        g.description ? el('p', { text: g.description }) : null
      ]),
      el('div', { className: 'product-grid' }, items.map(productCard))
    ]));

    nav.insertBefore(el('a', { href: '#' + anchor, text: g.navLabel || g.title }), firstNavLink);
  });

  /* ---- Hero buttons ------------------------------------------------------ */
  var hero = byId('hero-actions');
  products.filter(function (p) { return p.showInHero && isLive(p); }).forEach(function (p, i) {
    hero.appendChild(link(p.url, {
      className: 'btn ' + (i === 0 ? 'btn-primary' : 'btn-secondary'),
      text: p.buttonText || p.name
    }));
  });
  hero.appendChild(el('a', { href: '#products', className: 'btn btn-ghost', text: 'See all tools ↓' }));

  /* ---- Pricing list ------------------------------------------------------ */
  var pricing = byId('pricing-list');
  products.filter(function (p) { return p.showInPricing && isLive(p); }).forEach(function (p) {
    var btnText = p.pricingButtonText
      || (isApk(p.url) ? 'Download free' : (p.status === 'premium' ? 'Get access' : 'Use it free'));
    pricing.appendChild(el('div', { className: 'pricing-row' + (p.featured ? ' featured' : '') }, [
      el('div', { className: 'pricing-name' }, [
        el('strong', { text: p.name }),
        p.priceNote ? el('span', { className: 'pricing-note', text: p.priceNote }) : null
      ]),
      el('span', { className: 'pricing-price', text: p.price || 'Free' }),
      link(p.url, { className: 'btn btn-' + (p.featured ? 'primary' : 'secondary') + ' btn-small', text: btnText })
    ]));
  });
  if (!pricing.children.length) byId('pricing').hidden = true;

  /* ---- Sponsored --------------------------------------------------------- */
  var sponsored = (data.sponsored || []).filter(function (s) { return s && s.url; });
  if (data.showSponsored !== false && sponsored.length) {
    byId('sponsored').hidden = false;
    var sGrid = byId('sponsored-grid');
    sponsored.forEach(function (s) {
      var a = link(s.url, { className: 'mini-card sponsored-card' }, [
        s.image ? el('img', { className: 'mini-logo', src: s.image, alt: '', loading: 'lazy' }) : null,
        el('span', { className: 'mini-body' }, [
          el('strong', { text: s.name }),
          s.description ? el('span', { className: 'mini-desc', text: s.description }) : null,
          el('span', { className: 'mini-cta', text: (s.buttonText || 'Learn more') + ' →' })
        ])
      ]);
      a.setAttribute('rel', 'sponsored noopener noreferrer');
      sGrid.appendChild(a);
    });
  }

  /* ---- Partner stores ---------------------------------------------------- */
  var partnerGrid = byId('partner-grid');
  (data.partners || []).forEach(function (pt) {
    partnerGrid.appendChild(link(pt.url, { className: 'mini-card' }, [
      pt.logo ? el('img', { className: 'mini-logo', src: pt.logo, alt: '', loading: 'lazy' }) : null,
      el('span', { className: 'mini-body' }, [
        el('strong', { text: pt.name }),
        pt.description ? el('span', { className: 'mini-desc', text: pt.description }) : null,
        el('span', { className: 'mini-cta', text: (pt.buttonText || 'Visit') + ' →' })
      ])
    ]));
  });

  var store = data.store;
  var storeBlock = byId('store');
  if (store && store.show) {
    storeBlock.hidden = false;
    storeBlock.appendChild(el('div', { className: 'store-head' }, [
      store.logo ? el('img', { className: 'mini-logo', src: store.logo, alt: '', loading: 'lazy' }) : null,
      el('div', {}, [
        el('h3', { text: store.title }),
        store.description ? el('p', { text: store.description }) : null
      ]),
      link(store.storeUrl, { className: 'btn btn-secondary btn-small store-btn', text: store.buttonText || 'Visit store' })
    ]));
    storeBlock.appendChild(el('div', { className: 'store-items' }, (store.items || []).map(function (item) {
      return link(item.url, { className: 'store-item' }, [
        document.createTextNode(item.name),
        item.price ? el('span', { text: item.price }) : null
      ]);
    })));
    storeBlock.appendChild(el('p', { className: 'store-note', text: 'Prices may change. Check Lazada for current prices and stock.' }));
  }
  if (!partnerGrid.children.length && storeBlock.hidden) byId('partners').hidden = true;

  /* ---- Contact ----------------------------------------------------------- */
  var contact = byId('contact-list');
  (data.contact || []).forEach(function (c) {
    contact.appendChild(el('li', {}, [
      el('span', { className: 'contact-label', text: c.label }),
      c.url ? link(c.url, { className: 'contact-value', text: c.value })
            : el('span', { className: 'contact-value', text: c.value })
    ]));
  });

  /* ---- Year -------------------------------------------------------------- */
  byId('year').textContent = new Date().getFullYear();

  /* ---- Mobile menu ------------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
})();
