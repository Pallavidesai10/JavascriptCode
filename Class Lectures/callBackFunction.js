// It is simple function passed as argument to another function, which will be called later.
/*
call by value
call by ref
call by function- call back
*/

function hi(){
    console.log("Hi");
}

function hello(Abc){
    return Abc();
}

hello(hi);
//{
  //  console.log("Hi")
//});

//************************ */

//utility functions
let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;


function calculator(a,b,callback){// we can use any word for callback
    return callback(a,b);
}

let res1= calculator(10,30, add);
console.log( res1);


let res2= calculator(10, 20, div);
console.log(res2); 

let res3= calculator(10,20, (a, b) => a * b );

//********************************** */
function initBrowser(browserName){
    switch (browserName) {
        case 'chrome':
            console.log('open chrome');
            return true;
        case 'edge':
            console.log('open edge');
            return true;

        case 'firefox':
            console.log('open chrome');
            return true;
    
        default:
            console.log('provide correct browser');
            return;
    }
}

initBrowser('chrome');

function openBrowser(url, callback){
 console.log('opening browser');
}
openBrowser('www.google.com', initBrowser);

//************************************8 */

let a= function openBrowser ('www.google.com', (browserName)=>{
    switch (browserName) {
        case 'chrome':
            console.log('open chrome');
            return true;
        case 'edge':
            console.log('open edge');
            return true;

        case 'firefox':
            console.log('open chrome');
            return true;
    
        default:
            console.log('provide correct browser');
            return;
    }
});