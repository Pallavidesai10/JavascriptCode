

let frequency={};

function countFrequency(str){
    for(let i=0; i<=str.length-1; i++){
        frequency[str[i]]= (frequency[str[i]]|| 0)+1;

    }

    return frequency;
};

console.log(countFrequency('banana'));



let freq={};
let maxCount= 0;
let maxChar= '';
function maxCharCount(str){
    for(i=0; i<=str.length-1;i++){
        const char= str[i];
        freq[char]= (freq[char] || 0)+1;

        if(maxCount<freq[char]){
            maxChar= char;
            maxCount= freq[char];
        }

    }

    return maxChar;
};

console.log(maxCharCount('banana'));