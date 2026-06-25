//clean way to extract values from arrays or objects and assign them to variables in single line.

//Array destructuring-
let [a,b,c]=[10,20,30];
console.log(a,b,c);
console.log(a,b);

let arr = [40, 50, 60];
let [x, y, z] = arr;
console.log(x, y, z);

let ar= [10]
let[ar1, br1=40]= ar;
console.log(ar1, br1);// 10,40

let num= [20,30];
let [a1, b1=50]=num;
console.log(a1,b1);// 20,30

let rest=[1,2,3,4,5,6,7];
let[t1,t2,...pop]=rest;
console.log(t1,t2);// 1, 2
console.log(pop);// 3,4,5,6,7

// Object destructuring

let user={
    name: 'Pallavi',
    age: 29
}

let{name,age}=user;

console.log(name);
console.log(age);

//***************** */
let customer = {
    name: 'Peter',
    age: 40,
    city: 'LA',
    zip: 412101
}

function placeOrder({name, city, age}){
    console.log(name, city, age);
};
placeOrder(customer);

//************************ */

let page={
    url: 'www.cloud.uipath.com',
    headless: true,
    browser: 'chrome',
    title: 'login'
}

function openBrowser({url, browser, headless}){
    console.log(url, browser,headless);
};

openBrowser(page);