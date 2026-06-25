


//Sum of all even numbers upto N
//input= 10
//output= 2+4+6+8+10= 30



num1= 20;

evenNumSum= 0;

for(let i=0; i<=num1; i++){
    if(i%2===0){
        evenNumSum= (evenNumSum+i);
    }
}

console.log(evenNumSum);

