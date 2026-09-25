
//o/p= 5, 6, 7, 1,2, 3, 4

function rotateArrayByKsteps(arr, k){
   let position= 0;
   let n= arr.length;
   let newArr=[];
   //console.log(kSteps);
    for(let i= n-k; i<arr.length;i++){
        newArr[position]= arr[i];
        position++
        
    }
let j=0;
while(position<arr.length){
    
    newArr[position]= arr[j]
    j++;
    position++;
}
 return newArr;

};

console.log(rotateArrayByKsteps([1,2,3,4,5,6,7], 3));



function rotateArrayByGivenSteps(arr, steps){
    let nArray=[];
    let n= arr.length;
    for(let i=n-steps; i<arr.length;i++){
        nArray.push(arr[i]);

    }

    let j=0;
    while(nArray.length<arr.length){
        nArray.push(arr[j])
        j++
    }

    return nArray;

}

console.log(rotateArrayByGivenSteps([1,2,3,4,5,6,7], 3));




//o/p= 7, 6, 5, 1,2, 3, 4

function rotateArrayByMsteps(arr, m){
   let position= 0;
   let n= arr.length-1;
   let newArr=[];

    for(let i= n; i>m;i--){
        newArr[position]= arr[i];
        position++
        
    }
let j=0;
while(position<arr.length){
    
    newArr[position]= arr[j]
    j++;
    position++;
}
 return newArr;

};

console.log(rotateArrayByMsteps([1,2,3,4,5,6,7], 3));

