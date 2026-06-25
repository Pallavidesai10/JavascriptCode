

//OOP:
//1. inheritnace: yes
//2. method overriding: yes
//3. object/class: yes
//4. encapsulation: yes
//5. public-private: yes
//6. abstraction/interface: NO
//7. method/const... overloading: NO

class Car{
    static wheel= 4;
    min_speed= 100;

    //private var/method
    #password= 'Test@123'

    getPassword(){
        return this.#password;
    }

    #engine(){
        console.log('car engine data');

    }

    getEngine(){
        return this.#engine();
    }

    start(){
        console.log('car- start');
        console.log(this.#password);
    }

    stop(){
        console.log('car- stop');
    }

    refuel(){
        console.log('car- refuel');
    }

    data= ()=>console.log('Hello cars');
};

// let car= new Car();
// console.log(car.getPassword()); 
// car.getEngine();
// car.data();
// console.log(Car.wheel);

class BMW extends Car{
    min_speed= 200;

    start(){
        console.log('BMW- start');
    }
    autoParking() {
        console.log('bmw -- auto parking');
    }
};

class Audi extends Car{
    theftSafety(){
        console.log('audi- theftsafety');
    }
};

/* let bmw= new BMW;
bmw.start();// overridden
bmw.stop();// inheritted
bmw.autoParking();//individual

let audi= new Audi;
audi.theftSafety();
audi.getEngine();
audi.refuel(); */

export { Car, BMW, Audi };

