
//Arrow Function: =>
//has no name: Annonymous function
//used in callback function
//no need to add function keyword

let print= ()=> console.log('test arrow function');
print();

//************************** */

let addition= (a, b)=>{
    let add= a + b;
    console.log(add);
}

addition(10, 40);

//*********************** */
/**
 * 
 * @param {string} name
 */

let doLowerCase= (name)=> {
    //let value= doLowerCase('PALLaVi');
    console.log(name.toLowerCase());
}
doLowerCase('TeSTIng');

//************* */
let doLowerCases = (name) => name.toLowerCase();
let lower = doLowerCases('TESTING');
console.log(lower);


