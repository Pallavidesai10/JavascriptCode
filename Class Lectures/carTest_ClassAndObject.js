import { Car, Audi, BMW } from "./carDesign_classAndObjects.js";

let bmw = new BMW();
bmw.stop();//inherited
bmw.refuel();//inherited
bmw.start();//overridden
bmw.autoParking();//individual
console.log(bmw.min_speed);

let audi= new Audi;
audi.theftSafety();
audi.getEngine();
audi.refuel();
console.log(audi.min_speed);

let car = new Car();
car.start();
car.stop();
car.refuel();
console.log(Car.wheel);