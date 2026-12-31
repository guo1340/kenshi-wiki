(() => {
  const panel = document.getElementById('polearm-panel');
  if (!panel) return;
  const inputs = [...panel.querySelectorAll('input[type="number"]')];
  const message = panel.querySelector('[role="status"]');
  const list = panel.querySelector('.pc-list');
  const scene = panel.querySelector('select');
  const signed = n => (n > 0 ? '+' : '') + n;

  function update() {
    const invalid = inputs.find(input => !input.validity.valid);
    for (const input of inputs) input.setAttribute('aria-invalid', String(!input.validity.valid));
    if (invalid) {
      list.hidden = true;
      message.textContent = 'Enter a whole number from ' + invalid.min + ' to ' +
        invalid.max + ' for ' + invalid.labels[0].textContent.trim() + '.';
      return;
    }

    const [attack, defence, target] = inputs.map(input => input.valueAsNumber);
    const indoors = scene.value === 'inside';
    const rows = [...list.querySelectorAll('li')];
    const viable = [];
    let best = -Infinity;
    let gap = Infinity;
    for (const row of rows) {
      // Only these five class-table rows have zero outdoor defence adjustment.
      const penalty = indoors ? Number(row.dataset.penalty) : 0;
      const bonus = Number(row.dataset.bonus) - penalty;
      const score = attack + bonus;
      const guard = defence - penalty;
      const difference = guard - target;
      row.querySelector('.pc-atk').textContent = score;
      row.querySelector('.pc-def').textContent = guard;
      row.querySelector('.pc-offset').textContent = 'Attack ' + signed(bonus) + ' · Defence ' + signed(-penalty);
      row.querySelector('.pc-margin').textContent = difference < 0 ? -difference + ' short' :
        difference > 0 ? difference + ' above' : 'On target';
      row.classList.toggle('pc-short', difference < 0);
      if (difference >= 0) {
        if (score > best) {
          viable.length = 0;
          best = score;
        }
        if (score === best) viable.push(row.querySelector('strong').textContent);
      }
      gap = Math.min(gap, -difference);
    }
    list.hidden = false;
    const place = indoors ? 'Indoors' : 'Outdoors';
    message.textContent = viable.length ?
      place + ', ' + viable.join(' and ') + (viable.length === 1 ? ' has' : ' have') +
        ' the highest attack (' + best + ') among weapons with at least ' + target + ' defence.' :
      place + ', none reach ' + target + ' defence. Add at least ' + gap +
        (gap === 1 ? ' point' : ' points') + ' to starting defence for at least one weapon to qualify.';
  }

  panel.addEventListener('input', update);
  scene.addEventListener('change', update);
  panel.querySelector('button').addEventListener('click', () => {
    for (const input of inputs) input.value = input.defaultValue;
    scene.value = 'inside';
    update();
  });
  update();
  panel.hidden = false;
})();
