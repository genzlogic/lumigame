// The small puzzle at the top of the home page: a real 4x4 level from Lumi.
{
  const start = [...'0100002001000000'].map(Number);
  const signs = [[0, 4, true], [6, 7, false]]; // cell, cell, must match
  const names = ['empty', 'fire', 'ice'];
  const board = document.getElementById('board');
  const say = document.getElementById('say');
  const tiles = [...board.querySelectorAll('.tile')];
  const intro = say.textContent;
  let cells = [...start];

  const lines = [];
  for (let i = 0; i < 4; i++) {
    lines.push([0, 1, 2, 3].map(j => i * 4 + j), [0, 1, 2, 3].map(j => j * 4 + i));
  }

  // The first broken rule in words, or an empty string.
  function broken() {
    for (const line of lines) {
      const v = line.map(i => cells[i]);
      if (v[1] && v[1] === v[2] && (v[0] === v[1] || v[3] === v[1])) return `Three ${names[v[1]]} tiles in a row. Only two may touch.`;
      for (const s of [1, 2]) if (v.filter(x => x === s).length > 2) return `Too many ${names[s]} tiles in one line. It needs two of each.`;
    }
    for (const [a, b, same] of signs) {
      if (cells[a] && cells[b] && (cells[a] === cells[b]) !== same) return same ? 'The = sign means those two cells must match.' : 'The × sign means those two cells must differ.';
    }
    return '';
  }

  function draw(i) {
    const v = cells[i];
    tiles[i].dataset.v = v;
    tiles[i].innerHTML = v ? `<svg class="i" aria-hidden="true"><use href="#s${v}"/></svg>` : '';
    tiles[i].setAttribute('aria-label', `Row ${(i >> 2) + 1}, column ${i % 4 + 1}, ${names[v]}${start[i] ? ', fixed' : ''}`);
  }

  function update() {
    const problem = broken();
    const won = !problem && !cells.includes(0);
    board.classList.toggle('won', won);
    say.textContent = problem || (won ? 'Solved! There are 2,150 more in Lumi.' : intro);
  }

  tiles.forEach((tile, i) => tile.addEventListener('click', () => {
    if (start[i]) return;
    cells[i] = (cells[i] + 1) % 3;
    draw(i);
    tile.classList.remove('pop');
    void tile.offsetWidth;
    tile.classList.add('pop');
    update();
  }));
  document.getElementById('reset').addEventListener('click', () => {
    cells = [...start];
    tiles.forEach((_, i) => draw(i));
    update();
  });
}
