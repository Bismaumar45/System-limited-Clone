const cards = document.querySelectorAll('.float-card');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
},{ threshold: 0.2 });
cards.forEach(c => io.observe(c));
  // Compact mode jab section thoda scroll ho jaye
  (function(){
    const section = document.querySelector('.services-split');
    const left = document.getElementById('servicesLeft');

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      // section top viewport me 120px se upar gaya to compact on
      const activate = rect.top < 120 && rect.bottom > 220;
      left.classList.toggle('compact', activate);
    };

    // run once + on scroll/resize
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  })();
