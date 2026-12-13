const form = document.getElementById("frmCLB");
const ketQua = document.getElementById("ketQua");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const kn = form.querySelector('input[name="kn"]:checked').value;

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kn}`;
  ketQua.classList.remove("d-none");
});

form.addEventListener("reset", function () {
  ketQua.classList.add("d-none");
});