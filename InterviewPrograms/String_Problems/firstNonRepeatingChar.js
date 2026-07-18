

let freq= {};
function nonRepeatingChar(str){
    for(i=0; i<=str.length-1; i++){

        freq[str[i]]= (freq[str[i]] || 0)+1;
        }

    for(i=0; i<=str.length-1;i++){
        if(freq[str[i]]===1){
        return str[i];
        }
    }

    return null;   

}

console.log(nonRepeatingChar('aaaja'));