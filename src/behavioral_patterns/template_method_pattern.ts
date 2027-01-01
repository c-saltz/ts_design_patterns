abstract class Car {
    abstract drive(): void;

    startEngine(): void {
        console.log("start engine");
    }

    stopEngine(): void {
        console.log("stop engine");
    }

    // template method
    run(): void {
        this.startEngine();
        this.drive();
        this.stopEngine();
    }
}

export class Sedan extends Car {
    drive() {
        console.log("Driving a sedan now");
    }
}

export class SUV extends Car {
    drive() {
        console.log("Driving an SUV now");
    }
}