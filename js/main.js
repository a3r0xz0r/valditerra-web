// Header con fondo al hacer scroll
const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menú móvil
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.querySelector('.sr').textContent = open ? 'Abrir menú' : 'Cerrar menú';
  menu.hidden = open;
  header.classList.toggle('is-scrolled', !open || window.scrollY > 24);
});
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) { toggle.click(); }
});

// Filtro de propiedades destacadas
const filter = document.querySelector('[data-filter]');
const listings = [...document.querySelectorAll('[data-listings] .listing')];
const empty = document.querySelector('[data-empty]');
const applyFilter = (f) => {
  filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
  let shown = 0;
  listings.forEach((el) => {
    const match = f === 'todas' || el.dataset.op === f;
    el.hidden = !match;
    if (match) shown++;
  });
  empty.hidden = shown > 0;
};
filter.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) applyFilter(b.dataset.f);
});

// Buscador: en la maqueta lleva al listado filtrado por operación
document.querySelector('[data-search]').addEventListener('submit', (e) => {
  e.preventDefault();
  const op = new FormData(e.target).get('op');
  applyFilter(op);
  document.getElementById('propiedades').scrollIntoView();
});

// Formulario de tasación con validación
const form = document.querySelector('[data-form]');
const status = form.querySelector('[data-status]');
const submit = form.querySelector('[data-submit]');
const validate = (input) => {
  const ok = input.checkValidity();
  input.closest('.field').classList.toggle('is-invalid', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  return ok;
};
form.querySelectorAll('input').forEach((input) => {
  input.addEventListener('blur', () => { if (input.value) validate(input); });
  input.addEventListener('input', () => { if (input.closest('.is-invalid')) validate(input); });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll('input')];
  const invalid = inputs.filter((i) => !validate(i));
  if (invalid.length) {
    invalid[0].focus();
    status.textContent = '';
    return;
  }
  submit.disabled = true;
  submit.textContent = 'Enviando…';
  // TODO: conectar con el envío real (email / CRM / WhatsApp)
  setTimeout(() => {
    submit.disabled = false;
    submit.textContent = 'Solicitar tasación';
    form.reset();
    status.textContent = 'Recibimos tu pedido. Un asesor se va a comunicar con vos a la brevedad.';
  }, 900);
});
