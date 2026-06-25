


//check if character is vowel or constant
//input= e
//output= vowel

let charType;
//console.log(typeof(charType));


function vowelOrConst(char){

    if(char === 'a' || char === 'e'|| char ==='i'|| char ==='o'|| char ==='u'){
        charType= 'Vowel';
    }
    else if(typeof(char) === 'number'){
        charType= 'Undefined';
    }
    else{
        charType= 'Consonant';
    }

    return charType;

}

console.log(vowelOrConst(8));


//optimized solution

let chType;


function checkVowel(char){
    if('aeiou'.includes(char.toLowerCase()) && char!= ''){
        chType= 'Vowel'

    }
    else if(/[a-z]/.test(char.toLowerCase())){
        chType= 'Consonant'

    }
    else{
        chType= 'Provide valid input'
    }

    return chType;
};

console.log(checkVowel('8'));