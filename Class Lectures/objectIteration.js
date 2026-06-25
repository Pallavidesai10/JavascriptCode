let user = {
    name: 'Tom',
    age: 30,
    city: 'LA',
    isActive: true,
    address: {
        flat: 101,
        zip: 545454,
        lat: 10.34,
        long: 11.22
    },
    devices: ['iphone', 'mouse', 'keyboard', 'laptop']
    
};

//console.log(user);
console.log(Object.keys(user));// This will print all keys in object

//**********for in loop */
for(let key in user){
    console.log(key, '= ', user[key]);
}

console.log(user.devices.length);// Check length of devices
console.log(typeof(user));// Object

user.address.zip=411002;// update zip
console.log(user);


//*******Iterate the address
for (let k in user){
    if(k==='devices'){
        for(let j in user[k]){
        console.log(user[k][j]);
    }
}
}