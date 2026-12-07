// The decision, as in Duty Radar (js/story.js): approving the merge or the register lookup cuts one reporting
// duty, keeping both cuts none, and the bar says in Duty Radar's words what went into the dossier. The chosen
// button stays pressed and shows its check; Vici.figure() moves the key figure and draws its mark.
const choices = {
  merge: { cut: '1', said: 'Approved: merge the trade and production reports. Nothing is sent.' },
  register: { cut: '1', said: "Approved: take the trade report's data from the register. Nothing is sent." },
  keep: { cut: '0', said: 'Decided: keep the trade and production reports. Nothing is sent.' }
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-decide]');
  const choice = button && choices[button.getAttribute('data-decide')];
  if (!choice || !window.Vici) return;
  for (const other of document.querySelectorAll('[data-decide]')) other.setAttribute('aria-pressed', String(other === button));
  document.getElementById('turn-ask').textContent = choice.said;
  window.Vici.figure('kpi-cut', choice.cut, { mark: choice.cut !== '0' });
});
