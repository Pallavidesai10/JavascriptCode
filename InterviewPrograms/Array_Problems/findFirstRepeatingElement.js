

function firstRepeatingElement(arr) {
    
   for(let i=0; i<arr.length; i++){
    for(let j= i+1; j<arr.length;j++){
        if(arr[i]===arr[j]){
            return arr[i];
        }

    }

   }
   return null;


};

console.log(firstRepeatingElement([100, 2, 4, 2, 4, 6, 2, 5, 2 ,3]));