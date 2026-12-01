// Lima permainan: 3 nilai tempat + 2 permainan baru (Bangun Datar & Hitung Maks 100). Setiap ronde 5 soal.
const $ = (i) => document.getElementById(i);
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const NM = ["satuan", "puluhan", "ratusan"];
const TITLES = [
  "🐟 Warung Ikan",
  "🧱 Taman Balok",
  "🐶 Pos Anjing",
  "🔷 Taman Bentuk",
  "🧮 Kafe Hitung",
];

let g = 0, n = 0, ok = 0, ans = null, tgt = 0, cnt = [0, 0, 0], name = "", done = null, confetti = () => {};

export function startGame(kind, opts) {
  g = kind; n = 0; ok = 0;
  name = opts.name; done = opts.onDone; confetti = opts.confetti;
  $("gt").textContent = TITLES[g];
  next();
}

function next() {
  if (n >= 5) return fin();
  n++;
  dots();
  $("m").textContent = "";
  $("area").innerHTML = "";
  [q0, q1, q2, q3, q4][g]();
}
function dots() {
  let s = "";
  for (let i = 1; i <= 5; i++) s += i < n ? "🐟" : i === n ? "🐾" : "⚪";
  $("dots").textContent = s;
}
const say = (t) => ($("q").textContent = t);
function wrong(h) { $("m").textContent = "Coba lagi ya, " + name + "! " + h; }
function right() { ok++; confetti(8); $("m").textContent = "Yeay, benar! 🎉"; setTimeout(next, 900); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = R(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- Game 0: Warung Ikan ----------
function q0() {
  const v = String(R(100, 999)), p = R(0, 2);
  ans = p;
  say("Mana angka " + NM[2 - p] + "-nya? (" + n + "/5)");
  $("area").innerHTML = '<div class="row">' + [0, 1, 2].map((i) => `<button class="d" data-i="${i}">${v[i]}</button>`).join("") + "</div>";
  $("area").querySelectorAll("button").forEach((b) => (b.onclick = () => (+b.dataset.i === ans ? right() : wrong("Petunjuk: ratusan paling kiri, satuan paling kanan 👉"))));
}

// ---------- Game 1: Taman Balok ----------
function q1() {
  tgt = R(1, 6) * 100 + R(0, 9) * 10 + R(0, 9);
  cnt = [0, 0, 0];
  say("Buat angka " + tgt + " (" + n + "/5)");
  draw1();
}
function draw1() {
  const c = ["#e74c3c", "#3498db", "#f1c40f"];
  let h = '<div class="row">';
  for (let i = 2; i >= 0; i--) {
    let b = "";
    for (let j = 0; j < cnt[i]; j++) b += `<i class="blk" style="background:${c[i]}"></i>`;
    h += `<div class="pv"><div>${NM[i]}<br><small>(${[1, 10, 100][i]})</small></div><div class="col">${b}</div><div class="row tight"><button data-c="${i}" data-d="1">+</button><button data-c="${i}" data-d="-1">−</button></div></div>`;
  }
  h += `</div><p>Jumlah: <b>${cnt[0] + cnt[1] * 10 + cnt[2] * 100}</b></p><button id="chk">Sudah pas!</button>`;
  $("area").innerHTML = h;
  $("area").querySelectorAll("button[data-c]").forEach((b) => (b.onclick = () => { const i = +b.dataset.c; cnt[i] = Math.max(0, Math.min(9, cnt[i] + +b.dataset.d)); draw1(); }));
  $("chk").onclick = () => {
    const s = cnt[0] + cnt[1] * 10 + cnt[2] * 100;
    s === tgt ? right() : wrong(s < tgt ? "Masih kurang balok." : "Balok kebanyakan.");
  };
}

// ---------- Game 2: Pos Anjing ----------
function q2() {
  const a = R(100, 999);
  let b = Math.random() < 0.2 ? a : Math.random() < 0.5 ? R(100, 999) : a + (R(0, 1) ? R(1, 9) * 10 : -R(1, 9) * 10);
  if (b < 100 || b > 999) b = R(100, 999);
  ans = a > b ? ">" : a < b ? "<" : "=";
  say("Pilih tanda yang pas (" + n + "/5)");
  $("area").innerHTML = `<div class="big">${a} ❓ ${b}</div><div class="row">${["<", "=", ">"].map((s) => `<button class="d" data-s="${s}">${s === "<" ? "&lt;" : s === ">" ? "&gt;" : "="}</button>`).join("")}</div>`;
  $("area").querySelectorAll("button").forEach((x) => (x.onclick = () => (x.dataset.s === ans ? right() : wrong("Petunjuk: lihat ratusannya dulu!"))));
}

// ---------- Game 3: Taman Bentuk (Bangun Datar Kelas 1) ----------
const SHAPES = [
  {
    name: "Segitiga",
    svg: '<polygon points="60,12 12,106 108,106" fill="#ff9f43" stroke="#3b2a1a" stroke-width="5" stroke-linejoin="round"/>',
    examples: ["🍕 Potongan Pizza", "⛺ Tenda Kemah", "📐 Penggaris Segitiga", "⛰️ Gunung"],
    hint: "Punya 3 sisi dan 3 sudut lancip!",
  },
  {
    name: "Persegi",
    svg: '<rect x="20" y="20" width="80" height="80" rx="6" fill="#2ecc71" stroke="#3b2a1a" stroke-width="5"/>',
    examples: ["🎲 Dadu", "🍞 Roti Tawar", "♟️ Papan Catur", "🪟 Jendela Kotak"],
    hint: "Keempat sisinya sama panjang!",
  },
  {
    name: "Persegi Panjang",
    svg: '<rect x="10" y="32" width="100" height="56" rx="6" fill="#3498db" stroke="#3b2a1a" stroke-width="5"/>',
    examples: ["🚪 Pintu Rumah", "📘 Buku Tulis", "📺 Layar TV", "💵 Uang Kertas"],
    hint: "Punya 2 sisi panjang dan 2 sisi pendek!",
  },
  {
    name: "Lingkaran",
    svg: '<circle cx="60" cy="60" r="46" fill="#ff4d8d" stroke="#3b2a1a" stroke-width="5"/>',
    examples: ["🛞 Roda Sepeda", "⚽ Bola", "🕒 Jam Dinding Bulat", "🍩 Donat"],
    hint: "Bentuknya bulat penuh tanpa sudut!",
  },
];

function q3() {
  const s = SHAPES[R(0, SHAPES.length - 1)];
  const askExample = Math.random() < 0.5;
  const svgBox = `<svg width="116" height="116" viewBox="0 0 120 120" style="filter:drop-shadow(0 4px 0 rgba(0,0,0,.15))">${s.svg}</svg>`;

  if (!askExample) {
    // Tipe A: Tebak nama bangun datar
    ans = s.name;
    say("Apa nama bangun datar ini? (" + n + "/5)");
    const opts = shuffle(SHAPES.map((x) => x.name));
    $("area").innerHTML = `${svgBox}<div class="row" style="max-width:440px">${opts
      .map((o) => `<button style="font-size:18px;padding:12px 16px" data-v="${o}">${o}</button>`)
      .join("")}</div>`;
  } else {
    // Tipe B: Tebak contoh benda sehari-harinya
    const rightEx = s.examples[R(0, s.examples.length - 1)];
    ans = rightEx;
    say(`Benda mana yang berbentuk ${s.name}? (${n}/5)`);
    const wrongEx = shuffle(
      SHAPES.filter((x) => x.name !== s.name).map((x) => x.examples[R(0, x.examples.length - 1)]),
    ).slice(0, 3);
    const opts = shuffle([rightEx, ...wrongEx]);
    $("area").innerHTML = `${svgBox}<div class="row" style="max-width:460px">${opts
      .map((o) => `<button style="font-size:17px;padding:12px 14px" data-v="${o}">${o}</button>`)
      .join("")}</div>`;
  }

  $("area")
    .querySelectorAll("button")
    .forEach((b) => (b.onclick = () => (b.dataset.v === ans ? right() : wrong(s.hint))));
}

// ---------- Game 4: Kafe Hitung (Penjumlahan & Pengurangan Maks 100) ----------
function q4() {
  const isAdd = Math.random() < 0.5;
  let a, b, op;
  if (isAdd) {
    a = R(5, 85);
    b = R(1, 100 - a); // hasil dijamin <= 100
    ans = a + b;
    op = "+";
  } else {
    a = R(15, 100);
    b = R(1, a - 1); // hasil positif & <= 100
    ans = a - b;
    op = "−";
  }

  say("Berapa hasilnya? (" + n + "/5)");

  const choices = new Set([ans]);
  while (choices.size < 4) {
    const delta = [1, -1, 2, -2, 10, -10, 5, -5][R(0, 7)];
    const cand = ans + delta;
    if (cand >= 0 && cand <= 100) choices.add(cand);
  }
  const opts = shuffle([...choices]);

  $("area").innerHTML = `<div class="big" style="font-size:46px">${a} ${op} ${b} = ?</div><div class="row">${opts
    .map((v) => `<button class="d" style="font-size:36px;padding:10px 22px" data-v="${v}">${v}</button>`)
    .join("")}</div>`;

  $("area")
    .querySelectorAll("button")
    .forEach(
      (btn) =>
        (btn.onclick = () =>
          +btn.dataset.v === ans
            ? right()
            : wrong(isAdd ? "Coba hitung maju pelan-pelan!" : "Coba hitung mundur pelan-pelan!")),
    );
}

function fin() {
  confetti(30);
  say("Hebat, " + name + "! 🌟");
  $("dots").textContent = "";
  $("area").innerHTML = `<div class="big">🐱🐟</div><div>Kamu dapat <b>${ok}</b> ikan!</div><div class="row"><button id="again">Main lagi</button></div>`;
  $("again").onclick = () => startGame(g, { name, onDone: done, confetti });
  done?.(ok);
}
