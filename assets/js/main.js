(() => {
  'use strict';
  /* Contact form: leave empty to open the visitor's email app (mailto).
     Or paste a Formspree / Web3Forms / Getform endpoint to send in the background. */
  const FORM_ENDPOINT = '';
  const TO = 'contact@get-samatva.com';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Scroll reveal
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { threshold: .12 });
    rv.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
  } else rv.forEach(el => el.classList.add('in'));

  // Footer year
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // Mobile menu
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    if (!burger || !menu) return;
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  if (burger && menu) {
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width:861px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }

  // Active nav link
  const links = $$('.links a[href^="#"]');
  const secs = ['about', 'product', 'tech', 'team', 'contact'].map(id => document.getElementById(id)).filter(Boolean);
  if (links.length && secs.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => spy.observe(s));
  }

  // Back to top
  const top = $('#totop');
  if (top) addEventListener('scroll', () => top.classList.toggle('show', scrollY > 700), { passive: true });

  // Contact form
  const form = $('#contact-form'), status = $('#form-status');
  if (form && status) {
    const say = (m, bad) => { status.textContent = m; status.classList.toggle('bad', !!bad); };
    form.addEventListener('input', e => e.target.classList.remove('err'));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      let ok = true;
      ['name', 'email', 'message'].forEach(k => {
        const v = String(d[k] || '').trim();
        const bad = !v || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        form.elements[k].classList.toggle('err', bad);
        if (bad) ok = false;
      });
      if (!ok) { say('Please add your name, a valid email and a message.', true); return; }
      const subject = `[Website] ${d.topic} - ${d.name}`;
      const body = `Name: ${d.name}\nEmail: ${d.email}\nOrganisation: ${d.org || '-'}\nTopic: ${d.topic}\n\n${d.message}`;
      if (FORM_ENDPOINT) {
        try {
          const r = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...d, _subject: subject })
          });
          if (!r.ok) throw new Error('bad response');
          form.reset();
          say('Thank you! Your message has been sent. We will reply soon.');
        } catch (err) {
          say('Could not send right now. Please email ' + TO + ' directly.', true);
        }
        return;
      }
      location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      say('Opening your email app. If nothing opens, write to ' + TO + '.');
    });
  }
})();
