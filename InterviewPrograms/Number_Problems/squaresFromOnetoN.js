
//print square of numbers from 1 to N
//input= 5
//output= 1 4 9 16 25


let input= 5

//solution 1

for(i=1; i<=input; i++){
    console.log(i*i);
}

console.log('****************');

//solution 2
for(i=1;i<=input;i++){
    console.log(i**2);
}

console.log('****************');

//solution 3

for(i=1;i<=input;i++){
    console.log(Math.pow(i, 2));
}
