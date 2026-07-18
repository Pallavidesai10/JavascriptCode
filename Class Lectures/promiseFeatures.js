
let p1= Promise.resolve('Task done');
let p2= Promise.reject('Task failed');

p1.then((result)=> console.log(result));
p2.catch((error)=> console.log(error));

// p1.then((result)=> console.log(result));
// p1.catch((error)=> console.log(error));

//promise.all()- runs multiple promises in parrallel mode and waits until all of them gets succeed.

let t1= Promise.resolve('task 1 done');
let t2= Promise.resolve('task 2 done');
let t3= Promise.resolve('task 3 done');

Promise.all([t1,t2,t3])
.then((result)=>{console.log(result)});

//*********************** */

let p11= new Promise((resolve, reject)=> {
    setTimeout(() => {
        resolve('display logo on the page');
    }, 2000);
});

let p17= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        console.log('done');
    },2000);
});


let p12= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('load all the content on the page');
    }, 3000);
});

let p13= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('load footer of the page');
    }, 1500);
});

Promise.all([p11,p12,p13])
.then((result)=>{console.log(result)});

//one of them is rejected/failed= It will return only rejected promise.

let a11= new Promise((resolve, reject)=> {
    setTimeout(() => {
        resolve('display logo on the page');
    }, 2000);
});


let a12= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject('load all the content on the page');
    }, 3000);
});

let a13= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('load footer of the page');
    }, 1500);
});

Promise.all([a11,a12,a13])
.then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)});

//2. race()= returns the first promise that finish execution first

let b1= new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('task1 done')
    }, 3000);
});

let b2= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('task2 done')
    },1000);
});

let b3= new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('task3 done')
    }, 4000);
});

Promise.race([b1,b2,b3]).then((result)=>{console.log(result);})// b2

//3. allSettled():
//waits for all the promises to finish, whethe they succedd or failed.


let c1= new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('task1 done')
    }, 3000);
});

let c2= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject('task2 done')
    },1000);
});

let c3= new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('task3 done')
    }, 4000);
});

Promise.allSettled([c1,c2,c3]).then((result)=>{console.log(result);})
.catch((error)=>{console.log(error)});

//4. any(): returns the first successul promise
//if all promises are failed---> then it gives the aggregator error

let d1= new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('task1 done')
    }, 3000);
});

let d2= new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject('task2 done')
    },1000);
});

let d3= new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('task3 done')
    }, 4000);
});

Promise.any([d1,d2,d3]).then((result)=>{console.log(result);})
.catch((error)=>{console.log(error)});// task1 done


