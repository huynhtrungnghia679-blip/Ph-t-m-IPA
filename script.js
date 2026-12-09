const tatca = document.getElementById("tatca");
const nguyenam = document.getElementById("nguyenam");
const nguyenamdai = document.getElementById("nguyenamdai");
const nguyenamngan = document.getElementById("nguyenamngan");
const nguyenamdoi = document.getElementById("nguyenamdoi");
const phuam = document.getElementById("phuam");
const phuamrung = document.getElementById("phuamrung");
const phuamkhongrung = document.getElementById("phuamkhongrung");
const nguyenamphuam = document.querySelector(".nguyenamphuam")
const nguyenamA = document.querySelector(".nguyenamA");
const phuamB = document.querySelector(".phuamB");
const nhomA = document.querySelector(".A");
const nhomAA = document.querySelector(".AA");
const nhomAAA = document.querySelector(".AAA");
const nhomB = document.querySelector(".B");
const nhomBB = document.querySelector(".BB");

    tatca.onclick = function () {
        nguyenamphuam.style.setProperty("display", "block", "important");
    };
nguyenam.onclick = function () {
    nguyenamA.style.setProperty("display", "block", "important");
    phuamB.style.setProperty("display", "none", "important");
};
