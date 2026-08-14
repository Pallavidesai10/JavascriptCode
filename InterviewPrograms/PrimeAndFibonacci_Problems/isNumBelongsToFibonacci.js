

//formula=  5*n² + 4 or 5*n² - 4


function isFibonacci(num){
    return((Number.isInteger(Math.sqrt((5* num**2) + 4))) || 
           (Number.isInteger(Math.sqrt((5* num**2) - 4))));
        //return true;
}

console.log(isFibonacci(4));



//with callback function
// function fibonacci(no){

//     let res= [0,1];
//     for(let i=2; i<no; i++){
//         res.push(res[i-1]+res[i-2]);
//     }

//     return res;
// }

// fibonacci(10);


// function isFibonacciNo(num){
//     if(fibonacci(num)){
//         console.log(true);

//     }
//     else{
//         console.log(false);
//     }
// }

// isFibonacciNo(4);