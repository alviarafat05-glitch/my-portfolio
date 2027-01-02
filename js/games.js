// Games section: one tab per <div class="game" data-name="…"> panel.
// To add a game: add a panel in #games and load its script. The tab appears by itself.
(() => {
  const tabs = document.getElementById('game-tabs');
  if (!tabs) return;
  const games = [...document.querySelectorAll('#games .game')];
  const show = n => games.forEach((g, i) => {
    g.hidden = i !== n;
    tabs.children[i].setAttribute('aria-pressed', i === n);
  });
  games.forEach((g, i) => {
    const t = document.createElement('button');
    t.type = 'button';
    t.textContent = g.dataset.name;
    t.addEventListener('click', () => show(i));
    tabs.append(t);
  });
  show(0);
})();
