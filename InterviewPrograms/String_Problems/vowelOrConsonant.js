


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




function findVowels(str){
if('aeiou'.includes(str.toLowerCase())&& str!==''){
    return 'vowel';

}
else if(/[a-z]/.test(str.toLowerCase())){
    return 'consonant';
}
else{
    return 'provide valid value'
}
}

console.log(findVowels('a'));


let str= 'pallavi desai';
let vowel= '';

for(let i=0; i<=str.length-1;i++){
    if('aeiou'.includes(str[i])){
        vowel=vowel+str[i];

    }
   
}
 console.log(vowel);



//with spaces
let arr=[];
function findVowels(str){
    let vowel= '';
    arr= str.split(' ');
    for(let i=0; i<=arr.length-1; i++){
        let substr= arr[i];
         for(let j=0; j<=substr.length-1; j++){
        if('aeiou'.includes(substr[j]) && str !=''){
            vowel= vowel+substr[j]; 
        }
        
    
    }
    vowel= vowel + ' ';


    }
    console.log(vowel)

   
    
}

findVowels('pallavi desai');

