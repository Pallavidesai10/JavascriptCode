

function moveZerosToEnd(arr){
    let position= 0;

    for(let i=0; i<arr.length; i++){
        if(arr[i]!==0){
            arr[position]= arr[i];
            position++

        }
    }

    while(position<arr.length){
        arr[position]= 0;
        position++

    }

    return arr;
};

console.log(moveZerosToEnd([0,1,4,3,0,6,0,0]));