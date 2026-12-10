function doiAnh(id, chuSo) {
    document.getElementById(id).src = "images/0" + chuSo + ".gif";
}

function loiChaoTheoGio(gio) {
    if (gio >= 5 && gio < 11) {
        return "Chào buổi sáng";
    }
    if (gio >= 11 && gio < 13) {
        return "Chào buổi trưa";
    }
    if (gio >= 13 && gio < 18) {
        return "Chào buổi chiều";
    }
    if (gio >= 18 && gio < 23) {
        return "Chào buổi tối";
    }
    return "Chào đêm khuya";
}

function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();
    var phut = bayGio.getMinutes();
    var giay = bayGio.getSeconds();

    doiAnh("gio-chuc", Math.floor(gio / 10));
    doiAnh("gio-donvi", gio % 10);
    doiAnh("phut-chuc", Math.floor(phut / 10));
    doiAnh("phut-donvi", phut % 10);
    doiAnh("giay-chuc", Math.floor(giay / 10));
    doiAnh("giay-donvi", giay % 10);

    var cacDauHaiCham = document.getElementsByClassName("haicham");
    for (var i = 0; i < cacDauHaiCham.length; i++) {
        cacDauHaiCham[i].style.visibility = (giay % 2 === 0) ? "visible" : "hidden";
    }

    document.getElementById("loi-chao").textContent = loiChaoTheoGio(gio);
}

capNhat();
setInterval(capNhat, 1000);