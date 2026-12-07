const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function layAudioCtx() {
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

document.addEventListener("pointerdown", layAudioCtx, { once: true });

function keuCach() {
  const ctx = layAudioCtx();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(2800, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.008);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.25, now + 0.001);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.01);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.01);
}

const NHOM = {
  nguyenamdai: [
    "mot.mp3", "hai.mp3", "ba.mp3", "bon.mp3", "nam.mp3"
  ],
  nguyenamngan: [
    "sau.mp3", "bay.mp3", "tam.mp3", "chin.mp3", "muoi.mp3", "muoi-mot.mp3", "muoi-hai.mp3"
  ],
  nguyenamdoi: [
    "muoi-ba.mp3", "muoi-bon.mp3", "muoi-lam.mp3", "muoi-sau.mp3",
    "muoi-bay.mp3", "muoi-tam.mp3", "muoi-chin.mp3", "hai-muoi.mp3"
  ],
  phuamkhongrung: [
    "hai-mot.mp3", "hai-hai.mp3", "hai-ba.mp3", "hai-bon.mp3", "hai-lam.mp3",
    "hai-sau.mp3", "hai-bay.mp3", "hai-tam.mp3", "hai-chin.mp3"
  ],
  phuamrung: [
    "ba-muoi.mp3", "ba-mot.mp3", "ba-hai.mp3", "ba-ba.mp3", "ba-bon.mp3",
    "ba-lam.mp3", "ba-sau.mp3", "ba-bay.mp3", "ba-tam.mp3", "ba-chin.mp3",
    "bon-muoi.mp3", "bon-mot.mp3", "bon-hai.mp3", "bon-ba.mp3", "bon-bon.mp3"
  ]
};

const MAP_NUT = {
  tatca: null,
  nguynam: [...NHOM.nguyenamdai, ...NHOM.nguyenamngan, ...NHOM.nguyenamdoi],
  nguyenamdai: NHOM.nguyenamdai,
  nguyenamngan: NHOM.nguyenamngan,
  nguyenamdoi: NHOM.nguyenamdoi,
  phuam: [...NHOM.phuamkhongrung, ...NHOM.phuamrung],
  phuamkhongrung: NHOM.phuamkhongrung,
  phuamrung: NHOM.phuamrung
};

const dsDivAm = document.querySelectorAll("body > div")[1];

function locAm(idNut) {
  const ds = MAP_NUT[idNut];
  if (!dsDivAm) return;

  const nodes = Array.from(dsDivAm.children);
  let cumHienTai = [];
  let tieuDeNho = null;
  let tieuDeLon = null;

  function xuLyCum() {
    if (!cumHienTai.length) return;
    const audio = cumHienTai.find(el => el.tagName === "AUDIO");
    const file = audio ? audio.getAttribute("src") : "";
    const hien = !ds || ds.includes(file);
    const kieu = hien ? "" : "none";

    cumHienTai.forEach(el => {
      el.style.display = kieu;
    });

    if (hien) {
      if (tieuDeNho) tieuDeNho.style.display = "";
      if (tieuDeLon) tieuDeLon.style.display = "";
    }
  }

  nodes.forEach(el => {
    if (el.tagName === "H3") {
      xuLyCum();
      cumHienTai = [];
      const chu = el.textContent.trim();
      if (chu === "NGUYÊN ÂM" || chu === "PHỤ ÂM") {
        tieuDeLon = el;
        tieuDeNho = null;
      } else {
        tieuDeNho = el;
      }
      el.style.display = "none";
      return;
    }

    cumHienTai.push(el);
    if (el.tagName === "AUDIO") {
      xuLyCum();
      cumHienTai = [];
    }
  });

  xuLyCum();
  if (!ds) {
    dsDivAm.querySelectorAll("h3").forEach(h => (h.style.display = ""));
  }
}

document.querySelectorAll("button").forEach(nut => {
  nut.addEventListener("pointerdown", keuCach);
  if (nut.id && Object.prototype.hasOwnProperty.call(MAP_NUT, nut.id)) {
    nut.addEventListener("click", () => locAm(nut.id));
  }
});
