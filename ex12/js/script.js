const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function inLoiChao() {
  const gio = new Date().getHours();
  let loiChao;
  if (gio < 12) {
    loiChao = 'Chào buổi sáng!';
  } else if (gio < 18) {
    loiChao = 'Chào buổi chiều!';
  } else {
    loiChao = 'Chào buổi tối!';
  }
  document.getElementById('loi-chao').textContent = loiChao;
}

function inLich(ngay, thang, nam) {
  const ngayDate = new Date(nam, thang - 1, ngay);
  const hopLe =
    ngayDate.getFullYear() === nam &&
    ngayDate.getMonth() === thang - 1 &&
    ngayDate.getDate() === ngay;

  if (!hopLe) {
    alert('Ngày tháng năm không hợp lệ, vui lòng nhập lại!');
    return;
  }

  let thu = dinhDangThu.format(ngayDate);
  thu = thu.charAt(0).toUpperCase() + thu.slice(1).toLowerCase();

  document.getElementById('nam').textContent = nam;
  document.getElementById('thang').textContent = 'Tháng ' + thang;
  document.getElementById('ngay').textContent = ngay;
  document.getElementById('thu').textContent = thu;
}

const homNay = new Date();
document.getElementById('inp-ngay').value = homNay.getDate();
document.getElementById('inp-thang').value = homNay.getMonth() + 1;
document.getElementById('inp-nam').value = homNay.getFullYear();

inLoiChao();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());

document.getElementById('form-lich').addEventListener('submit', function (event) {
  event.preventDefault();
  const ngay = Number(document.getElementById('inp-ngay').value);
  const thang = Number(document.getElementById('inp-thang').value);
  const nam = Number(document.getElementById('inp-nam').value);
  inLich(ngay, thang, nam);
});