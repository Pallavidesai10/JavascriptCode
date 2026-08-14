

function subString(str1, str2){

    
    for(let i=0; i<=str1.length-1; i++){
        let match= true;
        for(let j=0; j<str2.length;j++){
            if(str1[i+j]!==str2[j]){
                match= false;
                break;
            }

        }
        if(match){
            return true;
        }

    }

    return false;


}

console.log(subString('abcd', 'bcd'));


//practice
function sString(str, substr){
    for(let i=0;i<str.length; i++){
        let match= true;
        for(let j=0; j<substr.length; j++){
            if(str[i+j]!==substr[j]){
                match= false;
                break;
            }

        }

        if(match){
            return true
        }
    }

    return false;

}

console.log(sString('substr9', 'substr'));