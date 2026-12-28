/* Página principal: activa las animaciones al entrar cada bloque en pantalla */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const bar = document.createElement('div');
  bar.className = 'hm-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const hero = document.getElementById('hero');
  if (hero) {
    const blobs = document.createElement('div');
    blobs.className = 'hm-blobs';
    blobs.setAttribute('aria-hidden', 'true');
    blobs.innerHTML = '<i></i><i></i><i></i>';
    hero.prepend(blobs);
    const stage = hero.querySelector('.hero__stage');
    if (stage && matchMedia('(pointer:fine)').matches) {
      hero.addEventListener('mousemove', (e) => {
        stage.style.setProperty('--ry', ((e.clientX / innerWidth - 0.5) * 9).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', ((0.5 - e.clientY / innerHeight) * 7).toFixed(2) + 'deg');
      });
    }
  }

  const items = document.querySelectorAll('.sec-head,.video-sales__grid,.results__grid,.flow__step,.hs__grid,.fun,.case,.contact' + (innerWidth > 767 ? ',.member' : ''));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.remove('hm-wait');
      en.target.classList.add('hm-in');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
  items.forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight * 0.9) el.classList.add('hm-wait');
    io.observe(el);
  });

  const flow = document.querySelector('.flow');
  const dots = flow ? [...flow.querySelectorAll('.flow__n')] : [];
  let line;
  if (dots.length > 1) {
    line = document.createElement('li');
    line.className = 'hm-line';
    line.setAttribute('aria-hidden', 'true');
    flow.appendChild(line);
    dots.forEach((d) => { if (getComputedStyle(d).position === 'static') d.style.position = 'relative'; });
  }

  let queued = false;
  const paint = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
    if (!line) return;
    const box = flow.getBoundingClientRect();
    const first = dots[0].getBoundingClientRect();
    const last = dots[dots.length - 1].getBoundingClientRect();
    const mark = innerHeight * 0.62;
    const top = first.top + first.height / 2;
    line.style.left = (first.left + first.width / 2 - box.left) + 'px';
    line.style.top = (top - box.top) + 'px';
    line.style.height = Math.max(0, Math.min(mark - top, last.top + last.height / 2 - top)) + 'px';
    dots.forEach((d) => d.classList.toggle('hm-on', d.getBoundingClientRect().top < mark));
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  paint();
})();
