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

  const bufferSize = Math.floor(ctx.sampleRate * 0.02);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1600, now);
  filter.Q.setValueAtTime(1.8, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.9, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);

  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.025);

  oscGain.gain.setValueAtTime(0.5, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.025);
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
function locAm(idNut) {
  const ds = MAP_NUT[idNut];
  document.querySelectorAll("audio").forEach(audio => {
    const file = audio.getAttribute("src");
    const hien = !ds || ds.includes(file);
    const kieu = hien ? "" : "none";

    const br = audio.previousElementSibling;
    const span2 = br ? br.previousElementSibling : null;
    const span1 = span2 ? span2.previousElementSibling : null;

    audio.style.display = kieu;
    if (br) br.style.display = kieu;
    if (span2) span2.style.display = kieu;
    if (span1) span1.style.display = kieu;
  });
}

document.querySelectorAll("button").forEach(nut => {
  nut.addEventListener("pointerdown", keuCach);
  if (nut.id && Object.prototype.hasOwnProperty.call(MAP_NUT, nut.id)) {
    nut.addEventListener("click", () => locAm(nut.id));
  }
});
