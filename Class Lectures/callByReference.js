let user = {
    name: 'pratik',
    age: 30,
    city: 'LA'
};

let dept = {
    name: 'admin',
    HOD: 'Sushant'
};

function userData(userobj, userdept){
    userobj.name= 'Akash',// update
    userdept.HOD= 'Greg'//update
    userobj.zip= 412101// adding
}

userData(user, dept);// Callby Ref
console.log(user);
console.log(dept);