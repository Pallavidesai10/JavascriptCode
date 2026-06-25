let emp1= {
    fName: 'Pallavi',
    lName: 'Desai',
    age: 28,
    email: 'p@gmail.com',
    address:{                               //Address is nested object
        flat: 102,
        building: 'sukhwani',
        zip: 411002
    }
};

let emp2={
    fName: 'Ram',
    lName: 'Desai',
    age: 33,
    email: 'r@gmail.com'
};

let emp3={
    fName: 'krupali',
    lName: 'ahire',
    age: 30,
    email:'k@gmail.com'
};

let emp4={
fName:'Umesh',
lName: 'ahire',
isActive: true
}


console.log(emp1);
console.log(emp1.address.building);
console.log(emp2.fName);

emp1.age=29;               //update age
console.log(emp1.age);

emp1=emp2;//Ram
emp2=emp3;//Krupali
emp3=emp4;//Umesh
emp4=emp1;//Ram
emp3=emp1;//Ram

console.log(emp1);//Ram
console.log(emp2);//Krupali
console.log(emp3);//Ram
console.log(emp4);//Ram
