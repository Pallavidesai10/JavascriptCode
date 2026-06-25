//additon: +
console.log(1 + 1);//2
console.log("1" + 1);//11
console.log("1" + "1");//11
console.log(1 + "1");//11

////subtraction: -
console.log(1 - "1"); //1-1=0
console.log("5" - 2);//5-2=3
console.log("5" - "2");//5-2=3
console.log(5 - 'hello');//5-hello=NaN(not a number)
console.log('hello' - 10);//hello-10=NaN
console.log('hello' - '10');//hello-10=NaN
console.log('hello' - 'hi');//hello-hi=NaN

//multiplication: *
console.log(1 * "1");//1*1=1
console.log(-1 + "1" * 1);//-1+1*1=0
console.log(1 + "1" - 2);//"11"-2=11-2=9
console.log('hello' * 'hi');//hello*hi=NaN

//divison
console.log(10/2); //5
console.log(10/"2");//5
console.log("10"/"2");//5
console.log(10/0);//Infinity
console.log(0/2);// 0
console.log(0/0);//NaN
console.log(0.0/0);//NaN
console.log(0/0.0);//NaN
console.log(0.0/0.0);//NaN

console.log(9 % 2);//1
console.log(8 % 2);//0
console.log(100 % 3);//1
console.log(-9 / 2);//-4.5
console.log(8.0/"2");//4

//unary plus:  + Convert string umber to positive number
console.log(+"40"+10);//50
console.log(20-+'50');//-30
console.log(20-+'-50');//

let billAmount = "1000";
console.log(+billAmount + 100);

//unary negation: -
console.log(-"42" + 5);//-42+5=-37
console.log(-billAmount + 200);//-1000+200=-800

console.log(Number.parseInt(billAmount) + 100);

let bmi = "17.88";
console.log(Number.parseFloat(bmi) + 100);
console.log(Number.parseInt(billAmount));

console.log(-1 + "1");//- 1 + "1"=-11
console.log("1" - 1);//1-1=0

console.log(-"42" + "5");//-42 + "5" ==> -425

console.log(+"42" + "5");//42+"5"==>425

console.log(+"42" + +"5");//42 + 5 ==> 47

console.log(+"42" - "5");//42 - 5 ==> 37

console.log(-"42" - -"5");//-42 - -5 => -42+5 = -37
console.log(-"42" + "5");//-42-5==> -47

console.log(+"30n"+ 30n);// TypeError: Cannot mix BigInt and other types, use explicit conversions
console.log(+"30n"+ +"30n");//NaN

let flag=true
console.log(typeof flag);
