import { config } from './config.js';
import { about, gallery, team, services, categories, products, heroHighlights } from './data.js';
import { icon } from './icons.js';

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const catById = Object.fromEntries(categories.map((c) => [c.id, c]));

/** Devuelve el link de WhatsApp o null si el número todavía no está configurado. */
const waLink = (text = '') =>
  config.contact.whatsapp ? `https://wa.me/${config.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : null;

/** Imagen real o marco que indica qué foto falta. */
const media = (src, { label = 'Foto', ic = 'image', alt = '', cls = '' } = {}) =>
  src
    ? `<img class="media ${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : `<div class="media media--ph ${cls}" role="img" aria-label="${esc(label)} (imagen pendiente)">
         <span class="media__ic">${icon(ic)}</span><span class="media__lb">${esc(label)}</span>
       </div>`;

/** Botón/enlace de consulta: si no hay WhatsApp configurado, lleva al formulario de contacto. */
const consultLink = (text, label, cls = 'btn btn--primary') => {
  const href = waLink(text);
  return href
    ? `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${icon('chat')}<span>${label}</span></a>`
    : `<a class="${cls}" href="#contacto" data-close-dialog title="WhatsApp pendiente de configuración">${icon('chat')}<span>${label}</span></a>`;
};

const productMsg = (p) => `Hola DEPORTKIN, quiero consultar por: ${p.name}`;

const ticks = (items) =>
  items.length ? `<ul class="ticks">${items.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>` : '';

function hydrateIcons(root = document) {
  $$('[data-icon]', root).forEach((el) => {
    el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon));
    el.removeAttribute('data-icon');
  });
  $$('[data-icon-after]', root).forEach((el) => {
    el.insertAdjacentHTML('beforeend', icon(el.dataset.iconAfter));
    el.removeAttribute('data-icon-after');
  });
}

/* =========================================================
   Hero
   ========================================================= */
function renderHero() {
  $("#hero-pills").innerHTML = heroHighlights
    .map(
      (h, i) => `<li style="--d:${600 + i * 90}ms"><a class="pill" href="${esc(h.href)}">
        <span class="pill__ic">${h.icon === "isotipo" ? `<img src="${esc(config.brand.isotipo)}" alt="" width="24" height="48">` : icon(h.icon)}</span>
        <span>${esc(h.label)}</span></a></li>`
    )
    .join("");
}

/* =========================================================
   Consultorio
   ========================================================= */
function renderClinic() {
  $$('[data-bind]').forEach((el) => {
    const [obj, key] = el.dataset.bind.split('.');
    if (obj === 'about') el.textContent = about[key];
  });

  $('#gallery').innerHTML = gallery
    .map((g, i) => `<figure class="gallery__it gallery__it--${i + 1} reveal">${media(g.image, { label: g.label, alt: g.label })}</figure>`)
    .join('');

  $('#pillars').innerHTML = about.pillars
    .map(
      (p, i) => `<article class="pillar reveal" style="--d:${i * 80}ms">
        <span class="pillar__n">0${i + 1}</span>
        <h3 class="pillar__t">${esc(p.title)}</h3>
        <p class="muted">${esc(p.text)}</p>
      </article>`
    )
    .join('');

  $('#team').innerHTML = team
    .map(
      (t, i) => `<article class="pro reveal" style="--d:${i * 80}ms">
        ${media(t.photo, { label: 'Foto del profesional', ic: 'user', alt: t.name, cls: 'pro__img' })}
        <div class="pro__body">
          <h4 class="pro__name">${esc(t.name)}</h4>
          <p class="pro__role">${esc(t.role)}</p>
          <p class="pro__lic small muted">${esc(t.license)}</p>
        </div>
      </article>`
    )
    .join('');
}

/* =========================================================
   Servicios (lista + panel de detalle)
   ========================================================= */
function renderServices() {
  const list = $('.svc__list');
  const panel = $('#service-panel');

  list.innerHTML = services
    .map(
      (s, i) => `<li role="presentation">
        <button class="svc__tab" role="tab" id="tab-${s.id}" aria-controls="service-panel" aria-selected="${i === 0}" data-i="${i}">
          <span class="svc__n">${String(i + 1).padStart(2, '0')}</span>
          <span class="svc__name">${esc(s.name)}</span>
          <span class="svc__sum">${esc(s.summary)}</span>
          ${icon('arrowRight', 'svc__arr')}
        </button>
      </li>`
    )
    .join('');

  const show = (i) => {
    const s = services[i];
    $$('.svc__tab', list).forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.i === i)));
    panel.setAttribute('aria-labelledby', `tab-${s.id}`);
    panel.classList.remove('is-in');
    void panel.offsetWidth; // reinicia la transición
    panel.innerHTML = `
      <div class="svc__media">${media(s.image, { label: `Imagen · ${s.name}`, ic: 'activity', alt: s.name })}</div>
      <div class="svc__body">
        <span class="svc__big">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="h3">${esc(s.name)}</h3>
        <p class="muted">${esc(s.description)}</p>
        <dl class="svc__dl">${s.details.map((d) => `<div><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join('')}</dl>
        <a class="btn btn--primary btn--sm" href="#turnos" data-service="${esc(s.name)}">${icon('calendar')}<span>Pedir turno para este servicio</span></a>
      </div>`;
    panel.classList.add('is-in');
  };

  list.addEventListener('click', (e) => {
    const b = e.target.closest('.svc__tab');
    if (!b) return;
    show(+b.dataset.i);
    if (matchMedia('(max-width: 900px)').matches) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  list.addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const tabs = $$('.svc__tab', list);
    const cur = tabs.indexOf(document.activeElement);
    const next = (cur + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    show(next);
  });
  show(0);
}

/* =========================================================
   Tienda
   ========================================================= */
const productCard = (p, i) => {
  const c = catById[p.category] || {};
  return `<article class="card reveal" style="--d:${(i % 4) * 60}ms">
    <button class="card__hit" data-product="${p.id}" aria-label="Ver ficha de ${esc(p.name)}"></button>
    <div class="card__stage">
      ${media(p.images[0], { label: 'Foto del producto', ic: c.icon, alt: p.name })}
      ${p.featured ? '<span class="badge">Destacado</span>' : ''}
      <span class="card__view">${icon('arrowUpRight')}</span>
    </div>
    <div class="card__body">
      <span class="card__cat">${esc(c.name || '')}</span>
      <h4 class="card__name">${esc(p.name)}</h4>
      <p class="card__sum small muted">${esc(p.summary)}</p>
      <div class="card__foot">
        ${consultLink(productMsg(p), 'Consultar', 'card__wa')}
        <span class="card__more">Ver producto ${icon('arrowRight')}</span>
      </div>
    </div>
  </article>`;
};

function renderShop() {
  // Mosaico de categorías
  $('#cat-tiles').innerHTML = categories
    .map((c) => {
      const n = products.filter((p) => p.category === c.id).length;
      return `<button class="cat" data-cat="${c.id}">
        <span class="cat__ic">${icon(c.icon)}</span>
        <span class="cat__name">${esc(c.name)}</span>
        <span class="cat__n">${n} ${n === 1 ? 'producto' : 'productos'}</span>
      </button>`;
    })
    .join('');

  // Chips de filtro
  $('#chips').innerHTML =
    `<button class="chip" aria-pressed="true" data-cat="all">Todos</button>` +
    categories.map((c) => `<button class="chip" aria-pressed="false" data-cat="${c.id}">${esc(c.name)}</button>`).join('');

  const PAGE = 12; // productos que se muestran por tanda
  const state = { cat: 'all', q: '', sort: 'relevance', shown: PAGE };
  const more = $('#more');
  const grid = $('#grid');

  const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  // keep: conserva la cantidad de productos ya desplegados (botón "Ver más")
  const apply = (keep = false) => {
    if (!keep) state.shown = PAGE;
    const q = norm(state.q.trim());
    let list = products.filter(
      (p) =>
        (state.cat === 'all' || p.category === state.cat) &&
        (!q || norm(`${p.name} ${p.summary} ${catById[p.category]?.name || ''}`).includes(q))
    );
    if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (state.sort === 'relevance') list = [...list].sort((a, b) => b.featured - a.featured);

    $('#count').textContent = `${list.length} ${list.length === 1 ? 'producto' : 'productos'}`;
    grid.innerHTML = list.length
      ? list.slice(0, state.shown).map(productCard).join('')
      : `<div class="empty">${icon('search')}<p>No encontramos productos con ese criterio.</p><button class="btn btn--outline btn--sm" data-reset>Ver todo el catálogo</button></div>`;
    const left = list.length - state.shown;
    more.hidden = left <= 0;
    more.textContent = `Ver más productos (${left})`;
    observeReveal(grid);
  };

  const setCat = (id) => {
    state.cat = id;
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === id)));
    apply();
  };

  $('#chips').addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (c) setCat(c.dataset.cat);
  });
  $('#cat-tiles').addEventListener('click', (e) => {
    const c = e.target.closest('.cat');
    if (!c) return;
    setCat(c.dataset.cat);
    $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });
  let t;
  $('#q').addEventListener('input', (e) => {
    clearTimeout(t);
    t = setTimeout(() => ((state.q = e.target.value), apply()), 120);
  });
  $('#sort').addEventListener('change', (e) => ((state.sort = e.target.value), apply()));
  more.addEventListener('click', () => {
    const from = state.shown;
    state.shown += PAGE;
    apply(true);
    $$('.card', grid).forEach((c, i) => i < from && c.classList.add('is-in')); // sin re-animar los ya vistos
    $$('.card__hit', grid)[from]?.focus({ preventScroll: true });
  });
  grid.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset]')) {
      $('#q').value = '';
      state.q = '';
      setCat('all');
    }
  });

  apply();
}

/* ---------- Destacados: escenario con selector ---------- */
function renderFeatured() {
  const feat = products.filter((p) => p.featured);
  const root = $('#featured');
  if (!feat.length) return root.remove();

  root.insertAdjacentHTML(
    'beforeend',
    `<div class="spot__head">
       <p class="eyebrow"><span class="eyebrow__bar"></span>Productos destacados</p>
       <div class="spot__nav">
         <button class="round" data-step="-1" aria-label="Destacado anterior">${icon('arrowRight')}</button>
         <span class="spot__pos" aria-live="polite"></span>
         <button class="round" data-step="1" aria-label="Destacado siguiente">${icon('arrowRight')}</button>
       </div>
     </div>
     <div class="spot__stage"></div>
     <div class="spot__thumbs" role="tablist" aria-label="Elegir producto destacado">
       ${feat
         .map(
           (p, i) => `<button class="thumb" role="tab" data-i="${i}" aria-selected="${i === 0}">
              ${media(p.images[0], { label: '', ic: catById[p.category]?.icon, alt: '' })}
              <span><small>${esc(catById[p.category]?.name || '')}</small>${esc(p.name)}</span>
            </button>`
         )
         .join('')}
     </div>`
  );

  const stage = $('.spot__stage', root);
  let cur = 0;
  const show = (i) => {
    cur = (i + feat.length) % feat.length;
    const p = feat[cur];
    const c = catById[p.category] || {};
    $$('.thumb', root).forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.i === cur)));
    $('.spot__pos', root).textContent = `${String(cur + 1).padStart(2, '0')} / ${String(feat.length).padStart(2, '0')}`;
    stage.classList.remove('is-in');
    void stage.offsetWidth;
    stage.innerHTML = `
      <div class="spot__visual">
        <div class="spot__platform"></div>
        <div class="spot__orbit"></div>
        ${media(p.images[0], { label: 'Foto del producto destacado', ic: c.icon, alt: p.name, cls: 'spot__img' })}
        <span class="spot__index">${String(cur + 1).padStart(2, '0')}</span>
      </div>
      <div class="spot__info">
        <span class="badge badge--lg">Destacado · ${esc(c.name || '')}</span>
        <h4 class="spot__name">${esc(p.name)}</h4>
        <p class="muted">${esc(p.summary)}</p>
        ${ticks(p.specs)}
        <div class="spot__buy">
          <div class="spot__ctas">
            ${consultLink(productMsg(p), 'Consultar', 'btn btn--shop-solid')}
            <button class="btn btn--outline" data-product="${p.id}">Ver ficha</button>
          </div>
        </div>
      </div>`;
    stage.classList.add('is-in');
  };

  root.addEventListener('click', (e) => {
    const step = e.target.closest('[data-step]');
    const th = e.target.closest('.thumb');
    if (step) show(cur + +step.dataset.step);
    if (th) show(+th.dataset.i);
  });
  show(0);
}

/* ---------- Ficha de producto (dialog) ---------- */
function setupProductDialog() {
  const dlg = $('#product-dialog');
  const content = $('#pd-content');

  const open = (id) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const c = catById[p.category] || {};
    const imgs = p.images.length ? p.images : [''];
    content.innerHTML = `
      <button class="pd__close round" data-close aria-label="Cerrar ficha">${icon('x')}</button>
      <div class="pd__gallery">
        <div class="pd__main">${media(imgs[0], { label: 'Foto del producto', ic: c.icon, alt: p.name })}</div>
        ${imgs.length > 1 ? `<div class="pd__thumbs">${imgs.map((src, i) => `<button data-img="${esc(src)}" aria-label="Imagen ${i + 1}">${media(src, { alt: '' })}</button>`).join('')}</div>` : ''}
      </div>
      <div class="pd__info">
        <span class="card__cat">${esc(c.name || '')}${p.sku ? ` · SKU ${esc(p.sku)}` : ''}</span>
        <h3 class="pd__name" id="pd-title">${esc(p.name)}</h3>
        <p class="muted">${esc(p.description)}</p>
        ${ticks(p.specs)}
        <div class="pd__ctas">
          ${consultLink(productMsg(p), 'Consultar por WhatsApp', 'btn btn--shop-solid btn--block')}
        </div>
        <p class="small muted pd__note">${icon('info')} La compra se coordina por consulta directa con el local.</p>
      </div>`;
    dlg.showModal();
    $('[data-close]', dlg).focus();
  };

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-product]');
    if (t) {
      e.preventDefault();
      open(t.dataset.product);
    }
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]') || e.target.closest('[data-close-dialog]')) dlg.close();
    const th = e.target.closest('[data-img]');
    if (th) $('.pd__main', dlg).innerHTML = media(th.dataset.img, { alt: '' });
  });
}

/* =========================================================
   Contacto + turnos
   ========================================================= */
function renderContact() {
  const c = config.contact;
  const wa = waLink('Hola DEPORTKIN, quiero hacer una consulta.');

  [$('#wa-main'), $('#wa-float')].forEach((a) => {
    if (wa) Object.assign(a, { href: wa, target: '_blank', rel: 'noopener' });
    else a.classList.add('is-pending');
  });
  $('#wa-sub').textContent = wa ? 'Respondemos tus consultas de turnos y productos' : 'Número de WhatsApp pendiente de configuración';

  $('#address').innerHTML = c.address
    ? `${esc(c.address)}${c.city ? `, ${esc(c.city)}` : ''}${c.mapsLink ? ` · <a href="${esc(c.mapsLink)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}`
    : '<span class="tbd">Dirección a confirmar</span>';

  $('#map').innerHTML = c.mapsEmbedUrl
    ? `<iframe title="Mapa de ubicación de DEPORTKIN" src="${esc(c.mapsEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
    : `<div class="map__ph">${icon('mapPin')}<span>Mapa disponible al cargar la dirección</span></div>`;

  $('#hours').innerHTML = c.hours.length
    ? c.hours.map((h) => `<li><span>${esc(h.days)}</span><strong>${esc(h.time)}</strong></li>`).join('')
    : '<li><span class="tbd">Horarios a confirmar</span></li>';

  const socials = Object.entries(config.socials).filter(([, url]) => url);
  $('#socials').innerHTML = socials.length
    ? socials.map(([k, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${icon(k)}<span>${k[0].toUpperCase() + k.slice(1)}</span></a></li>`).join('')
    : '<li><span class="tbd">Redes a confirmar</span></li>';

  const extra = [
    c.phone && `<li><a href="tel:${esc(c.phone)}">${icon('phone')}<span>${esc(c.phone)}</span></a></li>`,
    c.email && `<li><a href="mailto:${esc(c.email)}">${icon('mail')}<span>${esc(c.email)}</span></a></li>`,
  ].filter(Boolean);
  if (extra.length) $('#socials').insertAdjacentHTML('beforeend', extra.join(''));
}

function setupBooking() {
  const form = $('#turnos');
  const status = $('#booking-status');
  const note = $('#booking-note');
  const { booking } = config;

  $('#booking-service').innerHTML =
    '<option value="">Todavía no sé / quiero asesoramiento</option>' +
    services.map((s) => `<option>${esc(s.name)}</option>`).join('');

  const mode = booking.provider === 'external' && booking.url ? 'external' : booking.provider === 'api' && booking.endpoint ? 'api' : config.contact.whatsapp ? 'whatsapp' : 'pending';

  note.textContent = {
    external: 'Vas a continuar en nuestro sistema de reservas.',
    api: 'Completá tus datos y te confirmamos el turno.',
    whatsapp: 'Completá tus datos y se abrirá WhatsApp con tu solicitud lista para enviar.',
    pending: 'La reserva online se habilitará próximamente. Mientras tanto, completá tus datos para tener tu solicitud lista.',
  }[mode];

  // Preseleccionar el servicio al venir desde la ficha de un servicio
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-service]');
    if (a) $('#booking-service').value = a.dataset.service;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form));
    const missing = ['nombre', 'telefono'].filter((k) => !fd[k]?.trim());
    $$('.field', form).forEach((f) => f.classList.toggle('is-err', missing.includes($('input,select,textarea', f)?.name)));
    if (missing.length) {
      status.className = 'form-status is-err';
      status.textContent = 'Completá tu nombre y teléfono para continuar.';
      $(`[name="${missing[0]}"]`, form).focus();
      return;
    }

    if (mode === 'external') return window.open(booking.url, '_blank', 'noopener');

    if (mode === 'api') {
      try {
        const r = await fetch(booking.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fd) });
        if (!r.ok) throw new Error(r.status);
        status.className = 'form-status is-ok';
        status.textContent = 'Recibimos tu solicitud. Te vamos a contactar para confirmar el turno.';
        form.reset();
      } catch {
        status.className = 'form-status is-err';
        status.textContent = 'No pudimos enviar la solicitud. Probá de nuevo o escribinos por WhatsApp.';
      }
      return;
    }

    const msg = [
      'Hola DEPORTKIN, quiero solicitar un turno.',
      `Nombre: ${fd.nombre}`,
      `Teléfono: ${fd.telefono}`,
      fd.servicio && `Servicio: ${fd.servicio}`,
      fd.dia && `Día preferido: ${fd.dia.split('-').reverse().join('/')}`,
      fd.franja && `Franja: ${fd.franja}`,
      fd.mensaje && `Mensaje: ${fd.mensaje}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (mode === 'whatsapp') {
      window.open(waLink(msg), '_blank', 'noopener');
      status.className = 'form-status is-ok';
      status.textContent = 'Abrimos WhatsApp con tu solicitud. Enviá el mensaje para confirmarla.';
      return;
    }

    status.className = 'form-status is-warn';
    status.textContent = 'La solicitud online todavía no está conectada: no se envió ningún dato. Volvé a intentarlo cuando el consultorio habilite los turnos.';
  });
}

/* =========================================================
   Navegación, header, animaciones
   ========================================================= */
function setupNav() {
  const header = $('#header');
  const burger = $('#burger');
  const nav = $('#nav');

  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => e.target.closest('a') && toggle(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false));

  // Sección activa + área (consultorio / tienda) para el acento del header
  const links = $$('a[href^="#"]', nav);
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
        document.body.dataset.zone = en.target.dataset.area || '';
      }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  $$('main section[id]').forEach((s) => io.observe(s));
}

let revealIO;
function observeReveal(root = document) {
  if (!revealIO) {
    revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            revealIO.unobserve(en.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
  }
  $$('.reveal:not(.is-in)', root).forEach((el) => revealIO.observe(el));
}

/* =========================================================
   Init
   ========================================================= */
renderHero();
renderClinic();
renderServices();
renderShop();
renderFeatured();
setupProductDialog();
renderContact();
setupBooking();
hydrateIcons();
setupNav();
observeReveal();
$('#year').textContent = new Date().getFullYear();
requestAnimationFrame(() => document.body.classList.add('is-ready'));
