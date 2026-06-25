

function nthFibonacci(num){
    let series= [0,1]
    for(let i=2; i<num; i++){
        series.push(series[i-1]+series[i-2]);

    }

    return series[series.length-1];
}

console.log(nthFibonacci(8));