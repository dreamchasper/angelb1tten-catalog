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

/* ---------- Contact: send enquiry through FormSubmit ---------- */
// Submissions are emailed to EMAIL by https://formsubmit.co (free, no account).
// The very first submission sends an activation email to this address: click
// "Activate Form" in it once, and every enquiry after that lands in your inbox.
// After activating, FormSubmit also gives you a random-string alias you can put
// in FORM_ENDPOINT instead of the email, so the address isn't visible in the code.
const EMAIL = 'angelbitten304@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const sendBtn = $('[data-action="send"]');
if (sendBtn) {
  const picked = (n) => { const g = [...chipGroups.keys()][n]; return g ? $('[aria-pressed="true"]', g)?.textContent.trim() : ''; };
  const setSent = (sent) => {
    $('[data-if="sent"]').hidden = !sent;
    $('[data-if="notSent"]').hidden = sent;
  };

  // honeypot: hidden field only bots fill in
  const honey = Object.assign(document.createElement('input'), { type: 'text', name: '_honey', tabIndex: -1, autocomplete: 'off' });
  honey.setAttribute('aria-hidden', 'true');
  honey.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
  sendBtn.after(honey);

  // status line under the button (errors / sending)
  const status = Object.assign(document.createElement('p'), { role: 'status' });
  status.style.cssText = 'margin:0;font-size:13px;color:#b5121b;min-height:1em';
  honey.after(status);

  const label = sendBtn.textContent;
  sendBtn.addEventListener('click', async () => {
    const name = $('#f-name').value.trim();
    const reach = $('#f-reach').value.trim();
    const message = $('#f-message').value.trim();
    status.textContent = '';
    if (!name) { status.textContent = 'Please add your name.'; $('#f-name').focus(); return; }
    if (!reach) { status.textContent = 'Please add how I can reach you.'; $('#f-reach').focus(); return; }
    if (!message) { status.textContent = 'Please tell me a little about your project.'; $('#f-message').focus(); return; }
    if (honey.value) return; // bot

    const data = {
      Name: name,
      Contact: reach,
      "I'm a": picked(0),
      Package: $('#f-package').value,
      Budget: picked(1),
      Message: message,
      _subject: `New website enquiry from ${name}`,
      _template: 'table'
    };
    if (/^\S+@\S+\.\S+$/.test(reach)) data._replyto = reach; // hit Reply to answer them

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || res.statusText);
      ['#f-name', '#f-reach', '#f-message'].forEach((s) => { $(s).value = ''; });
      setSent(true);
    } catch (err) {
      console.warn('FormSubmit error:', err);
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(
        Object.entries(data).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `${k}: ${v}`).join('\n'))}`;
      status.innerHTML = `Couldn't send right now. <a href="${mail}">Email me instead</a> or DM <a href="https://x.com/angelb1tten" target="_blank" rel="noopener">@angelb1tten</a> on X.`;
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = label;
    }
  });
  $('[data-action="reset"]')?.addEventListener('click', () => { status.textContent = ''; setSent(false); });
}
