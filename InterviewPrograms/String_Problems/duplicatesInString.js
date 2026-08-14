

let arr=[];
function findDuplicates(val){
    for(i=0; i<val.length; i++){
        let char= val[i];
        if(val.indexOf(char)!== val.lastIndexOf(char) && !arr.includes(char) ){
            arr.push(char);
        }
        
    }
    console.log(arr);
}

findDuplicates([2, 4,2,5,4,8,8,8,7]);

