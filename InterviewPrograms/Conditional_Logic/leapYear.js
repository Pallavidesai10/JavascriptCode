

//Leap year
// input= 2024
// output= Leap Year


//A year is leap year if it satisfy below conditions

//1. It is divisible by 4
// year %4 === 0

// 2. It is not dividible by 100
// year % 100 !== 0

//2. It is also divisible by 400
// year % 400 === 0


function leapYear(year){
    if(year %4===0){
        return 'It is Leap Year';
    }
    else if(year % 100===0){
        return 'It is Not Leap Year';
    }
    else if(year % 400===0){
        return 'Leap Year'
    }
    return 'It is Not Leap Year';
}

console.log(leapYear(2021));



//Optimized solution

function isLeapYear(yr){
    if(yr %400 ===0 ||(yr % 4===0 && yr % 100 !==0)){
        return 'It is leap year'

    }
    return 'Not a leap year'
}

console.log(isLeapYear(2021));

