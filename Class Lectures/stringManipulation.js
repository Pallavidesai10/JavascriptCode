

let str= 'Pallavi'

console.log(str.length);// length

console.log(str.indexOf('a'));// index

console.log(str.lastIndexOf('a'));// last index

console.log(str.indexOf('l'));

console.log(str.indexOf('l')+1);

console.log(str.includes('ll'));//includes

console.log(str.includes('r'));

console.log(str.startsWith('Pa'));// true

console.log(str.startsWith('pa'));//false- case sensitive

console.log(str.endsWith('avi'));// true

console.log(str.endsWith('Pallavi'));//true

//slice

console.log(str.slice(2));// slice from index 2--> llavi

console.log(str.slice(6));// i

console.log(str.slice(2, 4));// start from index 2 and end with 4-1== ll

console.log(str.at(0,7));//p as it will start counting again and index 7 is 'p'

console.log(str.slice(0,6));// pallav

console.log(str.slice(-3));//avi

console.log(str.slice(-4, -1));// lav

console.log(str.slice(-3,-2));//a

console.log(str.substring(1,3));//al

//******************************** */

let newstr= 'playwright'

console.log(newstr.charAt(0));//p

console.log(newstr.charAt(6));// i

console.log(newstr.charAt(-1));

// ASCI values
//A-Z: 65 to 90
//a-z: 97 to 122
//0-9: 48 to 57


console.log('a'.charCodeAt());// 97

console.log('A'.charCodeAt());// 65

console.log('2'.charCodeAt());// 50

console.log('*'.charCodeAt());//42

console.log('$'.charCodeAt());//36

//************** */
console.log(newstr.toUpperCase());

console.log(('hello   '.trim()));// trim all the spaces from start and end

console.log('   hello'.trimStart());// trim the spaces from start

console.log('   hello    '.trimEnd());// trim spaces from end only

console.log('hello'.padStart());//

console.log("7".padStart(3, 0))// 007

console.log('8'.padStart(4,1));//1118

console.log('8'.padEnd(4,1));//8111

console.log('hi hi'.replace('hi', 'hey'));

console.log('a'.repeat(2));

//******************** */
let dob = "01-01-1990"; 
console.log(dob.replaceAll("-", "/"));//01/01/1990