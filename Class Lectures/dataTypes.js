//*******************/primitive data types****************
//1. number:
//range: -9007199254740991 to 9007199254740991
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);


//1 byte = 8 bits

//*** NUMBER***
//Memory size: 8 bytes = 64 bits

let i=10;
console.log(typeof i);  //number

const PI = 3.14;
console.log(typeof PI);// number = User Const when value is fixed.

//****STRING***** */

//size: 2 bytes per character

let m= "10";
console.log(typeof a);//string

let firstName= "Pallavi";
console.log("My First name is " + firstName); //size= 2*7= 14 bytes



//**********BIGINT********** */ = Used for log values
//Cannot mix BigInt and other type

let g= 30n;
console.log(typeof g);// bigint

let pop = BigInt(100);
console.log(pop);//100n -- bigint
console.log(typeof pop); //bigint

console.log(pop / 2n);


//5. null: nothing/no value
//size: 0 to 8 bytes - depends on the engine
let name = null;
let data = null;
console.log(data);//null
console.log(typeof data);//object -- JS bug

//6. undefined:
let v;
console.log(v);//undefined
//size: 0 to 8 bytes - depends on the engine
v = 'test';

var c;
console.log(c);//undefined
console.log(typeof c);//undefined

let sd = "undefined";
console.log(typeof sd);//string

let qa = undefined;
console.log(qa);




// *******************Convert a string to number********************//

var myName= "Pallavi";
console.log(myName);   // Print value
console.log(typeof myName);  // Print type of variable i.e string

console.log(typeof +myName);  //convert to number- Method 1

console.log(typeof Number(myName));   //convert to number- Method 2


//********* */. boolean: true/false **************
const flag = true;
console.log(flag);
let isEmpActive = false;
console.log(isEmpActive);
console.log(typeof flag);

const rest = 'true';
console.log(typeof rest);
//size: ~ 1 byte = 8 bits


//***************Convert Number to String ******************//
var myDOB=4;

console.log(myDOB);

console.log(typeof myDOB);  // Print type of myDOB

console.log(typeof String(myDOB));  // Convert to string- Method 1

console.log(typeof (myDOB+""));  // Convert to string- Method 2



//*************ParseInt ******************//
// It is used to to parse a string and convert it to an integer(Whole Number)

const myString= "42";
const myNumber= parseInt(myString);
console.log(myNumber); 
console.log(typeof myNumber);



//*************ParseFoat ****************//
// It is used to parse a string and convert it to floating point number

const theValue= "42.5";
console.log(typeof theValue);// Type= string
const convFloat= parseFloat(theValue);   // convert to floating point number
console.log(convFloat); 
console.log(typeof convFloat);// type= number

//***********Examples *************//

console.log(parseInt("123"));
console.log(parseInt("123, 10"));
console.log(parseInt("   345   "));
console.log(parseInt("067"));
console.log(parseInt("2.9"));
console.log(parseFloat("1.8"));
console.log(parseInt("&-23"));
console.log(parseInt("abc"));
console.log(parseInt("-56"));


let a=20;
let b=30;
console.log(typeof a);
