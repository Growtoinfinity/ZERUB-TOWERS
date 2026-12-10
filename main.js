const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isFunnel = document.body.classList.contains('funnel-page');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Funnel header and footer */
if (isFunnel) {
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="funnel-header"><a class="logo" href="/"><img class="mono" src="/assets/logo-mark.svg" alt="" width="46" height="46">ZERUB TOWERS</a></header>');
  document.body.insertAdjacentHTML('beforeend',
    `<footer class="funnel-footer"><p>This website is operated by Zerub Towers LLC, the real estate business of John Oluyemi, REALTOR®. Zerub Towers LLC, 223 Old Line Ave, Laurel, MD 20724 · <a href="tel:4438898013">(443) 889-8013</a> · <a href="mailto:johnday009@yahoo.com">johnday009@yahoo.com</a> · Licensed in Maryland, License #646727 · Brokered by Samson Properties, (703) 378-8810</p>
    <a class="textlink" href="/privacy">Privacy Policy</a> · <a class="textlink" href="/terms">Terms &amp; Conditions</a><br>
    <img class="eho" src="/assets/logos/equal-housing.svg" alt="Equal Housing Opportunity" width="100" height="100"></footer>`);
}


document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]');
  if (opener) {
    const dialog = document.getElementById(opener.dataset.open);
    if (opener.dataset.address) $('textarea', dialog).value = `I'd like more info on ${opener.dataset.address}.`;
    dialog.showModal();
  }
  if (e.target.closest('.close, [data-close]')) e.target.closest('dialog').close();
  if (e.target.closest('dialog.menu a')) e.target.closest('dialog').close();
  // Placeholder links stay put until the real URL replaces "#".
  if (e.target.closest('a[data-slot][href="#"]')) e.preventDefault();
});

/* Forms */
// ponytail: leads are NOT sent or stored anywhere yet. POST new FormData(form) here
// (and only navigate on success) once the CRM or webhook is chosen.
document.addEventListener('submit', (e) => {
  const form = e.target;
  e.preventDefault();
  const address = form.elements.address;
  if (address) sessionStorage.setItem('address', address.value);
  // Contact details for the booking calendar's prefill (see "Calendar prefill" below).
  const val = (n) => (form.elements[n]?.value || '').trim();
  const lead = JSON.parse(sessionStorage.getItem('lead') || '{}');
  // The widget guesses a bare number's country from the visitor's location, so give US numbers their +1.
  const us = (p) => { const d = p.replace(/\D/g, ''); return p[0] !== '+' && (d.length === 10 || (d.length === 11 && d[0] === '1')) ? '+1' + d.slice(-10) : p; };
  const seen = { full_name: val('name') || [val('first'), val('last')].filter(Boolean).join(' '), email: val('email'), phone: us(val('phone')) };
  for (const k in seen) if (seen[k]) lead[k] = seen[k];
  if (Object.keys(lead).length) sessionStorage.setItem('lead', JSON.stringify(lead));
  if (form.dataset.popup) {
    // Open that popup with the address typed here already in it (closing this one first if it is itself a popup).
    const popup = document.getElementById(form.dataset.popup);
    $('[name=address]', popup).value = address.value;
    form.closest('dialog')?.close();
    popup.showModal();
    popup.scrollTop = 0;
  } else if (form.dataset.next) location.assign(form.dataset.next);
  else if (form.dataset.success) {
    form.hidden = true;
    $(form.dataset.success).hidden = false;
  }
});

/* Carried address */
const addressRow = $('#address-row');
const carried = sessionStorage.getItem('address');
if (addressRow && carried) {
  const field = $('#address-field');
  $('input', field).value = carried;
  field.hidden = true;
  addressRow.hidden = false;
  $('span', addressRow).textContent = carried;
  $('button', addressRow).addEventListener('click', () => {
    addressRow.hidden = true;
    field.hidden = false;
    $('input', field).focus();
  });
}

/* Calendar prefill: the GHL booking widget fills its form from this page's URL query string,
   so put the contact details typed earlier into the URL, then take them out again. */
// ponytail: fixed 10 s delay; a widget slower than that just isn't prefilled. Listen for its fetch-query-params message if that matters.
const saved = JSON.parse(sessionStorage.getItem('lead') || '{}');
// The calendar's "What brings you here today?" question: preselect it from the page (data-intent on <body>).
// That key is the widget's own name for the question, so it changes if the question is renamed in GHL.
if (document.body.dataset.intent) saved['what_brings_you_here_today?'] = document.body.dataset.intent;
if ($('iframe[src*="/widget/booking/"]') && Object.keys(saved).length) {
  const url = new URL(location.href);
  for (const k in saved) url.searchParams.set(k, saved[k]);
  history.replaceState(null, '', url);
  setTimeout(() => {
    const now = new URL(location.href);
    for (const k in saved) now.searchParams.delete(k);
    history.replaceState(null, '', now);
  }, 10000);
}

/* Year */
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* Header, active menu item */
const header = $('.site-header');
if (header) {
  const links = $$('.nav a');
  const onScroll = () => {
    header.classList.toggle('shrunk', scrollY > 80);
    let current = null;
    for (const link of links) {
      if ($(link.hash).getBoundingClientRect().top <= innerHeight / 3) current = link;
    }
    links.forEach((l) => l.classList.toggle('active', l === current));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Stats count up when visible */
const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    seen.unobserve(entry.target);
    if (!reduced) countUp(entry.target);
  }
}, { threshold: 0.5 });
$$('[data-count]').forEach((el) => seen.observe(el));

function countUp(el) {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / 1200, 1);
    el.textContent = Math.round(end * (1 - (1 - t) ** 3)) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Carousel dots (visible on phones) */
$$('.carousel').forEach((track) => {
  const slides = [...track.children];
  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  slides.forEach((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => slide.scrollIntoView({ block: 'nearest', inline: 'center' }));
    dots.append(dot);
  });
  track.after(dots);
  const mark = () => {
    const middle = track.getBoundingClientRect().left + track.clientWidth / 2;
    const distance = slides.map((s) => Math.abs(s.getBoundingClientRect().left + s.offsetWidth / 2 - middle));
    const active = distance.indexOf(Math.min(...distance));
    [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === active)));
  };
  track.addEventListener('scroll', mark, { passive: true });
  mark();
});

/* Exit intent: desktop only, once per visit, after 20 seconds */
const exit = $('#exit');
if (exit && matchMedia('(min-width: 1200px) and (hover: hover)').matches) {
  const loaded = Date.now();
  document.documentElement.addEventListener('mouseleave', (e) => {
    if (e.clientY > 0 || Date.now() - loaded < 20000 || sessionStorage.getItem('exitShown') || $('dialog[open]')) return;
    sessionStorage.setItem('exitShown', '1');
    exit.showModal();
  });
}
