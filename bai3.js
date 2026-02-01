

while (true) {
    let tiepTuc = prompt("Có yêu cầu gia hạn mới không? (có/không)").trim().toLowerCase();

    if (tiepTuc === "không" ) {
        console.log("Kết thúc phiên làm việc.");
        break;
    }

    if (tiepTuc !== "có" ) {
        console.log("Vui lòng trả lời 'có' hoặc 'không' ");
        continue;
    }

    let banDoc = prompt("Tên bạn đọc:").trim();
    
    let tenSach = prompt("Tên sách:").trim();

    let daMuon;
    do {
        let nhap = prompt("Số ngày đã mượn hiện tại:").trim();
        daMuon = Number(nhap);

        if ( daMuon < 1 || daMuon !== Math.floor(daMuon)) {
            console.log("→ Phải nhập số nguyên ≥ 1");
        }
    } while ( daMuon < 1 || daMuon !== Math.floor(daMuon) );

    let giaHanThem;
    do {
        let nhap = prompt("Số ngày muốn gia hạn thêm:").trim();
        giaHanThem = Number(nhap);

        if ( giaHanThem < 1 ) {
            console.log("→ Phải nhập số nguyên ≥ 1");
        }
    } while ( giaHanThem < 1 );

    const tongThoiGian = daMuon + giaHanThem;


    if (tongThoiGian > 60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        console.log(`  hiện tại ${daMuon} + gia hạn ${giaHanThem} = ${tongThoiGian} ngày`);
    }
    else if (daMuon > 45) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        console.log(`  đã mượn ${daMuon} ngày `);
    }
    else {

        if (tongThoiGian <= 30) {
            console.log("Gia hạn thành công");
            console.log(`  Tổng thời gian sau gia hạn: ${tongThoiGian} ngày`);
        } else {
            console.log("Không được gia hạn: Tổng thời gian sau gia hạn vượt quá 30 ngày");
            console.log(`  (hiện tại ${daMuon} + gia hạn ${giaHanThem} = ${tongThoiGian} ngày)`);
        }
    }

}