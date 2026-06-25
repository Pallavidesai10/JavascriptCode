//Function expression

let cart= function addToCart(product, price)
{
    console.log('items are: ', product, price);
    return (true)
}
cart('mac', 100000);

console.log(cart);
//function expression name: cart
//actual function name: addToCart

//call the function
console.log(cart.name);// function name

//*************** */
let waitFor = function waitForElement(productName) {
    console.log('add to cart', productName);
    return true;
};

console.log(waitFor('sim card'));
console.log(waitFor('sim'));


let flag = waitFor('imac');
console.log(flag);

flag = waitFor('macbook');
console.log(flag);

flag = waitFor('samsung');
console.log(flag);

console.log(waitFor.name);