//start machine
//grind beans
//boil water
//brew coffee
//pour coffee

function startMachine(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Machine started');
            resolve();
        }, 3000);
    })
}

function grindBeans(){
    return new Promise((resolve, reject)=>{

     setTimeout(()=>{
         console.log('grinding coffee beans');
         resolve();
        }, 2000);

    })
}

function boilWater(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('Boiling water');
            resolve();
        }, 4000);
    })
}

function brewCoffee(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('brewing coffee');
            resolve();
        }, 2000);
    })
}

function pourCoffee(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log('pouring coffee into cup');
            resolve();

        },2000);
    })
}



startMachine()
              .then(()=> grindBeans())
              .then(()=>boilWater())
              .then(()=> brewCoffee())
              .then(()=>pourCoffee())
              .then(()=> console.log('Coffee is ready'))
              .finally(()=> console.log('Go back to your desk'));
