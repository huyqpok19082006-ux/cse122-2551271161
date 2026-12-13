const form = document.getElementById("form-dk");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function baoLoi(input, thongBao, lyDo) {
  input.classList.remove("ok");
  input.classList.add("loi");
  thongBao.classList.remove("ok");
  thongBao.classList.add("loi");
  thongBao.textContent = "✗ " + lyDo;
  return false;
}

function baoHopLe(input, thongBao) {
  input.classList.remove("loi");
  input.classList.add("ok");
  thongBao.classList.remove("loi");
  thongBao.classList.add("ok");
  thongBao.textContent = "✓ Hợp lệ";
  return true;
}

function kiemTraHoTen() {
  const input = document.getElementById("hoten");
  const thongBao = document.getElementById("tb-hoten");
  const giaTri = input.value.trim();
  if (giaTri === "") {
    return baoLoi(input, thongBao, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return baoLoi(input, thongBao, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return baoHopLe(input, thongBao);
}

function kiemTraEmail() {
  const input = document.getElementById("email");
  const thongBao = document.getElementById("tb-email");
  const giaTri = input.value.trim();
  if (giaTri === "") {
    return baoLoi(input, thongBao, "Email không được để trống");
  }
  if (!emailRegex.test(giaTri)) {
    return baoLoi(input, thongBao, "Email không hợp lệ (thiếu tên miền)");
  }
  return baoHopLe(input, thongBao);
}

function kiemTraMatKhau() {
  const input = document.getElementById("matkhau");
  const thongBao = document.getElementById("tb-matkhau");
  if (input.value.length < 6) {
    return baoLoi(input, thongBao, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return baoHopLe(input, thongBao);
}

function kiemTraXacNhan() {
  const input = document.getElementById("xacnhan");
  const thongBao = document.getElementById("tb-xacnhan");
  const matKhau = document.getElementById("matkhau").value;
  if (input.value === "") {
    return baoLoi(input, thongBao, "Vui lòng xác nhận mật khẩu");
  }
  if (input.value !== matKhau) {
    return baoLoi(input, thongBao, "Mật khẩu xác nhận không khớp");
  }
  return baoHopLe(input, thongBao);
}

document.getElementById("hoten").addEventListener("input", kiemTraHoTen);
document.getElementById("email").addEventListener("input", kiemTraEmail);
document.getElementById("matkhau").addEventListener("input", function () {
  kiemTraMatKhau();
  if (document.getElementById("xacnhan").value !== "") {
    kiemTraXacNhan();
  }
});
document.getElementById("xacnhan").addEventListener("input", kiemTraXacNhan);

form.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  const ketQua = [
    kiemTraHoTen(),
    kiemTraEmail(),
    kiemTraMatKhau(),
    kiemTraXacNhan()
  ];
  if (ketQua.every(Boolean)) {
    alert("Đăng ký thành công! Tất cả dữ liệu hợp lệ.");
    form.reset();
    form.querySelectorAll("input").forEach(function (o) {
      o.classList.remove("ok", "loi");
    });
    form.querySelectorAll(".tb").forEach(function (tb) {
      tb.classList.remove("ok", "loi");
      tb.textContent = "";
    });
  }
});