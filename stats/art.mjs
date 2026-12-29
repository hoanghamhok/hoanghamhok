// Shared two-pixel grid for the lettering, skyline and item sprites.
const palette = {
  k: "10182a",
  n: "253852",
  s: "425977",
  z: "7d9bbe",
  c: "5fb4ed",
  l: "a3e2ff",
  y: "ffcd72",
  w: "fff3c2",
  o: "f69851",
  m: "bd563d",
  r: "fa736b",
  f: "ce4852",
  b: "377ab6",
  p: "bfabfc",
  d: "8869d1",
  t: "70e7c0",
  j: "39a7a4",
  g: "278480",
  v: "f0f6fb",
  h: "fd96ae",
};
const glyphs = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  G: [14, 17, 16, 23, 17, 17, 14],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [31, 4, 4, 4, 4, 4, 31],
  L: [16, 16, 16, 16, 16, 16, 31],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
};
function bitmap(rows) {
  const paths = new Map();
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const key = row[x],
        first = x;
      while (row[x] === key) x++;
      if (key === ".") continue;
      const w = x - first;
      paths.set(key, (paths.get(key) || "") + "M" + first + " " + y + "h" + w + "v1h-" + w + "Z");
    }
  });
  return [...paths]
    .map(([key, path]) => '<path fill="#' + (palette[key] ?? key) + '" d="' + path + '"/>')
    .join("\n");
}

const sprites = {
  trophy: [
    "...yyyyyyyyyy...",
    ".yyywwyyyyyyyyo.",
    ".y.ywyyyyyyyo.o.",
    ".y.ywywyyyyyo.o.",
    ".o.yyyywyyyyo.o.",
    ".oyoyyyyyyyooyo.",
    "...ooyyyyyooy...",
    "....ooyyyyoo....",
    ".....oooooo.....",
    ".......yy.......",
    "......oyyo......",
    ".....yyyyyy.....",
    "....mmmmmmmm....",
    "...oyywwwwyyo...",
    "...mmmmmmmmmm...",
  ],
  computer: [
    ".llllllllllllll.",
    "lvvvvvvvvvvvvvvl",
    "lvkkkkkkkkkkkkvz",
    "lvkktkkkkkkkkkvz",
    "lvkkktkkkkkkkkvz",
    "lvkkkktkkkkkkkvz",
    "lvkkktkkkkkkkkvz",
    "lvkktkkkttttkkvz",
    "lvkkkkkkkkkkkkvz",
    "lvvvvvvvvvvvvvvz",
    "lzzzzzzzzzzkktzz",
    ".ssssssssssssss.",
    "......szzs......",
    ".....szzzzs.....",
    "...zvvvvvvvvz...",
  ],
  repos: [
    ".yyyyyy......",
    ".ywwwyyyoyyy.",
    ".yoooooooooo.",
    ".ooooooooyyo.",
    ".ooyyyyyyyyyy",
    ".oywwwwwwwwyy",
    ".oyyyyyyyyyyo",
    ".oyyyyyyyyyyo",
    ".oyyyyyyyyyyo",
    ".yyyyyyyyyyoo",
    ".ooooooooooo.",
  ],
  commits: [
    ".............",
    ".....ttt.....",
    "....ttttt....",
    "...tt...tt...",
    ".tttt...tttt.",
    "ttttt...ttttt",
    "...jt...tj...",
    "...jtttttj...",
    "....jjttj....",
    ".....jjj.....",
    ".............",
  ],
  pullRequests: [
    ".ppp....p....",
    "p...p..pp....",
    "p...p.pppppp.",
    ".ppp...pp..pp",
    "..p.....p..pp",
    "..p........pp",
    "..p........pp",
    ".ppp......ppp",
    "p...p....p..p",
    "p...p....p..p",
    ".ppp......pp.",
  ],
  releases: [
    ".........vrr.",
    ".......vvvrr.",
    "......vvvvr..",
    ".....vccvvv..",
    "..rrvwbbvv...",
    ".rfvvwwvv....",
    "..fffvvvf....",
    "....fffrr....",
    "..yy..fr.....",
    ".oy..r.......",
    "oo...........",
  ],
  stars: [
    "......w......",
    ".....wyw.....",
    ".....wyw.....",
    "....wyyyy....",
    ".wwwyyyyyyww.",
    "..yyyyyyyyy..",
    "...yyyyyyo...",
    "...yyyyyyo...",
    "..oyyyoyyyo..",
    "..oyoo.ooyo..",
    "..oo.....oo..",
  ],
};

export function icon(name, x, y, size = 2) {
  return (
    '<g transform="translate(' + x + " " + y + ") scale(" + size + ')">' + bitmap(sprites[name]) + "</g>"
  );
}

export function title(text, x, y) {
  const rows = Array.from({ length: 7 }, (_, j) =>
    [...text]
      .map((ch) =>
        ch === " "
          ? "..."
          : glyphs[ch][j].toString(2).padStart(5, "0").replaceAll("1", "v").replaceAll("0", "."),
      )
      .join("."),
  );
  return '<g transform="translate(' + x + " " + y + ') scale(2.5)">' + bitmap(rows) + "</g>";
}

export function panorama(theme) {
  const night = theme === "stats";
  const paint = night
    ? ["19243e", "222e50", "3e456f", "82608b", "cd7e83", "ffa776", "744f70", "383759", "1c2540", "ffe49e"]
    : ["162a42", "203854", "28516c", "32748c", "48a39a", "8ce3bd", "2e6077", "17435a", "13283e", "abf0d0"];
  const grid = Array.from({ length: 32 }, () => Array(198).fill(paint[0]));
  function rect(f, x, y, w = 1, h = 1) {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        if (i >= 0 && i < 198 && j >= 0 && j < 32) grid[j][i] = paint[f] ?? f;
      }
  }
  let seed = night ? 349 : 130;
  function rnd(limit) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((limit * seed) / 2147483647);
  }
  // The sky darkens toward the lettering on the left.
  for (let i = 1; i <= 5; i++) {
    const x = 91 + i * 7;
    const y = i * 4 - 2;
    rect(i, x, y, 198 - x, 32 - y);
    for (let j = 0; j < 8; j++) rect(i, x - 17 + rnd(64), y + rnd(4), 5 + rnd(20));
    for (let j = 0; j < 8; j++) rect(i - 1, x - 13 + rnd(30), y + rnd(8), 3 + rnd(15));
  }
  for (let x = 89; x <= 129; x++)
    for (let y = 0; y < 32; y++) {
      if (x < 100 || (y % 2 === x % 2 && x < 114) || x < 103 + ((y / 4) | 0)) rect(0, x, y);
    }
  for (let i = 0; i < 25; i++) rect(i % 4 ? 2 : 3, rnd(103), rnd(2) ? 4 + rnd(5) : 23 + rnd(6));
  for (const [x, y] of [
    [16, 5],
    [36, 27],
    [96, 6],
    [116, 11],
    [136, 6],
    [179, 4],
    [192, 11],
  ]) {
    rect(3, x, y - 1, 1, 3);
    rect(3, x - 1, y, 3);
    rect(9, x, y);
  }
  const moonX = night ? 160 : 167;
  for (let y = -6; y <= 6; y++)
    for (let x = -6; x <= 6; x++) {
      if (x * x + y * y <= 37 && (night || (x - 2) ** 2 + (y + 2) ** 2 > 26)) rect(9, moonX + x, 10 + y);
    }
  for (let j = 0; j < 14; j++) rect(3, 130 + rnd(66), 13 + rnd(4), 2 + rnd(10));
  if (night) {
    for (const [y, f] of [
      [19, 6],
      [24, 7],
      [30, 8],
    ]) {
      for (let x = 114 + rnd(16); x < 198; ) {
        const w = 3 + rnd(7),
          top = y - 3 + rnd(7);
        rect(f, x, top, w, 32 - top);
        if (rnd(3) === 0) rect(f, x + 2, top - 3, 1, 3);
        for (let j = top + 2; j < 30; j += 3)
          for (let k = x + 1; k < x + w - 1; k += 3) if (rnd(3)) rect(rnd(3) ? 3 : 9, k, j, rnd(2) + 1);
        x += w + 1;
      }
    }
    rect(8, 174, 10, 6, 23);
    rect(8, 175, 8, 4, 3);
    rect(8, 176, 4, 1, 5);
    rect("r", 176, 4);
    for (let y = 12; y < 28; y += 3) rect(5, 175, y, 1, 2);
  } else {
    for (let x = 114; x < 198; x++) {
      const crest = Math.round(20 + Math.sin(x / 6) * 4 + Math.sin(x / 2.3) * 2) + rnd(2);
      rect(6, x, crest, 1, 32 - crest);
      const near = Math.round(24 + Math.sin(x / 8) * 4 + Math.sin(x / 3)) + rnd(2);
      rect(7, x, near, 1, 32 - near);
    }
    // power lines and a little hillside train
    for (let x = 133; x < 198; x++)
      for (const offset of [0, 2]) {
        let y = x < 179 ? 8 + (x - 179) * -0.22 - (x - 133) * (x - 179) * 0.009 : 8 + (x - 179) * 0.5;
        rect(8, x, Math.floor(y) + offset);
      }
    rect(8, 179, 6, 2, 23);
    rect(8, 174, 8, 11);
    rect(8, 176, 10, 7);
    rect(8, 120, 28, 78, 4);
    for (let x = 137; x < 193; x += 18) {
      rect(8, x, 23, 17, 5);
      rect(4, x + 1, 23, 15);
      rect("r", x, 27, 17);
      for (let j = x + 1; j < x + 16; j += 3) rect(9, j, 25, 2);
    }
  }
  // Fade the left edge of the panorama so the last letters stay readable.
  const edge = night ? 121 : 129;
  for (let y = 0; y < 32; y++)
    for (let x = 98; x < edge + 9; x++) {
      const distance = x - edge + Math.floor(Math.abs(y - 16) / 3);
      if (distance < 0 || (distance < 7 && (x + y) % 2 === 0)) rect(0, x, y);
    }
  rect(8, 0, 31, 198);
  rect(8, 0, 29, edge + 4, 2);
  return '<g transform="scale(2)">' + bitmap(grid) + "</g>";
}
