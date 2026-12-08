⁴const tatca = document.getElementById("tatca");
const nguyenam = document.getElementById("nguyenam");
const nguyenamdai = document.getElementById("nguyenamdai");
const nguyenamngan = document.getElementById("nguyenamngan");
const nguyenamdoi = document.getElementById("nguyenamdoi");
const phuam = document.getElementById("phuam");
const phuamrung = document.getElementById("phuamrung");
const phuamkhongrung = document.getElementById("phuamkhongrung");
const noidung = document.querySelectorAll(".e");
const amthanh = document.querySelectorAll("audio");

tatca.addEventListener("click", () => {
  for (let i =0 ; i <44 ; i++) {
    .style.display = "block";
  }
});

nguyenam.addEventListener("click", () => {
  for (let i =0 ; i <20 ; i++) {
    .style.display = "block";
  }
  for (let i =21 ; i <44 ; i++) {
    .style.display = "none";
  }
});

nguyenamdai.addEventListener("click", () => {
  for (let i =0 ; i <5 ; i++) {
    .style.display = "block";
  }
  for (let i =6 ; i <44 ; i++) {
    .style.display = "none";
  }
});

nguyenamngan.addEventListener("click", () => {
  for (let i =0 ; i <5 ; i++) {
    .style.display = "none";
  }
  for (let i =6 ; i <13 ; i++) {
    .style.display = "block";
  }
  for (let i =14 ; i <44 ; i++) {
    .style.display = "none";
  }
});

nguyenamdoi.addEventListener("click", () => {
  for (let i =0 ; i <13 ; i++) {
    .style.display = "none";
  }
  for (let i =14 ; i <21 ; i++) {
    .style.display = "block";
  }
  for (let i =22 ; i <44 ; i++) {
    .style.display = "none";
  }
});

phuam.addEventListener("click", () => {
  for (let i =0 ; i <21 ; i++) {
    .style.display = "none";
  }
  for (let i =22 ; i <44 ; i++) {
    .style.display = "block";
  }
});

phuamrung.addEventListener("click", () => {
  for (let i =0 ; i <21 ; i++) {
    .style.display = "none";
  }
  for (let i =22 ; i <31 ; i++) {
    .style.display = "block";
  }
  for (let i =32 ; i <44 ; i++) {
    .style.display = "none";
  }
});

phuamkhongrung.addEventListener("click", () => {
  for (let i =0 ; i <31 ; i++) {
    .style.display = "none";
  }
  for (let i =32 ; i <44 ; i++) {
    .style.display = "block";
  }
});




