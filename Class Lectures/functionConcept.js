 //1. simple function: no input and no return

 function test(){
    console.log("simple function");
 }

 console.log(typeof test);
//call function:
 test();


 //2. no input but some return:
 function cityName(){               // no input
    console.log("City name is: ");
    let cityNameIs= "Pune";
    return cityNameIs;              //return
 }

 let cName= cityName();
console.log(cName);
console.log(cityName());

//********** */
function getTrainerName() {
console.log('get trainer name');
let trainerName = 'naveen';
return trainerName;
}


let name = getTrainerName();
console.log(name);
console.log(getTrainerName());



let world = function () {
   console.log('hello world');
   return 100;
};
console.log(world()); // hello world, then 100
let t1 = world();
console.log(t1); // hello world, then 100
 