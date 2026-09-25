


let str= 'Ramachandra';

let reverse= "";
for(i=str.length-1; i>=0; i--){
    reverse=reverse+str[i];
}
console.log(reverse);// complete reverse


let newstr= 'pallavi';
let rev="";

for(i=newstr.length-1; i>0; i--){
    rev= rev+newstr[i];
}
console.log(newstr[0]+rev);// Keep first letter as it is and reverse remaining string


let nstr= 'my name is pallavi';

let splitval= nstr.split(' ');//It will give an array of string
//console.log(splitval.length-1);
let r= '';

for(i=0; i<splitval.length; i++){
    let sub= splitval[i];
    for(j=sub.length-1; j>=0; j--){
        r= r+sub[j];
    
    }
   r=r+" ";
}
 console.log(r);

 






console.log('*****************');

console.log(str.charAt(1));

console.log('*****************');

console.log(str.indexOf('a'));

console.log('*****************');

console.log(str.lastIndexOf('a'));

console.log('************');





console.log(str.slice( -9, -4));


function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed+ str[i];
    }
    return reversed;
}

 console.log(reverseString('Ramchandra'));  


let strr = "hello";
let reversed = strr.split("").reverse().join("");
console.log(reversed);


