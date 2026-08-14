
//non repeating char
let freq= {};
let res=''
function allNonRepeatingChar(str){
    for(i=0; i<=str.length-1; i++){

        freq[str[i]]= (freq[str[i]] || 0)+1;
        }

    for(i=0; i<=str.length-1;i++){
        if(freq[str[i]]===1){
         res=res+str[i];
        }
    }

    return res;   

}

console.log(allNonRepeatingChar('agaja'));


let frequency={};

function firstNonRepeatingChar(str1){
    for(let i=0; i<str1.length; i++){
        let char= str1[i];
        frequency[char]= (frequency[char]||0)+1;

    }

    for(let j=0; j<str1.length;j++){
        if(frequency[str1[j]]===1){
          return str1[j];

        }
    }
    

}

console.log(firstNonRepeatingChar('str1sstttrr'));