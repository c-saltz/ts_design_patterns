// Base decorator
export abstract class IceCreamDecorator {
    abstract makeIceCream() : void;
}

// Component Interface
export abstract class AbstractIceCream {
    abstract addToppings() : string;
}

// Concreate component
export class IceCream extends AbstractIceCream {
    flavor: string; 

    constructor(flavor: string) {
        super();
        this.flavor = flavor;
    }
    
    addToppings() : string {
        return "2 scoops of " + this.flavor
    }
}

// Concreate decorator
export class Sprinkles extends IceCreamDecorator {
    iceCream: AbstractIceCream;

    constructor(iceCream: AbstractIceCream) {
        super();
        this.iceCream = iceCream;
    }

    addToppings() : string {
        return this.iceCream.addToppings() + " + sprinkles"
    }

    makeIceCream(): void {
        console.log("Your order")
        console.log(this.addToppings())
        console.log()
    }
}

// Concreate decorator
export class Syrup extends IceCreamDecorator {
    iceCream: AbstractIceCream;

    constructor(iceCream: AbstractIceCream) {
        super();
        this.iceCream = iceCream;
    }

    addToppings() : string {
        return this.iceCream.addToppings() + " + chocolate syrup"
    }

    makeIceCream(): void {
        console.log("Your order")
        console.log(this.addToppings())
        console.log()
    }
}
