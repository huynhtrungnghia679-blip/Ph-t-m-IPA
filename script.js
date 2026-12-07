const QUY_TAC_NHOM = {
  tatca: ["nguyên âm dài", "nguyên âm ngắn", "nguyên âm đôi", "phụ âm không rung", "phụ âm rung"],
  nguynam: ["nguyên âm dài", "nguyên âm ngắn", "nguyên âm đôi"],
  nguyenamdai: ["nguyên âm dài"],
  nguyenamngan: ["nguyên âm ngắn"],
  nguyenamdoi: ["nguyên âm đôi"],
  phuam: ["phụ âm không rung", "phụ âm rung"],
  phuamkhongrung: ["phụ âm không rung"],
  phuamrung: ["phụ âm rung"]
};

const TAT_CA_NHOM = [
  "nguyên âm dài",
  "nguyên âm ngắn",
  "nguyên âm đôi",
  "phụ âm không rung",
  "phụ âm rung"
];

function timTieuDeLon(tenChu) {
  return Array.from(document.querySelectorAll("h3")).find(
    (h3) => h3.textContent.trim().toUpperCase() === tenChu
  );
}

function chonPhan(maNut, coCuon = true) {
  const nhomHien = QUY_TAC_NHOM[maNut];
  if (!nhomHien) return;

  TAT_CA_NHOM.forEach((tenNhom) => {
    const bat = nhomHien.includes(tenNhom);
    document.querySelectorAll("div").forEach((div) => {
      if (div.classList.contains(tenNhom)) {
        div.style.display = bat ? "" : "none";
      }
    });
  });

  const h3NguyenAm = timTieuDeLon("NGUYÊN ÂM");
  const h3PhuAm = timTieuDeLon("PHỤ ÂM");
  const coNguyenAm = nhomHien.some((n) => n.startsWith("nguyên âm"));
  const coPhuAm = nhomHien.some((n) => n.startsWith("phụ âm"));

  if (h3NguyenAm) h3NguyenAm.style.display = coNguyenAm ? "" : "none";
  if (h3PhuAm) h3PhuAm.style.display = coPhuAm ? "" : "none";

  if (coCuon) {
    let mucTieu = null;
    if (maNut === "nguynam") {
      mucTieu = h3NguyenAm;
    } else if (maNut === "phuam") {
      mucTieu = h3PhuAm;
    } else if (maNut !== "tatca") {
      const nhomDau = nhomHien[0];
      mucTieu = Array.from(document.querySelectorAll("div")).find((div) =>
        div.classList.contains(nhomDau)
      );
    }

    if (mucTieu) {
      mucTieu.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

Object.keys(QUY_TAC_NHOM).forEach((maNut) => {
  const nut = document.getElementById(maNut);
  if (nut) {
    nut.addEventListener("click", () => chonPhan(maNut, true));
  }
});

document.querySelectorAll("audio").forEach((audioHienTai) => {
  audioHienTai.addEventListener("play", () => {
    document.querySelectorAll("audio").forEach((audioKhac) => {
      if (audioKhac !== audioHienTai) {
        audioKhac.pause();
      }
    });
  });
});

chonPhan("tatca", false);
