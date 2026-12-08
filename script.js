const tatca = document.getElementById("tatca");
const nguyenam = document.getElementById("nguyenam");
const nguyenamdai = document.getElementById("nguyenamdai");
const nguyenamngan = document.getElementById("nguyenamngan");
const nguyenamdoi = document.getElementById("nguyenamdoi");
const phuam = document.getElementById("phuam");
const phuamrung = document.getElementById("phuamrung");
const phuamkhongrung = document.getElementById("phuamkhongrung");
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

phuamrung.addEventListener("click", () => {
  nguyenAmA.style.display = "none";
  phuAmB.style.display = "none";
  nhomA.style.display = "none";
  nhomAA.style.display = "none";
  nhomAAA.style.display = "none";
  nhomB.style.display = "none";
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


