

let tongSachKiemKe = 0;
let soSachMat = 0;
let soSachHetHang = 0;
let soSachTonNhieu = 0;
let soSachTonBinhThuong = 0;

while (true) {
    let tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

    if (tiepTuc === "không") {
        console.log("\nKết thúc phiên kiểm kê.");
        break;
    }

    if (tiepTuc !== "có") {
        console.log("Vui lòng trả lời 'có' hoặc 'không'\n");
        continue;
    }

    let maSach = prompt("Mã sách:").trim();
   
    let tenSach = prompt("Tên sách:").trim();

    let soLuongThucTe;
    do {
        let nhap = prompt("Số lượng thực tế đang có trong kho:").trim();
        soLuongThucTe = Number(nhap);

        if ( soLuongThucTe < 0 ) {
            console.log(" Phải nhập số nguyên ≥ 0");
        }
    } while (soLuongThucTe < 0 );

    let tinhTrang;
    do {
        let nhap = prompt("Tình trạng sách (1: Bình thường, 2: Mất):").trim();
        tinhTrang = Number(nhap);

        if ( tinhTrang !== 1 && tinhTrang !== 2) {
            console.log("Chỉ nhập 1 hoặc 2");
        }
    } while (tinhTrang !== 1 && tinhTrang !== 2);
    tongSachKiemKe++;

    if (tinhTrang === 2) {
        soSachMat++;
        console.log("Phân loại: SÁCH MẤT");
    } else if (tinhTrang === 1) {
        if (soLuongThucTe === 0) {
            soSachHetHang++;
            console.log(" Phân loại: SÁCH HẾT HÀNG (vẫn còn trong hệ thống)");
        } else if (soLuongThucTe >= 10) {
            soSachTonNhieu++;
            console.log(" Phân loại: SÁCH TỒN KHO NHIỀU");
        } else {
            soSachTonBinhThuong++;
            console.log(" Phân loại: SÁCH TỒN KHO BÌNH THƯỜNG");
        }
    }
}

console.log(`Tổng số sách đã kiểm kê     : ${tongSachKiemKe} cuốn`);
console.log(`Số sách mất                 : ${soSachMat} cuốn`);
console.log(`Số sách hết hàng            : ${soSachHetHang} cuốn`);
console.log(`Số sách tồn kho nhiều (≥10) : ${soSachTonNhieu} cuốn`);
console.log(`Số sách tồn kho bình thường : ${soSachTonBinhThuong} cuốn`);
