let coPhanHoiMoi;
let tongSoPhanHoi = 0;
let tenBanDoc;
let maTheBanDoc;
let loaiPhanHoi;
let noiDungPhanHoi;
let mucDoNghiemTrong;
let soKhiEuNangNghiemTrong = 0;  
let soKhiEuNangTrungBinh = 0;    
let soKhiEuNangNhe = 0;          
let soDeXuatCaiThien = 0;
let soPhanHoiTichCuc = 0;

while (coPhanHoiMoi !== "không") {
    coPhanHoiMoi = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)").trim();

    if (coPhanHoiMoi === "không") {
        console.log("Kết thúc chương trình");
        break;
    }

    if (coPhanHoiMoi === "có") {
        tongSoPhanHoi++;
        
        while (true) {
            tenBanDoc = prompt("Tên bạn đọc").trim();
            if (tenBanDoc) {
                break;
            }
            alert("Không được để trống tên bạn đọc!");
        }

        maTheBanDoc = prompt("Mã thẻ bạn đọc").trim();

        loaiPhanHoi = Number(prompt(`1 = Phàn nàn / Khiếu nại 2 = Đề xuất cải thiện 3 = Phản hồi tích cực / Khen ngợi`));

        if (loaiPhanHoi === 1) {
            mucDoNghiemTrong = Number(prompt(`1 = Nhẹ, 2 = Trung bình, 3 = Nghiêm trọng`));
        }

        noiDungPhanHoi = prompt("Nội dung ngắn gọn").trim();

        if (loaiPhanHoi === 1) {
            if (mucDoNghiemTrong === 3) {
                console.log(" Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
                soKhiEuNangNghiemTrong++;
            } else if (mucDoNghiemTrong === 2) {
                console.log(" Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
                soKhiEuNangTrungBinh++;
            } else if (mucDoNghiemTrong === 1) {
                console.log(" Xử lý ngay tại quầy - Khiếu nại nhẹ");
                soKhiEuNangNhe++;
            }
        } else if (loaiPhanHoi === 2) {
            console.log(" Cảm ơn! Đề xuất đã được ghi nhận");
            soDeXuatCaiThien++;
        } else if (loaiPhanHoi === 3) {
            console.log(" Cảm ơn bạn đã phản hồi tích cực!");
            soPhanHoiTichCuc++;
        }
    } else {
        console.log("Lỗi cú pháp! Vui lòng nhập 'có' hoặc 'không'");
    }
}

console.log(`Tổng số phản hồi/khiếu nại đã xử lý : ${tongSoPhanHoi}`);
console.log(`Số khiếu nại nghiêm trọng (mức 3) : ${soKhiEuNangNghiemTrong}`);
console.log(`Số khiếu nại trung bình (mức 2): ${soKhiEuNangTrungBinh}`);
console.log(`Số khiếu nại nhẹ (mức 1) : ${soKhiEuNangNhe}`);
console.log(`Số đề xuất cải thiện : ${soDeXuatCaiThien}`);
console.log(`Số phản hồi tích cực / khen ngợi: ${soPhanHoiTichCuc}`);
