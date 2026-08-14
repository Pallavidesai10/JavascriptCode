


function minMaxFromArray(arr){
    let min= arr[0];
    let max=arr[0];

    for(i=1; i<arr.length; i++){
        if(arr[i]<min){
            min= arr[i];
        }

        if(arr[i]>max){
            max=arr[i];
        }

    }
    return {min, max}

}

console.log(minMaxFromArray([0,67,67,8,90,90]));