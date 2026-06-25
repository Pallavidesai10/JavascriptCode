

//Calculate electricity bill
//input= 230
//output= 1500

//0-100 units= 5rs per unit
//101-200= 7rs per unit
//201-300= 10rs per unit
//above 300= 12rs per unit

let total= 0;

function electricityBill(units){

    if(units<=100){
        total= (units*5);
    }
    else if(units>100 && units<=200){
        total= ((100*5)+(units-100)*7);
    }
    else if(units>200 && units<=300){
        total= ((100*5)+(100*7)+(units-200)*10);
    }
    else{
        total= ((100*5)+(100*7)+(100*10)+(units-300)*12);
    }

    return(total);
    
} 

let totalBill= electricityBill(150)
console.log(totalBill);