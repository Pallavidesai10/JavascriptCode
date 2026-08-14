

//Print the numbers that are even and perfect square
//input= 1-20
//output= 4 16

let num5= 20;

let sqr=0;

for(i=1;i<=num5;i++){
    sqr= i**2;

    if(sqr%2===0 && sqr<num5){
        console.log(sqr);
    }

};



function evenAndPerfectSquare(num){

    let square=0;
    for(let i=1; i<=num; i++){
        square= i**2;

        if(square%2===0 && square<num){
           console.log(square);

        }


    }

    

};

console.log(evenAndPerfectSquare(20));


