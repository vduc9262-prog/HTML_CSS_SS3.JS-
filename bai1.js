

let n = Number(prompt("Hôm nay có bao nhiêu lượt mượn"));
let Mucquydinh = 0;

for(let i = 1; i <= n; i++){
  let name = prompt(`Lượt ${i}  Tên người mượn:`);
  let book = prompt(`Lượt ${i}  Tên sách:`);
  let day = Number(prompt(`Lượt ${i}  Số ngày mượn :`));
  
  if(day > 14){
    alert(`CẢNH BÁO: ${name} mượn "${book}" ${day} ngày vượt quy định!`);
    Mucquydinh++;
  } else {
    alert(`Mượn thành công: ${name} _ "${book}"_ ${day} ngày `);
  }
}

alert(`Tổng lượt mượn: ${n}\nLượt vượt quy định: ${Mucquydinh}`);