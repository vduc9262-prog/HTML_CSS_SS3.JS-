let coYeuCauDatMuon;
let tongSoYeuCau = 0;
let tenNguoiDat;
let maSach;
let tenSach;
let soNgayChoDuKien;
let mucDoUuTien;
let soYeuCauBiTuChoi = 0;
let soYeuCauThanhCong = 0;
let soYeuCauChoXetDuyet = 0;

while (coYeuCauDatMuon !== "không") {
    coYeuCauDatMuon = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase();

    if (coYeuCauDatMuon === "không") {
        console.log("Kết thúc chương trình");
    } 
    else if (coYeuCauDatMuon === "có") {
        tongSoYeuCau++;

        tenNguoiDat = prompt("Nhập tên người đặt trước");
        maSach = prompt("Nhập mã sách muốn đặt trước");
        tenSach = prompt("Nhập tên sách muốn đặt trước");
        soNgayChoDuKien = +prompt("Số ngày dự kiến chờ");
        mucDoUuTien = +prompt("1 = Sinh viên bình thường  2 = Giảng viên/Nghiên cứu sinh  3 = Nhân viên thư viện / Đặc cách!!");

        if (soNgayChoDuKien > 45) {
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            soYeuCauBiTuChoi++;
        } 
        else if (mucDoUuTien === 3) {
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            soYeuCauThanhCong++;
        } 
        else if (mucDoUuTien === 2 && soNgayChoDuKien <= 30) {
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            soYeuCauThanhCong++;
        } 
        else if (mucDoUuTien === 1 && soNgayChoDuKien <= 21) {
            console.log("Đặt trước thành công");
            soYeuCauThanhCong++;
        } 
        else {
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            soYeuCauChoXetDuyet++;
        }
    } 
    else {
        console.log("Lỗi cú pháp!!!");
    }
}

console.log(`Tổng số yêu cầu đã xử lý: ${tongSoYeuCau}`);
console.log(`Số yêu cầu được đặt trước thành công: ${soYeuCauThanhCong}`);
console.log(`Số yêu cầu bị từ chối: ${soYeuCauBiTuChoi}`);
console.log(`Số yêu cầu chờ xét duyệt: ${soYeuCauChoXetDuyet}`);
