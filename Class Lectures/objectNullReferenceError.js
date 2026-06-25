let admin = {
    name: 'Tom',
    age: 40,
    city: 'NY',
    isActive: true
};

console.log(admin);

admin=null;

console.log(admin);
console.log(admin.name);// Type error- Cannot read properties of null.