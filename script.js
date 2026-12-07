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

function chuanHoaChu(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

const NHOM_THEO_NUT = {
  tatca: ["nguyenamdai", "nguyenamngan", "nguyenamdoi", "phuamkhongrung", "phuamrung"],
  nguynam: ["nguyenamdai", "nguyenamngan", "nguyenamdoi"],
  nguyenamdai: ["nguyenamdai"],
  nguyenamngan: ["nguyenamngan"],
  nguyenamdoi: ["nguyenamdoi"],
  phuam: ["phuamkhongrung", "phuamrung"],
  phuamkhongrung: ["phuamkhongrung"],
  phuamrung: ["phuamrung"]
};

function nhanDienNhomCuaDiv(div) {
  const h3 = div.querySelector("h3");
  const chuTieuDe = chuanHoaChu(h3 ? h3.textContent : "");
  const chuClass = chuanHoaChu(div.className);
  const gop = chuTieuDe + " " + chuClass;

  if (gop.includes("nguyenamdai")) return "nguyenamdai";
  if (gop.includes("nguyenamngan")) return "nguyenamngan";
  if (gop.includes("nguyenamdoi")) return "nguyenamdoi";
  if (gop.includes("phuamkhongrung")) return "phuamkhongrung";
  if (gop.includes("phuamrung") || gop.includes("phujamrung")) return "phuamrung";
  return null;
}

function locAm(idNut) {
  const dsNhomHien = NHOM_THEO_NUT[idNut];
  if (!dsNhomHien) return;

  document.querySelectorAll("div").forEach(div => {
    const nhom = nhanDienNhomCuaDiv(div);
    if (!nhom) return;
    div.style.display = dsNhomHien.includes(nhom) ? "" : "none";
  });

  const coNguyenAm = dsNhomHien.some(n => n.startsWith("nguyenam"));
  const coPhuAm = dsNhomHien.some(n => n.startsWith("phuam"));

  document.querySelectorAll("h3").forEach(h3 => {
    const ten = chuanHoaChu(h3.textContent);
    if (ten === "nguyenam") {
      h3.style.display = coNguyenAm ? "" : "none";
    } else if (ten === "phuam") {
      h3.style.display = coPhuAm ? "" : "none";
    } else if (ten === "nguyenamdai") {
      h3.style.display = dsNhomHien.includes("nguyenamdai") ? "" : "none";
    } else if (ten === "nguyenamngan") {
      h3.style.display = dsNhomHien.includes("nguyenamngan") ? "" : "none";
    } else if (ten === "nguyenamdoi") {
      h3.style.display = dsNhomHien.includes("nguyenamdoi") ? "" : "none";
    } else if (ten === "phuamkhongrung") {
      h3.style.display = dsNhomHien.includes("phuamkhongrung") ? "" : "none";
    } else if (ten === "phuamrung" || ten === "phujamrung") {
      h3.style.display = dsNhomHien.includes("phuamrung") ? "" : "none";
    }
  });
}

document.querySelectorAll("button").forEach(nut => {
  nut.addEventListener("pointerdown", keuCach);
  if (nut.id && Object.prototype.hasOwnProperty.call(NHOM_THEO_NUT, nut.id)) {
    nut.addEventListener("click", () => locAm(nut.id));
  }
});
