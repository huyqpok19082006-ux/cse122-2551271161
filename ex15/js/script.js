const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhim = document.querySelector(".ban-phim");

let bieuThuc = "";
let vuaTinh = false;

function capNhatManHinh() {
  phepTinhEl.textContent = bieuThuc || " ";
}

function tinhBieuThuc(chuoi) {
  const daChuanHoa = chuoi
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-");
  if (!/^[0-9+\-*/%.() ]+$/.test(daChuanHoa)) {
    throw new Error("Bieu thuc khong hop le");
  }
  const ketQua = Function('"use strict"; return (' + daChuanHoa + ")")();
  if (typeof ketQua !== "number" || !isFinite(ketQua)) {
    throw new Error("Khong the tinh");
  }
  return parseFloat(ketQua.toPrecision(12));
}

function xuLyNut(giaTri) {
  if (giaTri === "C") {
    bieuThuc = "";
    vuaTinh = false;
    ketQuaEl.textContent = "0";
    capNhatManHinh();
    return;
  }

  if (giaTri === "=") {
    if (!bieuThuc) return;
    try {
      const ketQua = tinhBieuThuc(bieuThuc);
      ketQuaEl.textContent = ketQua;
      vuaTinh = true;
    } catch (e) {
      ketQuaEl.textContent = "Lỗi";
      vuaTinh = false;
    }
    return;
  }

  const laPhepTinh = ["+", "-", "×", "÷", "%"].includes(giaTri);
  if (vuaTinh) {
    if (laPhepTinh && ketQuaEl.textContent !== "Lỗi") {
      bieuThuc = ketQuaEl.textContent;
    } else {
      bieuThuc = "";
      ketQuaEl.textContent = "0";
    }
    vuaTinh = false;
  }

  bieuThuc += giaTri;
  capNhatManHinh();
}

banPhim.addEventListener("click", function (suKien) {
  const nut = suKien.target.closest(".nut");
  if (!nut) return;
  xuLyNut(nut.dataset.giaTri);
});

document.addEventListener("keydown", function (suKien) {
  const phim = suKien.key;
  if (/^[0-9.+\-()%]$/.test(phim)) {
    xuLyNut(phim);
  } else if (phim === "*") {
    xuLyNut("×");
  } else if (phim === "/") {
    suKien.preventDefault();
    xuLyNut("÷");
  } else if (phim === "Enter" || phim === "=") {
    suKien.preventDefault();
    xuLyNut("=");
  } else if (phim === "Escape" || phim.toLowerCase() === "c") {
    xuLyNut("C");
  } else if (phim === "Backspace") {
    if (vuaTinh) return;
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh();
  }
});