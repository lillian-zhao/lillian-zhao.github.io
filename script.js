window.addEventListener('DOMContentLoaded', () => {
  // Lenis smooth scrolling initialization
  const lenis = new Lenis();

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Intersection Observer: fade-in rows and trigger .line animation
  const rows = document.querySelectorAll('.row');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  rows.forEach(row => observer.observe(row));
});
