document.addEventListener('DOMContentLoaded', () => {
  // Highlight the current page in the nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });

  // Workshop notice modal (only present on pages that include it)
  const modal = document.getElementById('workshopModal');
  if (modal) {
    setTimeout(() => modal.classList.add('show'), 600);
    document.getElementById('modalClose').addEventListener('click', () => {
      modal.classList.remove('show');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }
});
