(() => {
  const section = document.querySelector('.numbers');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!section || motion.matches || !('IntersectionObserver' in window)) return;
  const counts = Array.from(section.querySelectorAll('.count'));
  const format = new Intl.NumberFormat('en-CA');
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    function draw(now) {
      const t = motion.matches ? 1 : Math.min(1, Math.max(0, (now-start)/1400));
      counts.forEach(node => {
        const value = Math.floor(Number(node.dataset.value)*(1-(1-t)**3));
        node.textContent = format.format(value)+'+';
      });
      if (t < 1) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }, {threshold:0.1});
  observer.observe(section);
})();
