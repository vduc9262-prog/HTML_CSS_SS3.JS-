
let n = Number(prompt("Hôm nay có bao nhiêu lượt trả sách  "));
let luot = 0;

for(let i = 1; i <= n; i++){
  let name = prompt(`Lượt ${i}  Tên người mượn:`);
  let book = prompt(`Lượt ${i}  Tên sách:`);

 let Day;
    do {
    let nhap = prompt("Số ngày đã mượn:").trim();
     Day = Number(nhap);
        if ( Day < 1 ) {
            console.log("Nhập số nguyên ≥ 1!");
        }
    } while ( Day < 1);
 
 if( Day <= 14 ){
     console.log("trả đúng hạn");
 } else if (Day === 15 || Day <= 21){
    console.log("trả muộn nhẹ ");
    luot++;
 } else if (Day > 21 ){
      console.log(" quá hạn nghiêm trọng ");
    luot++;
 } else {
    console.log("ko hợp lệ !");
 }

 break;
}
console.log
(`Tổng lượt mượn: ${n}\nsố lượt trả muộn ${luot} `);