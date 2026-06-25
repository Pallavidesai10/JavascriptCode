
class employee{

    //class variable= global variable
    name;
    age;
    salary;
    isPermanant;
    
//only one constructor is allowed...
constructor(name, age, salary, isPermanant){
    this.name= name;
    this.age= age;
    this.salary= salary;
    this.isPermanant= isPermanant;
};


//methods

study(){
    console.log(`${this.name} is studying here`);
};

getInfo(){
    console.log(`${this.name}, ${this.age}, ${this.salary}, ${this.isPermanant}`);
};
}

//Object of the employee class using new keyword

//object1
let employee1= new employee('Pallavi', 29, 20, true);

console.log(employee1.name, employee1.age);

employee1.study();

employee1.getInfo();

//object2
let employee2= new employee('Ram', 32, 23, true);

employee2.study();
employee2.getInfo();
