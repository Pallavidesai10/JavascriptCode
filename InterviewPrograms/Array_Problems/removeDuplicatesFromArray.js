

function RemoveDuplicatesFromArray(arr){
    let uniqueNumber=[];

    for(let i of arr){
        if(!uniqueNumber.includes(i)){
            uniqueNumber.push(i);

        }

    }

    return uniqueNumber;

};

console.log(RemoveDuplicatesFromArray([1,2,2,4,4,5,5]));



//swap values of variables without using third variable

//1. with tuple-
let a = 100;
let b = 200;

//[a,b] = [b,a]
console.log(a,b);

//2. with addition substraction logic

a= a+b;
b=a-b;
a=a-b;

console.log(a,b);