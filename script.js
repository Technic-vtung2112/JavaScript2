function setTabFocus() {
    console.log("Sự kiện onload đã chạy: Đang thiết lập tabindex cho hình ảnh...");

    var images = document.querySelectorAll('.preview');

    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
        console.log("Đã thêm tabindex cho hình ảnh thứ " + (i + 1));
    }
}

function upDate(previewPic) {
    console.log("Kích hoạt hiển thị: " + previewPic.alt);
    
    document.getElementById('image').innerHTML = previewPic.alt;
    
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("Hoàn tác hiển thị về mặc định.");
    
    document.getElementById('image').style.backgroundImage = "url('')";
    
    document.getElementById('image').innerHTML = "Sử dụng chuột hoặc phím Tab để chọn một hình ảnh bên dưới.";
}