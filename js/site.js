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
    for (const el of document.querySelectorAll('.head, .project, .now-grid, .job, .skills, .contact .wrap, .path ol, .figure')) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add('fade', 'wait');
      show.observe(el);
    }
  }
}
