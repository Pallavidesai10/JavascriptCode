

function missingNumberFromArray(arr){
    let n= arr.length+1;
    let expectedSum= n *(n+1)/2;
    let actualSum=0;
    for(e of arr){
        actualSum= e+actualSum;
    }

    return (expectedSum-actualSum);
    

};

console.log(missingNumberFromArray([1,2,3,4,6]));