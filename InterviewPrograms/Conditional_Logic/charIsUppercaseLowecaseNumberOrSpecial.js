

//check if character is uppercase, lowercase, digit or special character


function charType(char){
    
let code= char.charCodeAt(0);
    if(code>=65 && code<=90){
        return 'It is Uppercase';
    }
    else if(code >=97 && code<=122){
        return 'It is Lowercase';
    }
    else if(code>=48 && code<=57){
        return 'It is digit'
    }

    return 'It is special character'
}

console.log(charType('#'));



//With Regex expression

function checkCharType(ch){
    if(/[A-Z]/.test(ch)){
        return 'It is Uppercase';
    }
    else if(/[a-z]/.test(ch)){
        return 'It is Lowercase';
    }
    else if(/[0-9]/.test(ch)){
        return 'It is Digit';
    }
        return 'It is a special char'
}

console.log(checkCharType('&'));




