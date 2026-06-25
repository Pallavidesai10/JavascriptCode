//1. map: transform every element of the given array
//return: returns a new array

let number = [1, 2, 3, 4, 5];

let num= number.map(e=>e*2);// arrow function
console.log(number);// original array
console.log(num);// updated array


let sqr= number.map(e=> e*e);
console.log(sqr);

let names= ['pallaVi', 'RAM', 'DhyaNI'];
let updatedNames= names.map(e=> e.toLocaleLowerCase());
console.log(updatedNames);

//2. filter: remove the elements on the basis of given condition

let a= [1,4,7,6,4,9,10];

let greaterNum= a.filter(e=> e>2);
console.log(greaterNum);

let even= a.filter(e=> e%2===0);
console.log(even);

let Enames = ['Naveen', 'Ankita', 'Priyatosh', 'jay', 'om', 'peter'];
let longNames = Enames.filter(n => n.length > 3);
console.log(longNames);

let productData = ['apple macbook', 'apple iph', 'samsung galaxy', 'canon', 'apple air'];
let appleData= productData.filter(a=> a.startsWith ('apple'))
            .filter (a=> a.includes('iph'))
             .map(a=>a.replace('iph','iphone'));
console.log(appleData);

//3. reduce: combine everything into ONE value
//it will return a single value


let numb=[10,20,30,40,50,60,70];
let sum= numb.reduce((sum, n)=> sum+n, 0)
console.log(sum);

let empAddress = ["Sridevi", "500", "Rainbow apts", "Pune", "India"];

let completeAddress= empAddress.reduce((address, word)=> address+word, "");
console.log(completeAddress);


//*************** */
//chain all the methods:
//number array: even --> square them --> sum

let myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];//10

let finalSum = myNumbers
    .filter(e => e % 2 === 0)//[2,4,6,8,10]-->5
    .map(e => e * e)//[4,16,36,64,100] --> 5
    .reduce((sum, n) => sum + n, 0);

console.log(finalSum);