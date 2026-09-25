

function fibonacci(no){

    let res= [0,1];
    for(let i=2; i<no; i++){
        res.push(res[i-1]+res[i-2]);
    }

    return res;
}

console.log(fibonacci(10));



function fibb(no){
    let arr=[0,1];

    for(i=2; i<no;i++){
        arr.push(arr[i-1]+arr[i-2]);

    }

    return arr;
}

console.log(fibb(10));