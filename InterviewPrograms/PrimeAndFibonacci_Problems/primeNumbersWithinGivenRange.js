
//import { isPrimeNum } from "./isPrime_Number";


function isprimeNum(num){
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

const primeNum=[];
function primeNumWithinRange(start, end){
    for(i=start; i<=end; i++){
        if(isprimeNum(i)){
            primeNum.push(i)
        }
    }

    return primeNum;

}

console.log(primeNumWithinRange(2, 20));