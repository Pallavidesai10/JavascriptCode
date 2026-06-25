// **********Hoisting*********
// Access the value before initialization

console.log(t);  // ReferenceError: Cannot access 't' before initialization
let t=10;

console.log(p); // Undefined
var p=10;

console.log(PI); // ReferenceError: Cannot access 'PI' before initialization
const PI=3.14;
