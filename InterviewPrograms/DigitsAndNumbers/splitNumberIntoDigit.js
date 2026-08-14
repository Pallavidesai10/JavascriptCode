

//input= 234
//output= 2,3,4
let output = '';
let n = 234;
while (n % 10 > 10) {
    
    let dig = n % 10;
    n = n / 10;
    output = output + dig;
    // let twodig = n%10;
    // n=n/10;
    // let thireedig = n%10;
    // n=n/10;
}
console.log(output);
//console.log(`${thireedig},${twodig},${onedig}`);


let imput=[13,9,17];



for(let i=0; i<=imput.length-1; i++){
 console.log(input[i]);
}