//loại vòng lặp biết trước đc số lần lặp 

for (let index = 1; index <= 10; index++) {
// phần thân của vòng lặp - xử lý các logic
    console.log("halle",index);

}

//cú pháp viết tắt của forr

let i = 1
for(;i <= 10 ;){
    
    console.log("vị trí thứ : ",i);
   i++;
}
// vòng lặp không biết trước số lần lặp while do - while 
let num = 1; 
while(num <= 20 ){
    console.log("y ybi ", num );
    num++;
}

// yêu cầu người dùng nhập mật khẩu cho đến khi đúng thì thôi 

// let password = "";

while (password !== "1234"){
    password = prompt("nhap mật khẩu: ");
}
console.log("đăng nhập thành công ! ");

// yêu cầu người dùng nhập vào cho đến khi số đấy là  1 số nguyên dương 

let number = "";

while (number <= 0 ) {
    number = +prompt("nhập số: ")
}
console.log("so vua nhap là: ", number);

// vòng lặp do while 

let FirstNumber = 1;

do{
    console.log(FirstNumber);

    FirstNumber++;
    
} while (FirstNumber <= 10 )

    // yêu cầu người dùng nhập mật khẩu, ít nhất 1 lần tối đa 3 lần 
   let password ="";
   let count = 0;

 // logic thực hiện 
 // 1 lấy mật khẩu từ người dùng 
// 2 kiểm tra có sẵn với người dùng nhập vào mk 

// 2.1 nếu đúng in ra thông báo thành công 

// 2.2 nếu sai tăng count lên 1 và yêu cầu nhập lại 

// 2.3 Nếu có nếu count = 3 thì in thông báo nhập quá số lần cho phép 

    do { 
    password = prompt("nhap mật khẩu : ");

    if (password !== "1234"){
        count ++;
        if (count === 3){
            console.log(" nhập quá só lần cho phép r ! ");
            break;
        }
    } else{
        console.log(" đăng nhập thành công ");   
    }

    } while (password != "1234" && count <= 3)


// nâng cao vòng lặp lồng nhau 
// in ra bảng cửu chương 
// xác định: bảng cửu chương (1 -> 10), số nhân (1 -> 10)

for (let i = 1; i <= 10 ; i++){
    console.log("i: ",1);

for (let j = 1; j <= 10; j++ ){
    console.log(i + "x" + j + " = ", i * j);
    
}    

}