
document.addEventListener('DOMContentLoaded', function () {
  const timeEl = document.getElementById('time-ms');

  function updateTime() {
    const now = Date.now();
    timeEl.textContent = String(now);
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Ensure keyboard focus is visible for interactive items
  const links = document.querySelectorAll('a');
  links.forEach(l => l.setAttribute('tabindex', '0'));
});
