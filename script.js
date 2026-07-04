// Lights up each circuit-board "node" as its section scrolls into view,
// giving the trace rail the feel of current flowing down the page.
document.addEventListener('DOMContentLoaded', () => {
  const nodes = document.querySelectorAll('[data-node]');

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('lit'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('lit');
        }
      });
    },
    { threshold: 0.25, rootMargin: '0px 0px -10% 0px' }
  );

  nodes.forEach((node) => observer.observe(node));
});
