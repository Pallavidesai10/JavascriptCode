// == : Loose equality : compares the value only
// === : Strict equality : compares both value and type

console.log(10==10);//true
console.log(10=="10");//true
console.log("10"=="100");//false
console.log("10"=="10");//true
console.log("Hello"=="10");//false

console.log(10 === 10);
console.log(10 === "10");//false
console.log(10 === '10');//false
console.log('10' === 10);//false

let bill= 200;
console.log(bill== 200);//true
console.log(bill=="200");//true
console.log(bill=== 200);//true
console.log(bill=== '200');//false

// True=1
//False=0

console.log(true==1);// True

console.log(false==0);// true

console.log(true===1);//false
console.log(false===0);//false

let p= "Pallavi";
let r= "pallavi";
console.log(p==r);// false
console.log(p===r);// false