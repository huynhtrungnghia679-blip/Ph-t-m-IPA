const tatca = document.getElementById("tatca");
const nguyenam = document.getElementById("nguyenam");
const nguyenamdai = document.getElementById("nguyenamdai");
const nguyenamngan = document.getElementById("nguyenamngan");
const nguyenamdoi = document.getElementById("nguyenamdoi");
const phuam = document.getElementById("phuam");
const phuamrung = document.getElementById("phuamrung");
const phuamkhongrung = document.getElementById("phuamkhongrung");
const nguyenamphuam = document.querySelector(".nguyenamphuam")
const nguyenAmA = document.querySelector(".nguyenam-A");
const phuAmB = document.querySelector(".phuam-B");
const nhomA = document.querySelector(".A");
const nhomAA = document.querySelector(".AA");
const nhomAAA = document.querySelector(".AAA");
const nhomB = document.querySelector(".B");
const nhomBB = document.querySelector(".BB");


tatca.addEventListener("click", () => {
  nguyenAmA.style.display = "block";
  phuAmB.style.display = "block";
  nhomA.style.display = "block";
  nhomAA.style.display = "block";
  nhomAAA.style.display = "block";
  nhomB.style.display = "block";
  nhomBB.style.display = "block";
});

nguyenam.addEventListener("click", () => {
  nguyenAmA.style.display = "block";
  phuAmB.style.display = "none";
  nhomA.style.display = "block";
  nhomAA.style.display = "block";
  nhomAAA.style.display = "block";
  nhomB.style.display = "none";
  nhomBB.style.display = "none";
});

nguyenamdai.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "block";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "none";
  nhomB.style.display = "none";
  nhomBB.style.display = "none";
});

nguyenamngan.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "none";
  nhomAA.style.display = "block";
  nhomAAA.style.display = "none";
  nhomB.style.display = "none";
  nhomBB.style.display = "none";
});

nguyenandoi.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "none";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "block";
  nhomB.style.display = "none";
  nhomBB.style.display = "none";
});

phuam.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "block";
  nhomA.style.display = "none";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "none";
  nhomB.style.display = "block";
  nhomBB.style.display = "block";
});

phuamkhongrung.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "none";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "none";
  nhomB.style.display = "block";
  nhomBB.style.display = "none";
});

phuamrung.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "none";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "none";
  nhomB.style.display = "none";
  nhomBB.style.display = "block";
});

const boAmThanhCuoiTrang = (() => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  let boDemTach = null;

  function motTiengTach(caoDo = 1100, amLuong = 0.2) {
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const thoiGian = ctx.currentTime;

    osc.type = "square";
    osc.frequency.setValueAtTime(caoDo, thoiGian);
    osc.frequency.exponentialRampToValueAtTime(220, thoiGian + 0.025);

    gain.gain.setValueAtTime(amLuong, thoiGian);
    gain.gain.exponentialRampToValueAtTime(0.001, thoiGian + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(thoiGian);
    osc.stop(thoiGian + 0.025);
  }

  function tachTachTach(soLan = 3, khoangCachMs = 140) {
    dung();
    let daPhat = 0;

    motTiengTach(1250, 0.2);
    daPhat = 1;

    if (soLan <= 1) return;

    boDemTach = setInterval(() => {
      motTiengTach(daPhat % 2 === 1 ? 1050 : 1250, 0.2);
      daPhat++;
      if (daPhat >= soLan) {
        dung();
      }
    }, khoangCachMs);
  }

  function dung() {
    if (boDemTach !== null) {
      clearInterval(boDemTach);
      boDemTach = null;
    }
  }

  return { motTiengTach, tachTachTach, dung };
})();

