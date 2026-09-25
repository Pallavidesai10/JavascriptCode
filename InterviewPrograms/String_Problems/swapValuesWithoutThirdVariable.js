

//swap values of variables without using third variable

//1. with tuple-
let a = 100;
let b = 200;

[a,b] = [b,a]
console.log(a,b);

//2. with addition substraction logic

let m= 400;
let n=10;

m= m+n;//410
n=m-n;//410-10= 400
m= m-n;//410-400= 10

console.log(m,n);