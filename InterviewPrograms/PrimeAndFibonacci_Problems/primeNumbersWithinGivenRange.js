
import { isPrimeNum } from "./isPrime_Number";

const primeNum=[];
function primeNumWithinRange(start, end){
    for(i=start; i<=end; i++){
        if(isPrimeNum(i)){
            primeNum.push(i)
        }
    }

    console.log(primeNum);

}

primeNumWithinRange(2, 20)