

let evenArr=[];
let OddArr=[];
function evenAndOddNumbersInArray(arr){
    for(let i=0; i<arr.length; i++){
        if(i%2===0){
            evenArr.push(i);

        };
        if(i%2===1){
            OddArr.push(i);

        };

    }

    return {evenArr, OddArr};

};


console.log(evenAndOddNumbersInArray([1,2,3,4,5,6,7,8,9,12]));