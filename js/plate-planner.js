(() => {
  const panel = document.getElementById('plate-controls');
  if (!panel) return;
  const inputs = [...panel.querySelectorAll('input')];
  const result = panel.querySelector('[role="status"]');
  const summary = result.querySelector('strong');
  const crew = result.querySelector('p');
  const detail = result.querySelector('ul');
  const count = n => n.toLocaleString('en-US');

  function calculate() {
    detail.replaceChildren();
    crew.textContent = '';
    const bad = inputs.find(input => !input.validity.valid);
    if (bad) {
      summary.textContent = bad.labels[0].textContent.trim() +
        ' requires a whole number from ' + bad.min + ' to ' + bad.max + '.';
      return;
    }
    const [target, made, carried, workers, open] = inputs.map(input => input.valueAsNumber);
    const moving = carried * workers;
    const output = Math.min(made, moving, open);
    const needed = Math.ceil(target / carried);
    const delta = needed - workers;
    const explain = message => {
      const line = document.createElement('li');
      line.textContent = message;
      detail.append(line);
    };
    summary.textContent = count(output) + ' plates can reach storage this shift. ' +
      (output >= target ? 'Target covered.' : 'Short by ' + count(target - output) + '.');
    crew.textContent = 'Haulers needed for the target: ' + count(needed) +
      (delta > 0 ? ' (add ' + count(delta) + ').' :
        delta < 0 ? ' (' + count(-delta) + ' above requirement).' : ' (exact crew).');
    if (made < target) explain('Find another ' + count(target - made) +
      ' plates of production. Check power and ore deliveries before expanding.');
    if (moving < target) explain('Current hauling capacity is ' + count(moving) +
      ' plates. Try a shorter run or extra hands.');
    if (open < target) explain('Free or add ' + count(target - open) + ' more plate spaces.');
    if (output >= target) explain('Spare capacity across the line is ' +
      count(output - target) + ' plates before a limit is reached.');
  }

  panel.addEventListener('input', calculate);
  panel.querySelector('button').addEventListener('click', () => {
    inputs.forEach(input => { input.value = input.defaultValue; });
    calculate();
  });
  calculate();
  panel.hidden = false;
})();
