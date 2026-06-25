

function fibonacci(no){

    let res= [0,1];
    for(let i=2; i<no; i++){
        res.push(res[i-1]+res[i-2]);
    }

    return res;
}

console.log(fibonacci(10));