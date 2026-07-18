

function stringAnagram(str1, str2){
    if(str1.length !== str2.length){
        console.log('not anagram'); 
    }

    newstr1= str1.toLowerCase().split('').sort().join('');
    newstr2= str2.toLowerCase().split('').sort().join('');

    if(newstr1=== newstr2){
        console.log('anagram');
    }
    else{
        console.log('not anagram');
    }
}

stringAnagram('abD', 'bca');