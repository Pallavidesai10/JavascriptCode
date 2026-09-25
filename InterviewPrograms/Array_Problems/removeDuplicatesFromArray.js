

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


//with simple loop only

function removeDuplicatesWithSimpleLoop(ar){
    let uniqueArray=[];
    let uniqueCount=0;

    for(let i=0; i<ar.length; i++){
        let isDuplicate=false;

        for(let j=0; j<uniqueCount; j++){
            if(ar[i]===uniqueArray[j]){
                isDuplicate=true;
                break;
            }

        }

        if(!isDuplicate){
            uniqueArray[uniqueCount]= ar[i];
            uniqueCount++

        }


    }

    return uniqueArray;

}

console.log(removeDuplicatesWithSimpleLoop([1,2,2,4,4,5,5]));

