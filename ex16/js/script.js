const danhSachViec = [
  { ten: "Đọc chương HTML5 cơ bản", xong: true },
  { ten: "Làm bài tập CSS Grid", xong: false },
  { ten: "Quay video OBS nộp bài", xong: false }
];

const formNhap = document.querySelector(".thanh-nhap");
const oNhap = document.querySelector(".o-nhap");
const ulDanhSach = document.querySelector(".danh-sach");
const chanTrang = document.querySelector(".chan-trang");

function hienThi() {
  ulDanhSach.innerHTML = "";

  danhSachViec.forEach(function (viec, index) {
    const li = document.createElement("li");
    if (viec.xong) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("button");
    oKiem.type = "button";
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành");
    oKiem.addEventListener("click", function () {
      viec.xong = !viec.xong;
      hienThi();
    });

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.addEventListener("click", function () {
      danhSachViec.splice(index, 1);
      hienThi();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    ulDanhSach.appendChild(li);
  });

  const soViecChuaXong = danhSachViec.filter(function (viec) {
    return !viec.xong;
  }).length;
  chanTrang.textContent = "Còn " + soViecChuaXong + " việc chưa hoàn thành";
}

formNhap.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  const tenMoi = oNhap.value.trim();
  if (tenMoi === "") {
    return;
  }
  danhSachViec.push({ ten: tenMoi, xong: false });
  oNhap.value = "";
  oNhap.focus();
  hienThi();
});

hienThi();