

function RemoveDuplicatesFromArray(arr){
    let uniqueNumber=[];

    for(let i of arr){
        if(!uniqueNumber.includes(i)){
            uniqueNumber.push(i);

        }

    }

    return uniqueNumber;

};

console.log(RemoveDuplicatesFromArray([1,2,2,4,4,5,5]));