

//input- 750000
//output= 52500

//slabs logic=
//up to 2,50,000= No tax
//2,50,001- 5,00,000= 5%
//5,00,000- 10,00,000= 20%
//above 10,00,000= 30%


function incomeTax(income){
let tax;

    if(income<=250000){
         tax= 0;
    }
    else if(income>250000 && income<=500000){
        tax= (5/(income-250000))*100;
    }
    else if(income>500000 && income<=100000){
         tax=((5/250000)*100)+((20/(income-500000))*100)
    }
    else{
         tax= (((5/250000)*100)+((20/(income-500000))*100)+((30/(income-1000000))*100))
    }

    return tax;

};

console.log(incomeTax(500000));