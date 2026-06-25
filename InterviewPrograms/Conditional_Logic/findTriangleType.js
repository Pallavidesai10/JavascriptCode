
//check triangle type
//input:sides= 3,4,5
//output= right angle triangle

//example logic:
//a^2+ b^2= c^2= Right angle triangle
//All sides equal= Equilateral
//Any 2 equal= Isosceles
//else= scalene


function triangleType(a, b, c){

    if(a**2 + b**2 === c**2){
        return 'Right angle triangle'
    }
    else if(a===b && a===c){
        return 'Equilateral triangle'
    }
    else if(a===b || a===c || b===c){
        return 'Isosceles triangle'
    }

    return 'scalene triangle'

}

console.log(triangleType(6,6,8));