


function primeFactorization(num){
    let primeFactor=[];

    while(num%2===0){
        primeFactor.push(2);
        num= num/2;
    }

    let factor= 3;

    while(factor<= Math.sqrt(num)){

    while(num%factor===0){
        primeFactor.push(factor);
        num= num/factor;
    }
    factor= factor+2;
    }

    if(num>2){
        primeFactor.push(num)
       
    }
     return primeFactor

    console.log(primeFactorization(120));
}