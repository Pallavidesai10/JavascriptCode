
//Promise= It is used to gandle Async operations(Things that takes time)
//Ex-
// 1. API call
// 2. File reading
// 3. DB query
// 4. AJAX- Element coming on the page i.e 5, 10, 15, 20, 0

//instead of callbacks, Js has introduced promises to handle the async operations in a cleaner way...

//Promise:
// you place the order: promise is created
// prepare the food: pending/in-progress
// food is delivered: Resolved / fullfilment
// cancels the order: Rejected / Error

// 3 stages= Pending, Resolved and Reject


let myFirstPromise= new Promise((resolve, reject) => {
    
    let success= false;
    if (success) {
        resolve('status code is 200 OK')
    }

    else{
        reject('status code 500')
    }
});

myFirstPromise.then((resolve)=>{
    console.log(resolve);
})
.catch((reject)=>{
    console.log(reject);
});


//Ex: real async opeation with user data: setTimeoput: 3000 ms

function fetchUser() {
    return new Promise((resolve, reject) => {
        let flag= true;
        if (flag) {
            setTimeout(() => {
                let user= {
                    name: 'Priyanka',
                    age: 30,
                    role: 'QA'
                }
                resolve(user);
            }, 3000);
            
        }

        else{
            setTimeout(()=>{
               reject('user not found- 404 NOT FOUND')
            }, 2000)
        }
    });
    
};

fetchUser().then((user)=>{
    console.log(user);
})
.catch((error)=>{
console.log(error);
})
.finally(()=>{
console.log('disconnect with DB');
});



//*************88 */

///promise chaining:

let chaining= new Promise((resolve, reject) => {
    resolve(10);
})

chaining.then((n)=> n*2)// n=10
            .then((n)=>n*3)// n=20
            .then((result)=> console.log(result));//60