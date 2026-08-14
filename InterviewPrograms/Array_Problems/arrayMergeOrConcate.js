

function arrayMerge(arr1, arr2){
    let arr=[];
    for(let el of arr1){
        arr.push(el);
    }

     for(let el of arr2){
        arr.push(el);
    }

    return arr;
};

console.log(arrayMerge([0,1,2,3], [4,5,6]));