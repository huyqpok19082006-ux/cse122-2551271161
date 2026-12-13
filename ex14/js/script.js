const kyQuan = [
  {
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg"
  },
  {
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg"
  },
  {
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg"
  },
  {
    ten: "Fansipan",
    moTa: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai.",
    anh: "images/4-fansipan.jpg"
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg"
  },
  {
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg"
  }
];

const luoi = document.getElementById("luoi-ky-quan");

kyQuan.forEach(function (kq, i) {
  const the = document.createElement("article");
  the.className = "the";

  const anh = document.createElement("img");
  anh.src = kq.anh;
  anh.alt = kq.ten;

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = (i + 1) + ". " + kq.ten;

  const moTa = document.createElement("p");
  moTa.textContent = kq.moTa;

  the.appendChild(anh);
  the.appendChild(tieuDe);
  the.appendChild(moTa);

  the.addEventListener("mouseover", function () {
    the.classList.add("noi-bat");
  });
  the.addEventListener("mouseout", function () {
    the.classList.remove("noi-bat");
  });

  luoi.appendChild(the);
});