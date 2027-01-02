(() => {
  const board = document.getElementById('ttt-board');
  if (!board) return;
  const $ = id => document.getElementById(id);
  const L = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const X = '<svg viewBox="0 0 100 100" class="x"><path pathLength="1" d="M15 15L85 85"/><path pathLength="1" d="M85 15L15 85"/></svg>';
  const O = '<svg viewBox="0 0 100 100" class="o"><circle pathLength="1" cx="50" cy="50" r="39"/></svg>';
  const score = { x: 0, o: 0, d: 0 };
  let b, turn, over, timer;
  const cells = [...Array(9)].map((_, i) => {
    const c = document.createElement('button');
    c.type = 'button';
    c.addEventListener('click', () => { if (!over && !b[i] && turn === 'x') move(i); });
    board.append(c);
    return c;
  });
  const win = s => L.find(l => l.every(i => b[i] === s));
  const say = t => { $('ttt-msg').textContent = t; };
  function start() {
    clearTimeout(timer);
    b = Array(9).fill(''); turn = 'x'; over = false;
    cells.forEach((c, i) => { c.innerHTML = ''; c.setAttribute('aria-label', `Square ${i + 1}, empty`); });
    const line = board.querySelector('.win');
    if (line) line.remove();
    say('Your turn');
  }
  function move(i) {
    b[i] = turn;
    cells[i].innerHTML = turn === 'x' ? X : O;
    cells[i].setAttribute('aria-label', `Square ${i + 1}, ${turn}`);
    const l = win(turn);
    if (l) {
      over = true; score[turn]++;
      say(turn === 'x' ? 'You win! 🎉' : 'I win. Try again!');
      const p = i => [(i % 3) * 33.33 + 16.66, Math.floor(i / 3) * 33.33 + 16.66];
      board.insertAdjacentHTML('beforeend', `<svg class="win" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M${p(l[0])}L${p(l[2])}"/></svg>`);
    } else if (b.every(Boolean)) {
      over = true; score.d++; say('Draw. Well played!');
    } else {
      turn = turn === 'x' ? 'o' : 'x';
      say(turn === 'x' ? 'Your turn' : 'My turn…');
      if (turn === 'o') timer = setTimeout(() => move(best('o')[1]), 500);
    }
    $('ttt-x').textContent = score.x; $('ttt-o').textContent = score.o; $('ttt-d').textContent = score.d;
  }
  // Minimax: [score, square] for the side about to move
  function best(s) {
    const other = s === 'x' ? 'o' : 'x';
    if (win(other)) return [-1 - b.filter(v => !v).length];
    if (b.every(Boolean)) return [0];
    let top = [-99];
    b.forEach((v, i) => {
      if (v) return;
      b[i] = s;
      const n = -best(other)[0];
      b[i] = '';
      if (n > top[0]) top = [n, i];
    });
    return top;
  }
  $('ttt-again').addEventListener('click', start);
  start();
})();
