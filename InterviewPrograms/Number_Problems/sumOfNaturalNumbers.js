

//Sum of N natural numbers
//input= 5
//output= 1+2+3+4+5= 15

//Solution 1
let finalNum= 10000000000n;
let sum=0n;

for(let i=1n; i<=finalNum; i++){

    sum= sum+i;

}

console.log('sum of 1-n numbers is=', sum);


//Optimized solution

let no= 10000000000;
add= (no*(no+1))/2

console.log(add);