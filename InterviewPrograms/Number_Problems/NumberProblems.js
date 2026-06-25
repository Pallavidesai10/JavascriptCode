
//Print number from 1 to N
//input= 5
//output= 1 2 3 4 5


let n=5;

for(let i=1; i<=5;i++){
    console.log(i);

}

//in single line

let number= '';

for(let i=1; i<=5;i++){
    number= number+i;
    //number= number+' ';
    
}
console.log(number);

//Problem 2
//Print number from N to 1
//input= 5
//output= 5 4 3 2 1

let N= 10;

//without changing condition of previous loop
for(let i=1; i<=N;i++){
    console.log(N-i+1);

}


for(let i=N; i>=1;i--){
    console.log(i);

}

let revNum= '';
for(let i=N; i>=1;i--){
    revNum= revNum+i;
    revNum= revNum+' ';
}
console.log(revNum);









