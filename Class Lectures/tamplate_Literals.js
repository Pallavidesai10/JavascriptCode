//**********Tamplate Literals**********
//back tick: ``

console.log(`This is "Pallavi"`);

let para = `hi this is my JS code
I love JS
I want to learn PW
I have exp in selenium`;

console.log(para);


console.log('I love "javascript" coding');

console.log('I love \'javascript\' coding');

console.log("I love \"javascript\" coding");

console.log(`the product name is 'macbook' and price '12.33$'`);


///////Dynamic values//////////

let usr='admin';
console.log(`Welcome ${usr}`);// Create place holder with ${}

let productName = 'Apple iMac';
let price = 1002.33;
console.log(`the product name is ${productName} and price is ${price}`);

let emailID= "pallavi@gmail.com";
let password= "Test123";
console.log(`This is username and password: 
            ${emailID}
            ${password} `);

console.log(emailID, password, 'admin');