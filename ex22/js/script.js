const congTat = document.getElementById("cong-tat");
const trangThai = document.getElementById("trang-thai");

function capNhatGiaoDien() {
  const dangToi = document.body.classList.contains("toi");
  congTat.setAttribute("aria-checked", String(dangToi));
  trangThai.textContent = dangToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (mặc định).";
}

congTat.addEventListener("click", function () {
  document.body.classList.toggle("toi");
  localStorage.setItem("che-do", document.body.classList.contains("toi") ? "toi" : "sang");
  capNhatGiaoDien();
});

if (localStorage.getItem("che-do") === "toi") {
  document.body.classList.add("toi");
}
capNhatGiaoDien();