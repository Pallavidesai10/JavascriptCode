

//formula=  5*n² + 4 or 5*n² - 4


function isFibonacci(num){
    return((Number.isInteger(Math.sqrt((5* num**2) + 4))) || 
           (Number.isInteger(Math.sqrt((5* num**2) - 4))));
        //return true;
}

console.log(isFibonacci(4));