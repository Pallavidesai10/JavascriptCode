

//HCF should be 1

function coPrime(a,b){
    let dividend= a>b ? a:b;
    let diviser= a<b ? a:b;

    let remainder= dividend % diviser;

    if(remainder !==0){
        dividend= diviser;
        diviser= remainder;
    }
    return diviser===1

}

console.log(coPrime(14,15));