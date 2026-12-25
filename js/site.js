// Small effects only. The site works fully without this file.
{
  // Menu bar: clear at the top of the page, solid once you scroll.
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the menu link for the section on screen.
  const links = [...document.querySelectorAll('.nav.home a[href^="#"]:not(.me)')];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.find((a) => a.hash === '#' + e.target.id);
      link?.classList.toggle('here', e.isIntersecting);
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  for (const a of links) {
    const section = document.querySelector(a.hash);
    if (section) spy.observe(section);
  }

  // Fade blocks in the first time they appear, unless reduced motion is on.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const show = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.remove('wait');
        show.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of document.querySelectorAll('.head, .project, .now-grid, .values, .job, .skills, .contact .wrap, .path ol, .figure')) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add('fade', 'wait');
      show.observe(el);
    }
  }

  // Click effects, unless reduced motion is on.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const layer = document.createElement('div');
    layer.className = 'sparks';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);

    const burst = (x, y) => {
      const count = 12;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('i');
        const turn = `translate(${x}px, ${y}px) rotate(${(360 / count) * i}deg)`;
        layer.append(spark);
        spark.animate([
          { transform: `${turn} translateX(10px) scaleX(1)`, opacity: 1 },
          { opacity: 1, offset: 0.45 },
          { transform: `${turn} translateX(${i % 2 ? 42 : 60}px) scaleX(0.1)`, opacity: 0 },
        ], { duration: 620, easing: 'ease-out' }).onfinish = () => spark.remove();
      }
    };

    addEventListener('pointerdown', (e) => {
      if (e.button) return;
      burst(e.clientX, e.clientY);

      // Ripple from the exact spot that was pressed.
      const target = e.target.closest('.btn, .links a, .find a, .nav .resume');
      if (!target) return;
      const box = target.getBoundingClientRect();
      const ring = document.createElement('b');
      ring.className = 'ripple';
      ring.style.left = `${e.clientX - box.left}px`;
      ring.style.top = `${e.clientY - box.top}px`;
      target.append(ring);
      ring.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 0.35 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 0 },
      ], { duration: 650, easing: 'ease-out' }).onfinish = () => ring.remove();
    });

    // A soft light follows the mouse across cards.
    for (const card of document.querySelectorAll('.project, .job, .values')) {
      card.classList.add('lit');
      card.addEventListener('pointermove', (e) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - box.left}px`);
        card.style.setProperty('--y', `${e.clientY - box.top}px`);
      });
    }
  }

  // Email links open a small picker. Without this script they open the mail app.
  const mail = document.querySelector('.mail');
  if (mail?.showModal) {
    const label = mail.querySelector('[data-copy] span');
    for (const a of document.querySelectorAll('a[href^="mailto:"]:not([data-app])')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        label.textContent = 'Copy address';
        mail.showModal();
      });
    }
    mail.querySelector('.mail-close').addEventListener('click', () => mail.close());
    mail.addEventListener('click', (e) => { if (e.target === mail) mail.close(); });
    for (const a of mail.querySelectorAll('a')) a.addEventListener('click', () => mail.close());
    mail.querySelector('[data-copy]').addEventListener('click', async (e) => {
      try {
        await navigator.clipboard.writeText(e.currentTarget.dataset.copy);
        label.textContent = 'Copied';
      } catch {
        label.textContent = 'Select the address above to copy it';
      }
    });
  }
}
