document.addEventListener("DOMContentLoaded", () => {
  const buttons = {
    tatca: document.getElementById("tatca"),
    nguyenam: document.getElementById("nguyenam"),
    nguyenamdai: document.getElementById("nguyenamdai"),
    nguyenamngan: document.getElementById("nguyenamngan"),
    nguyenamdoi: document.getElementById("nguyenamdoi"),
    phuam: document.getElementById("phuam"),
    phuamrung: document.getElementById("phuamrung"),
    phuamkhongrung: document.getElementById("phuamkhongrung"),
  };

  const parts = {
    h3Nguyenam: document.getElementById("h3-nguyenam"),
    nguyenam: document.querySelector(".nguyenam"),
    h3A: document.getElementById("h3-A"),
    A: document.querySelector(".A"),
    h3AA: document.getElementById("h3-AA"),
    AA: document.querySelector(".AA"),
    h3AAA: document.getElementById("h3-AAA"),
    AAA: document.querySelector(".AAA"),
    phuamB: document.querySelector(".phuamB"),
    h3B: document.getElementById("h3-B"),
    B: document.querySelector(".B"),
    h3BB: document.getElementById("h3-BB"),
    BB: document.querySelector(".BB"),
  };

  const allParts = Object.values(parts).filter(Boolean);

  function showOnly(elementsToShow) {
    allParts.forEach((el) => {
      el.style.display = "none";
    });

    elementsToShow.filter(Boolean).forEach((el) => {
      el.style.display = "block";
    });
  }

  buttons.tatca?.addEventListener("click", () => {
    showOnly(allParts);
  });

  buttons.nguyenam?.addEventListener("click", () => {
    showOnly([
      parts.h3Nguyenam,
      parts.nguyenam,
      parts.h3A,
      parts.A,
      parts.h3AA,
      parts.AA,
      parts.h3AAA,
      parts.AAA,
    ]);
  });

  buttons.nguyenamdai?.addEventListener("click", () => {
    showOnly([parts.h3Nguyenam, parts.nguyenam, parts.h3A, parts.A]);
  });

  buttons.nguyenamngan?.addEventListener("click", () => {
    showOnly([parts.h3Nguyenam, parts.nguyenam, parts.h3AA, parts.AA]);
  });

  buttons.nguyenamdoi?.addEventListener("click", () => {
    showOnly([parts.h3Nguyenam, parts.nguyenam, parts.h3AAA, parts.AAA]);
  });

  buttons.phuam?.addEventListener("click", () => {
    showOnly([parts.phuamB, parts.h3B, parts.B, parts.h3BB, parts.BB]);
  });

  buttons.phuamrung?.addEventListener("click", () => {
    showOnly([parts.phuamB, parts.h3BB, parts.BB]);
  });

  buttons.phuamkhongrung?.addEventListener("click", () => {
    showOnly([parts.phuamB, parts.h3B, parts.B]);
  });
});
