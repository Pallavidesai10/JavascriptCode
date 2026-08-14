
function removeDuplicates(arr){
    arr.filter((el, index)=>{
        return arr.indexOf(el)===index;
    })

};

console.log(removeDuplicates([1,2,2,3,3,4,4,5,5]));