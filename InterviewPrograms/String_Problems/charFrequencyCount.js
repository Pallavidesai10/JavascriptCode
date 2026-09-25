

let frequency={};
function countFrequency(str){
    for(let i=0; i<=str.length-1; i++){
        frequency[str[i]]= (frequency[str[i]]|| 0)+1;

    }

    return frequency;
};

console.log(countFrequency('abcdABCDabcd'));

//remove spaces from str

let frequency = {};

function countFrequency(str) {
    for (let i = 0; i <= str.length - 1; i++) {
        // Skip spaces
        if (str[i] !== ' ') {
            frequency[str[i]] = (frequency[str[i]] || 0) + 1;
        }
    }

    return frequency;
}

console.log(countFrequency('abcdAB CDabcd'));


let freq= {};
function findFrequency(str){
for(i=0; i<str.length; i++){
let char= str[i];

freq[char]= (freq[char]||0)+1;

}
 return freq;

}

console.log(findFrequency('abcdABCDabcd'));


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



function countFreq(str){
    let freq={};
    for(let i=0; i<str.length; i++){
        freq[str[i]]=(freq[str[i]] || 0)+1;

    }

    return freq;
}

console.log(countFreq('banana'));




let freq= {};
let maximumChar= ''
let maxCharacterCount= 0;

function MaxCharacterCount(str){
    for(let i= 0; i<str.length; i++){
        let char= str[i];
        freq[char]= (freq[char]||0) +1;

        if(maxCharacterCount<freq[char]);
        maximumChar= char;
        maxCharacterCount= freq[char];
    }

    console.log(`${maximumChar} = ${maxCharacterCount}`);



}

MaxCharacterCount('banana');