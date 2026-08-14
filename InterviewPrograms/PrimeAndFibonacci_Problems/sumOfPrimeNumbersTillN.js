


function isPrimeNum(num){
    if(num<=1){
        return false;
    }

    for(let i=2; i<=Math.sqrt(num); i++){
        if(num%i===0){
           return false;

        }

    }

    return true;
}

//console.log(isPrimeNum(19));


let sumOfPrimeNum=0;
function primeNumbersSum(number){
    for(let i=2; i<=number; i++){
        if(isPrimeNum(i)){
           sumOfPrimeNum= sumOfPrimeNum+i
           
        }
       

    }
    return sumOfPrimeNum;
    
}

console.log(primeNumbersSum(20));