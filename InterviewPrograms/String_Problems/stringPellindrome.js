


let a= 'Kadak';

let r="";

let s= a.toLowerCase();
//console.log(s);

for(let i= s.length-1; i>=0; i--){
    r=r+s[i];
}
if(r===s){
    console.log(`${a} is string pellindrome`);
}
else{
    console.log(`${a} is NOT string pellindrome`);
}