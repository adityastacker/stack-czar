document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-number-counter]').forEach(el => {
    const target = parseFloat(el.getAttribute('data-number'));

    const od = new Odometer({
      el: el,
      value: 0,
      format: target % 1 !== 0 ? '(,ddd).d' : '(,ddd)',
      duration: 2000,
    });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => od.update(target),
    });
  });
});
