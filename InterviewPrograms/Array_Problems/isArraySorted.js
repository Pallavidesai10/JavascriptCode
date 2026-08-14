//sorted
function isArrayAscending(arr){
    for(i=1; i<arr.length; i++){
        if(arr[i-1]>arr[i]){
            return false;
        }
    }

    return true;
};

console.log(isArrayAscending([4,3,2,1]));

function isArrayDescending(ar){
    for(i=1; i<ar.length; i++){
        if(ar[i]>ar[i-1]){
            return false;
        }
    }

    return true;
};

console.log(isArrayDescending([4,3,2,1]));



//ascending, descending, not sorted
function arrayAscendingDescending(arr){
    let arrayStatus= '';
        if(isArrayAscending(arr)){
            arrayStatus= 'Ascending';

        }
        else if(isArrayDescending(arr)){
            arrayStatus= 'Descending';
        }
        else{
            arrayStatus= 'Not Sorted'
        }

      return arrayStatus;
    
      

};

console.log(arrayAscendingDescending([5,4,3,2,1]));