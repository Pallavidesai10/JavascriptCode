
//option 1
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


//option 2
function moveZeros(ar){
    let newarr=[];
    for(let i=0; i<ar.length; i++){
        if(ar[i]!==0){
            newarr.push(ar[i]);
        }

    }

    while(newarr.length<ar.length){
        newarr.push(0);

    }
    return newarr;
};

console.log(moveZeros([0,1,4,3,0,6,0,0]));

//move zeros to start

// function moveZerosToStart(ar){
//     let newarr=[];
//     for(let i=0; i<ar.length; i++){
//         if(ar[i]!==0){
//             newarr.push(ar[i]);
//         }

//     }
//         let j=0;
//     while(newarr.length<ar.length){
//         newarr[j]=0;
//         j++

//     }
//     return newarr;
// };

// console.log(moveZerosToStart([0,1,4,3,0,6,0,0]));
