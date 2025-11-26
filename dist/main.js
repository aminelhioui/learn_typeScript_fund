"use strict";
class Voiture {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Engine started");
        console.log("Car engine started");
    }
}
const maVoiture = new Voiture("Peugeot", "208", 2023);
maVoiture.start();
