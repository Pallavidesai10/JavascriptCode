// Post Increment--> Assign value first and then increment
let a=10;
let b=20;
console.log(a++);//10
console.log(a);//11
console.log(b);//20

let c="Hello";
console.log(c++);//NaN

let d= 60;
console.log("Number 'd' is " + d++ +' and ' + '30');

let e= -90;
let f= e++;
console.log(f);//-90
console.log(e);//-89

//***********Pre increment --> Increment the value first and the assign

let g=40;
let h= ++g;
console.log(h);//41
console.log(g);//41

let i= 50;
console.log(++i);//51

let u = 0;
let v = ++u;
console.log(u);//1
console.log(v);//1

//**********Post decrement--> Assign value first and then decrement

let x=30;
console.log(x--);//30
console.log(x);//29

let price= 250;
let total= price--;
console.log(total);//250
console.log(price);// 249

//*******Pre decrement--> Decrement first and then assign the value

let j= -80;
let k= --j;
console.log(k);//-81
console.log(j);//-81


