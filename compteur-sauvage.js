(() => {
  const readings = document.querySelectorAll('#comptoir #sauvageReading, #homeSauvageReading');
  if (!readings.length) return;

  const initial = 4875;
  const pacePerSecond = 0.00016240478484740858;
  const startedAt = Date.parse('2026-11-28T11:14:20+01:00');
  const format = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4
  });

  function update() {
    const elapsed = Math.max(0, (Date.now() - startedAt) / 1000);
    const value = format.format(initial + elapsed * pacePerSecond);
    readings.forEach(reading => {
      reading.value = value;
      reading.textContent = value;
    });
  }

  update();
  window.setInterval(update, 1000);
})();
