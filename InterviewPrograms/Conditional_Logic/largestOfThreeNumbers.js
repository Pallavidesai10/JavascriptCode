


let largeNo;
function largestNumber(a,b,c){
    if(a>=b && a>=c){
        largeNo= a;
    }
    else if(b>=c){
    largeNo= b;
}
else{
    largeNo=c;
}

return(largeNo);
}


console.log(largestNumber(40, 5,4));