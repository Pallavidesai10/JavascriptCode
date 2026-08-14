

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

//console.log(isPrimeNum(20));

let prime=[];

function primeNumbers(number){
    for(let i=2; i<=number; i++){
        if(isPrimeNum(i)){
            prime.push(i);
           //console.log(i);

           
        }
        

    }
    return prime;
}

console.log(primeNumbers(20));