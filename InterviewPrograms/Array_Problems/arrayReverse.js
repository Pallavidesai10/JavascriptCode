

function reverseArray(arr){
    let leftIndex= 0;
    let rigthIndex= arr.length-1;

    while(leftIndex<rigthIndex){
        let temp= arr[leftIndex];
        arr[leftIndex]= arr[rigthIndex];
        arr[rigthIndex]= temp;

        leftIndex++;
        rigthIndex--

    }

    return arr;
};

console.log(reverseArray([1,2,3,4,5,6,7]));



function arrayReverse(ar){
    for(let i=ar.length-1; i>=0; i--){
        console.log(ar[i]);

    }

 

}

arrayReverse([1,2,4,5,6,7]);