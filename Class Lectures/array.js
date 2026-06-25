//**********Array */

let a=[10,20,30,40];
console.log(a);//Complete array
console.log(a[1]); //20
console.log(a[-3]);//Undefined
console.log(a[5]);//Undefined

let fruites=['apple', 'banana', 'melon', 'grapes', 'strawberry'];
console.log(fruites.length);
console.log("Highest index= "+ (fruites.length-1));
console.log("Lowest index= "+ 0);

//Hetrogenous array

let data= ['Ram', 'Ravi', 30, 'Krupali', 40, 80];
console.log(data);
data[2]=20;
data[3]= 'Umesh';
console.log(data);

console.log(typeof data);

//********Array.of method */

let nm= Array.of(1,2,4,'K',true);
console.log(nm);

//Array.from

let g= Array.from('Pallavi');
console.log(g);

let d= array.from('pallavi', 'ram');
console.log(d);// Reference error- Array is not defined

let j= array.from('pallavi', 30);
console.log(j);// Reference error- Array is not defined

let pr= array.from('1,2,4');
console.log(pr);// Reference error- Array is not defined

let gr= array.from('124');
console.log(gr);// Reference error- Array is not defined
