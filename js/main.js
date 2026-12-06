// angelb1tten — small bits of interactivity. No libraries needed.

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Dissolve between pages (fallback for browsers without View Transitions) ---------- */
if (document.documentElement.classList.contains('fade')) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !url.pathname.endsWith('.html') && url.pathname !== '/' ) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = url.href; }, 250);
  });
  // coming back with the browser's back button
  window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
}

/* ---------- Home: monitor slideshow + "now showing" ---------- */
const slidesData = $('#slides-data');
if (slidesData) {
  const sites = JSON.parse(slidesData.textContent);
  const imgs = $$('.slide');
  const link = $('#screen-link');
  let i = 0, timer;

  const show = (n) => {
    i = (n + sites.length) % sites.length;
    const s = sites[i];
    imgs.forEach((img, k) => { img.style.opacity = k === i ? 1 : 0; });
    link.href = s.url;
    link.setAttribute('aria-label', `Open ${s.name} in a new tab`);
    $('#ns-no').textContent = i + 1;
    $('#ns-name').textContent = s.name;
    $('#ns-kind').textContent = s.kind;
    const host = $('#ns-host'); host.textContent = s.host; host.href = s.url;
    $('#ns-progress').style.width = Math.round(((i + 1) / sites.length) * 100) + '%';
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 4500); };

  $('[data-action="prev"]')?.addEventListener('click', () => { show(i - 1); start(); });
  $('[data-action="next"]')?.addEventListener('click', () => { show(i + 1); start(); });
  start();
}

/* ---------- Home: PACKAGES / NEWS tabs ---------- */
const tabs = [['showPkg', 'onPkg'], ['showNews', 'onNews']];
if ($('[data-action="showPkg"]')) {
  const select = (active) => tabs.forEach(([btn, panel]) => {
    const on = btn === active;
    const b = $(`[data-action="${btn}"]`);
    b.setAttribute('aria-selected', on);
    b.style.background = on ? '#fff' : '#d4d9e0';
    $(`[data-if="${panel}"]`).hidden = !on;
  });
  tabs.forEach(([btn]) => $(`[data-action="${btn}"]`).addEventListener('click', () => select(btn)));
}

/* ---------- Process: FAQ accordion (one open at a time) ---------- */
const faqButtons = $$('[data-action="toggle"]');
faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const opening = btn.getAttribute('aria-expanded') !== 'true';
    faqButtons.forEach((b) => setFaq(b, b === btn && opening));
  });
});
function setFaq(btn, open) {
  btn.setAttribute('aria-expanded', open);
  const answer = btn.nextElementSibling;
  if (answer && answer.matches('[data-if]')) answer.hidden = !open;
  const sign = $('.faq-sign', btn);
  if (sign) { sign.textContent = open ? '−' : '+'; sign.style.background = open ? '#e3262e' : '#3b7413'; }
}

/* ---------- Contact: choice chips ---------- */
const OFF = { background: 'linear-gradient(#fbfcfd,#cdd3db)', color: '#1d2318', borderColor: '#9aa3ae' };
const chipGroups = new Map();
$$('[data-action="pick"]').forEach((chip) => {
  const group = chip.parentElement;
  if (!chipGroups.has(group)) {
    const on = $('[aria-pressed="true"]', group) || chip;
    chipGroups.set(group, { background: on.style.background, color: '#fff', borderColor: on.style.borderColor });
  }
  chip.addEventListener('click', () => {
    $$('[data-action="pick"]', group).forEach((c) => {
      const active = c === chip;
      c.setAttribute('aria-pressed', active);
      Object.assign(c.style, active ? chipGroups.get(group) : OFF);
    });
  });
});

/* ---------- Contact: send enquiry (opens the visitor's email app) ---------- */
const EMAIL = 'angelbitten304@gmail.com';
const sendBtn = $('[data-action="send"]');
if (sendBtn) {
  const picked = (n) => { const g = [...chipGroups.keys()][n]; return g ? $('[aria-pressed="true"]', g)?.textContent.trim() : ''; };
  const setSent = (sent) => {
    $('[data-if="sent"]').hidden = !sent;
    $('[data-if="notSent"]').hidden = sent;
  };
  sendBtn.addEventListener('click', () => {
    const name = $('#f-name').value.trim();
    const message = $('#f-message').value.trim();
    if (!name) { $('#f-name').focus(); return; }
    if (!message) { $('#f-message').focus(); return; }
    const body = [
      `Name: ${name}`,
      `Contact: ${$('#f-reach').value.trim()}`,
      `I'm a: ${picked(0)}`,
      `Package: ${$('#f-package').value}`,
      `Budget: ${picked(1)}`,
      '',
      message
    ].join('\n');
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  });
  $('[data-action="reset"]')?.addEventListener('click', () => setSent(false));
}
