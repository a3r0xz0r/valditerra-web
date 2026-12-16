// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DATA = window.PROPIEDADES || [];
const CFG = window.VALDITERRA || {};

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => n.toLocaleString('es-AR');
const precio = (p) => (p.moneda === 'USD' ? 'USD ' : '$ ') + num(p.precio);
const waLink = (texto) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(texto)}`;
const waPropiedad = (p) => waLink(`Hola, quiero consultar por la propiedad ${p.codigo} (${p.titulo}, ${p.zona}).`);
const fichaUrl = (p) => `propiedad.html?c=${encodeURIComponent(p.codigo)}`;
const planoSvg = (p, cls = 'plan') => `<svg viewBox="0 0 400 260" aria-hidden="true" class="${cls}"><path d="${p.plano}"/></svg>`;
const fotoDe = (p, i = 0, cls = '') => (p.fotos && p.fotos[i]
  ? `<img class="foto ${cls}" src="${esc(p.fotos[i])}" alt="" loading="lazy" decoding="async">`
  : planoSvg(p, cls ? `plan ${cls}` : 'plan'));
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" class="wa-ico"><use href="#wa"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

// Datos clave de una propiedad, en el orden en que se muestran
function specs(p) {
  const out = [];
  if (p.total) out.push(['Superficie', `${num(p.total)} m²`]);
  if (p.ambientes) out.push(['Ambientes', p.ambientes]);
  if (p.dormitorios) out.push(['Dormitorios', p.dormitorios]);
  if (p.cocheras) out.push(['Cochera', p.cocheras]);
  if (p.frente) out.push(['Frente', p.frente]);
  return out;
}

// Favoritas: se guardan en este navegador
const FAV_KEY = 'valditerra-favoritas';
const favs = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } })());
const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch { /* sin almacenamiento */ } };
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.1 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"/></svg>';

// Resumen de una línea: "420 m² · 5 ambientes · 3 dorm. · 2 cocheras"
function resumen(p) {
  const out = [];
  if (p.total) out.push(p.ambientes || p.dormitorios ? `${num(p.total)} m²` : `${num(p.total)} m² de superficie`);
  if (p.ambientes) out.push(`${p.ambientes} ${p.ambientes === 1 ? 'ambiente' : 'ambientes'}`);
  if (p.dormitorios) out.push(`${p.dormitorios} dorm.`);
  if (p.cocheras) out.push(`${p.cocheras} ${p.cocheras === 1 ? 'cochera' : 'cocheras'}`);
  return out.join('<span class="sep" aria-hidden="true">·</span>');
}

// Tarjeta de propiedad (portada, listado y páginas de barrio)
const card = (p) => {
  const fav = favs.has(p.codigo);
  const exp = p.expensas ? `+ $ ${num(p.expensas)} de expensas` : (p.op === 'venta' ? 'Sin expensas' : '');
  return `
    <article class="pcard">
      <div class="pcard-media">
        <a href="${fichaUrl(p)}" tabindex="-1" aria-hidden="true">${fotoDe(p)}</a>
        <span class="tag">${p.op === 'venta' ? 'Venta' : 'Alquiler'}</span>
        ${p.aptoCredito ? '<span class="tag tag-credito">Apto crédito</span>' : ''}
        <button class="fav" type="button" aria-pressed="${fav}" aria-label="Guardar ${esc(p.titulo)} en favoritas" data-fav="${esc(p.codigo)}">${HEART}</button>
      </div>
      <div class="pcard-body">
        <p class="pcard-meta">${esc(p.zona)} · Cód. ${esc(p.codigo)}</p>
        <h3><a href="${fichaUrl(p)}">${esc(p.titulo)}</a></h3>
        <p class="pcard-specs">${resumen(p)}</p>
        <p class="pcard-price">${precio(p)}${p.op === 'alquiler' ? ' / mes' : ''}</p>
        ${exp ? `<p class="pcard-exp">${exp}</p>` : ''}
        ${p.contrato ? `<p class="pcard-exp">Contrato ${esc(p.contrato.plazo)} · ajuste ${esc(p.contrato.ajuste)}</p>` : ''}
        <div class="pcard-actions">
          <a class="btn btn-accent" href="${fichaUrl(p)}">Ver ficha ${ARROW}</a>
          <a class="btn btn-ghost" href="${waPropiedad(p)}" target="_blank" rel="noopener">Consultar</a>
        </div>
      </div>
    </article>`;
};

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-fav]');
  if (!b) return;
  const c = b.dataset.fav;
  if (favs.has(c)) favs.delete(c); else favs.add(c);
  saveFavs();
  $$(`[data-fav="${CSS.escape(c)}"]`).forEach((x) => x.setAttribute('aria-pressed', String(favs.has(c))));
  document.dispatchEvent(new CustomEvent('favoritas'));
});


const ZONAS = window.ZONAS || [];
const zonaDe = (p) => ZONAS.find((z) => z.incluye.includes(p.zona));
const zonaUrl = (z) => `zona.html?z=${encodeURIComponent(z.slug)}`;
const enZona = (z) => DATA.filter((p) => z.incluye.includes(p.zona));

// ---------------------------------------------------------------------------
// Encabezado y menú móvil (todas las páginas)
// ---------------------------------------------------------------------------
const header = $('[data-header]');
const solid = header && header.hasAttribute('data-solid');
const onScroll = () => header && header.classList.toggle('is-scrolled', solid || window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const toggle = $('[data-menu-toggle]');
const menu = $('[data-menu]');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    $('.sr', toggle).textContent = open ? 'Abrir menú' : 'Cerrar menú';
    const lbl = $('.menu-label', toggle);
    if (lbl) lbl.textContent = open ? 'Menú' : 'Cerrar';
    menu.hidden = open;
    header.classList.toggle('is-scrolled', !open || solid || window.scrollY > 24);
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle.click(); });
}

// "El grupo" desplegable en el menú del celular
$$('[data-mm-sub]').forEach((btn) => {
  const links = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    links.hidden = !open;
  });
});

// Menú "El grupo" desplegable en escritorio (clic o teclado; con el mouse se abre solo)
$$('[data-navgroup]').forEach((g) => {
  const btn = $('.nav-parent', g);
  const close = () => btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true')));
  document.addEventListener('click', (e) => { if (!g.contains(e.target)) close(); });
  g.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); btn.focus(); } });
  $$('a', g).forEach((a) => a.addEventListener('click', () => { close(); a.blur(); }));
});

// ---------------------------------------------------------------------------
// Listado de propiedades con filtros (portada)
// ---------------------------------------------------------------------------
const grid = $('[data-listings]');
if (grid) {
  const filter = $('[data-filter]');
  const toolbar = $('[data-toolbar]');
  const empty = $('[data-empty]');
  const count = $('[data-count]');
  const currency = $('[data-currency]');
  const state = { op: 'todas', tipo: '', dorm: '', max: '', orden: '', codigo: '', zona: '', fav: false };

  const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

  const render = () => {
    let list = DATA.filter((p) =>
      (state.op === 'todas' || p.op === state.op) &&
      (!state.tipo || p.tipo === state.tipo) &&
      (!state.dorm || p.dormitorios >= Number(state.dorm)) &&
      (!state.max || state.op === 'todas' || p.precio <= Number(state.max)) &&
      (!state.codigo || norm(p.codigo).includes(norm(state.codigo))) &&
      (!state.zona || norm(p.zona).includes(norm(state.zona))) &&
      (!state.fav || favs.has(p.codigo)));

    if (state.orden) list.sort((a, b) => (state.orden === 'asc' ? a.precio - b.precio : b.precio - a.precio));
    else list.sort((a, b) => Number(b.destacada) - Number(a.destacada));

    grid.innerHTML = list.map((p) => card(p)).join('');
    empty.hidden = list.length > 0;
    count.textContent = `${list.length} ${list.length === 1 ? 'propiedad' : 'propiedades'}.`;
    const activos = ['tipo', 'dorm', 'max', 'orden', 'codigo', 'zona'].filter((k) => state[k]).length;
    toggleCount.hidden = !activos;
    toggleCount.textContent = activos ? `(${activos})` : '';
  };

  // En el celular los filtros quedan plegados detrás de un botón
  const toggle = $('[data-toolbar-toggle]');
  const toggleCount = $('[data-toolbar-count]');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toolbar.classList.toggle('is-open', open);
  });

  const setOp = (op) => {
    state.op = op;
    $$('button', filter).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === op)));
    const max = toolbar.elements.max;
    max.disabled = op === 'todas';
    if (op === 'todas') { max.value = ''; state.max = ''; }
    currency.textContent = op === 'venta' ? '(USD)' : op === 'alquiler' ? '($ por mes)' : '(elegí venta o alquiler)';
  };

  filter.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) { setOp(b.dataset.f); render(); }
  });
  toolbar.addEventListener('input', (e) => {
    const { name, value } = e.target;
    if (name in state) state[name] = value;
    render();
  });
  toolbar.addEventListener('submit', (e) => e.preventDefault());

  // Si el código coincide exacto, Enter lleva directo a la ficha
  toolbar.elements.codigo.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const p = DATA.find((x) => norm(x.codigo) === norm(e.target.value));
    if (p) window.location.href = fichaUrl(p);
  });

  // Botón "Favoritas": muestra solo las guardadas
  const favBtn = $('[data-fav-filter]');
  const favCount = () => {
    const n = favs.size;
    favBtn.querySelector('[data-fav-n]').textContent = n ? `(${n})` : '';
  };
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      state.fav = !state.fav;
      favBtn.setAttribute('aria-pressed', String(state.fav));
      render();
    });
    document.addEventListener('favoritas', () => { favCount(); if (state.fav) render(); });
    favCount();
  }

  $('[data-reset]').addEventListener('click', () => {
    toolbar.reset();
    Object.assign(state, { tipo: '', dorm: '', max: '', orden: '', codigo: '', zona: '', fav: false });
    if (favBtn) favBtn.setAttribute('aria-pressed', 'false');
    setOp('todas');
    render();
  });

  // Búsqueda que llega desde la portada (propiedades.html?op=...&tipo=...)
  const q = new URLSearchParams(location.search);
  if (['venta', 'alquiler'].includes(q.get('op'))) setOp(q.get('op'));
  ['tipo', 'dorm'].forEach((k) => {
    const v = q.get(k) || '';
    if (v && [...toolbar.elements[k].options].some((o) => (o.value || o.text) === v)) {
      state[k] = v; toolbar.elements[k].value = v;
    }
  });
  state.zona = (q.get('zona') || '').trim();

  render();
}

const destacadas = $('[data-destacadas]');
if (destacadas) {
  const lista = DATA.filter((p) => p.destacada).concat(DATA.filter((p) => !p.destacada)).slice(0, 3);
  destacadas.innerHTML = lista.map((p) => card(p)).join('');
}

// ---------------------------------------------------------------------------
// Ficha de propiedad (propiedad.html?c=CODIGO)
// ---------------------------------------------------------------------------
const ficha = $('[data-ficha]');
if (ficha) {
  const codigo = new URLSearchParams(location.search).get('c');
  const p = DATA.find((x) => x.codigo === codigo);

  if (!p) {
    $('[data-ficha-body]').hidden = true;
    $('[data-ficha-missing]').hidden = false;
  } else {
    document.title = `${p.titulo} · ${p.zona} · Valditerra`;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.content = `${p.titulo} en ${p.op === 'venta' ? 'venta' : 'alquiler'}, ${p.zona}, Rosario. ${precio(p)}. Valditerra Negocios Inmobiliarios.`;
    const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

    set('[data-crumb]', `<a href="propiedades.html">Propiedades</a><span>/</span>${p.op === 'venta' ? 'Venta' : 'Alquiler'}<span>/</span>${esc(p.tipo)}`);
    set('[data-titulo]', esc(p.titulo));
    const z = zonaDe(p);
    set('[data-lugar]', `${z ? `<a href="${zonaUrl(z)}">${esc(p.zona)}</a>` : esc(p.zona)} · ${esc(p.direccion)}`);
    set('[data-codigo]', `Cód. ${esc(p.codigo)}`);

    // Galería con las fotos de la propiedad (de ejemplo en la maqueta)
    const fotos = Math.max(1, (p.fotos || []).length);
    set('[data-galeria]', `
      <div class="gal-main"><div data-gal-foto>${fotoDe(p, 0)}</div><span class="gal-tag">Foto de ejemplo</span>
        <span class="gal-count" data-gal-count>1 / ${fotos}</span></div>
      ${fotos > 1 ? `<div class="gal-thumbs">${Array.from({ length: fotos }, (_, i) =>
        `<button type="button" aria-label="Ver foto ${i + 1}" aria-pressed="${i === 0}" data-gal="${i}">${fotoDe(p, i, 'plan-sm')}</button>`).join('')}</div>` : ''}`);
    let actual = 0;
    const verFoto = (i) => {
      actual = (i + fotos) % fotos;
      $$('[data-gal]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.gal) === actual)));
      $('[data-gal-count]').textContent = `${actual + 1} / ${fotos}`;
      $('[data-gal-foto]').innerHTML = fotoDe(p, actual);
    };
    $$('[data-gal]').forEach((b) => b.addEventListener('click', () => verFoto(Number(b.dataset.gal))));
    // En el celular se pasan las fotos deslizando el dedo
    const galMain = $('.gal-main');
    let x0 = null;
    galMain.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    galMain.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) verFoto(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    set('[data-precio]', `${precio(p)}${p.op === 'alquiler' ? ' <span>/ mes</span>' : ''}`);
    set('[data-expensas]', p.expensas ? `+ $ ${num(p.expensas)} de expensas` : 'Sin expensas');
    set('[data-badges]', [
      `<span class="badge">${p.op === 'venta' ? 'Venta' : 'Alquiler'}</span>`,
      p.aptoCredito ? '<span class="badge badge-accent">Apto crédito</span>' : '',
      p.antiguedad ? `<span class="badge">${esc(p.antiguedad)}</span>` : '',
    ].join(''));
    $('[data-wa]').href = waPropiedad(p);

    // Barra fija con precio y WhatsApp (celular), visible al pasar la tarjeta de precio
    const bar = $('[data-ficha-bar]');
    set('[data-bar-precio]', `${precio(p)}${p.op === 'alquiler' ? ' <span>/ mes</span>' : ''}`);
    $('[data-bar-wa]').href = waPropiedad(p);
    new IntersectionObserver(([en]) => {
      const on = !en.isIntersecting && en.boundingClientRect.top < 0;
      bar.classList.toggle('is-on', on);
      bar.setAttribute('aria-hidden', String(!on));
      $('[data-bar-wa]').tabIndex = on ? 0 : -1;
    }).observe($('.aside-card'));
    $('[data-wa-visita]').href = waLink(`Hola, quiero coordinar una visita a la propiedad ${p.codigo} (${p.titulo}).`);
    set('[data-corredor]', `Corredora responsable: ${esc(CFG.corredor)} · Mat. ${esc(CFG.matricula)}`);

    const rows = [
      ['Superficie cubierta', p.cubierta ? `${num(p.cubierta)} m²` : null],
      ['Superficie total', p.total ? `${num(p.total)} m²` : null],
      ['Ambientes', p.ambientes || null],
      ['Dormitorios', p.dormitorios || null],
      ['Baños', p.banos || null],
      ['Cocheras', p.cocheras || null],
      ['Frente', p.frente || null],
      ['Antigüedad', p.antiguedad || null],
      ['Apto crédito', p.op === 'venta' ? (p.aptoCredito ? 'Sí' : 'No') : null],
    ].filter(([, v]) => v !== null);
    set('[data-caracteristicas]', rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join(''));

    const cond = $('[data-condiciones]');
    if (p.contrato) {
      set('[data-condiciones-list]', `
        <div><dt>Plazo del contrato</dt><dd>${esc(p.contrato.plazo)}</dd></div>
        <div><dt>Actualización</dt><dd>${esc(p.contrato.ajuste)}</dd></div>
        <div><dt>Expensas</dt><dd>${p.expensas ? `$ ${num(p.expensas)} por mes` : 'No tiene'}</dd></div>`);
    } else if (cond) cond.hidden = true;

    set('[data-descripcion]', `<p>${esc(p.descripcion)}</p>`);

    // Formulario de consulta con el código ya cargado
    const msg = $('[data-consulta] textarea');
    if (msg) msg.value = `Hola, quiero más información sobre la propiedad ${p.codigo} (${p.titulo}).`;

    // Otras propiedades de la misma operación
    const otras = DATA.filter((x) => x.codigo !== p.codigo && x.op === p.op).slice(0, 3);
    set('[data-otras]', otras.map((x) => `
      <a class="mini" href="${fichaUrl(x)}">
        <span class="mini-media">${fotoDe(x)}</span>
        <span class="code">Cód. ${esc(x.codigo)}</span>
        <span class="mini-title">${esc(x.titulo)}</span>
        <span class="mini-meta">${esc(x.zona)} · ${precio(x)}${x.op === 'alquiler' ? ' / mes' : ''}</span>
      </a>`).join(''));
  }
}

// ---------------------------------------------------------------------------
// Barrios: lista de la portada y página de cada barrio (zona.html?z=slug)
// ---------------------------------------------------------------------------
const zonasList = $('[data-zonas]');
if (zonasList) {
  zonasList.innerHTML = ZONAS.map((z) => {
    const n = enZona(z).length;
    return `
      <li><a class="barrio" href="${zonaUrl(z)}">
        <span class="barrio-foto">${z.foto ? `<img src="${esc(z.foto)}" alt="" loading="lazy" decoding="async">` : ''}</span>
        <span class="barrio-body">
          <span class="barrio-nombre">${esc(z.nombre)}</span>
          <span class="barrio-sum">${esc(z.resumen)}</span>
          <span class="barrio-n">${n ? `${n} ${n === 1 ? 'propiedad' : 'propiedades'}` : 'Ver barrio'} ${ARROW}</span>
        </span>
      </a></li>`;
  }).join('');
}

const zonaPage = $('[data-zona-page]');
if (zonaPage) {
  const z = ZONAS.find((x) => x.slug === new URLSearchParams(location.search).get('z'));
  if (!z) {
    $('[data-zona-body]').hidden = true;
    $('[data-zona-missing]').hidden = false;
  } else {
    document.title = `Propiedades en ${z.nombre}, Rosario · Valditerra`;
    const meta = $('meta[name="description"]');
    if (meta) meta.content = `Propiedades en venta y alquiler en ${z.nombre}, Rosario. ${z.resumen}`;
    const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
    $$('[data-zona-nombre]').forEach((el) => { el.textContent = z.nombre; });
    const zf = $('[data-zona-foto]');
    if (zf && z.foto) { zf.src = z.foto; zf.alt = `Calle de ${z.nombre}`; zf.hidden = false; }
    set('[data-zona-texto]', z.texto.map((t) => `<p>${esc(t)}</p>`).join(''));
    set('[data-zona-puntos]', z.puntos.map((t) => `<li>${esc(t)}</li>`).join(''));
    const props = enZona(z);
    set('[data-zona-listado]', props.map((p) => card(p)).join(''));
    $('[data-zona-empty]').hidden = props.length > 0;
    set('[data-zona-count]', props.length ? `${props.length} ${props.length === 1 ? 'propiedad publicada' : 'propiedades publicadas'}.` : '');
    $('[data-zona-wa]').href = waLink(`Hola, estoy buscando una propiedad en ${z.nombre}. ¿Me avisan si ingresa algo?`);
    set('[data-zona-otras]', ZONAS.filter((x) => x !== z).map((x) =>
      `<li><a href="${zonaUrl(x)}">${esc(x.nombre)} ${ARROW}</a></li>`).join(''));
  }
}

// ---------------------------------------------------------------------------
// Formularios con validación (tasación y consulta)
// ---------------------------------------------------------------------------
$$('[data-form]').forEach((form) => {
  const status = $('[data-status]', form);
  const submit = $('[data-submit]', form);
  const label = submit.textContent;
  const validate = (input) => {
    const ok = input.checkValidity();
    const field = input.closest('.field');
    if (field) field.classList.toggle('is-invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const inputs = $$('input:not([type=radio]), textarea', form);
  inputs.forEach((input) => {
    input.addEventListener('blur', () => { if (input.value) validate(input); });
    input.addEventListener('input', () => { if (input.closest('.is-invalid')) validate(input); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalid = inputs.filter((i) => !validate(i));
    if (invalid.length) { invalid[0].focus(); status.textContent = ''; return; }
    submit.disabled = true;
    submit.textContent = 'Enviando…';
    // TODO: conectar con el envío real (email / CRM / WhatsApp)
    setTimeout(() => {
      submit.disabled = false;
      submit.textContent = label;
      const keep = form.querySelector('textarea')?.value;
      form.reset();
      if (keep) form.querySelector('textarea').value = keep;
      status.textContent = 'Recibimos tu mensaje. Un asesor se va a comunicar con vos a la brevedad.';
    }, 900);
  });
});

/* En el celular, el WhatsApp flotante se oculta mientras hay un formulario a la vista */
(() => {
  const forms = document.querySelectorAll('[data-form]');
  if (!forms.length || !('IntersectionObserver' in window)) return;
  const vistos = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)));
    document.body.classList.toggle('form-en-vista', vistos.size > 0);
  }, { rootMargin: '-20% 0px -20% 0px' });
  forms.forEach((f) => io.observe(f));
})();
