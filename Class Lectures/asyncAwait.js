//async=await

//async function: async keyword as prefix
//it always returns a promise(generally)
//inside the async function body we have to write multiple await(asynchronous/promises) steps

async function hello() {
    return ('Hello');
}

hello().then((result) => { console.log(result) });

//********** */

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('user data');
         
        }, 2000);
    })
};

async function getData(){
    console.log('fetching data');
    let data= await fetchData();
    console.log(data);
    console.log('data fetching is done');
}

getData();

//************************* */

function startMachine(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('machine started');
            resolve();
        },1000);
    });
}

function grindBeans(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('grinding coffee beans');
            resolve();
        }, 3000);
    });
}

function boilWater(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('boiling water');
            resolve();
        }, 2000);

    });
}

function brewCoffee(){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log('brewing coffee');
            resolve();
        }, 3000);
    });
}

function pourCoffee(){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log('pouring coffee in to cup');
            resolve();
        }, 1000);
    });
}


async function makeCoffee() {
    await startMachine();
    await grindBeans();
    await boilWater();
    await brewCoffee();
    await pourCoffee();
    console.log('coffee is ready');
};

makeCoffee();