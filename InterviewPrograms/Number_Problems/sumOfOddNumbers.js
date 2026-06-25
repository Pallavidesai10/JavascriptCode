

//Sum of all odd numbers upto N
//input= 10
//output= 1+3+5+7+9= 25


let num3= 10;
sumOfOdd= 0

for(i=0; i<=num3; i++){
    if(i%2===1){
        sumOfOdd= sumOfOdd+i;

    }
}
console.log(sumOfOdd);