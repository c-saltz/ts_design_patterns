export class Burger {
    name: string;
    cheese: boolean;
    bacon: boolean;
    lettuce: boolean;
    tomato: boolean;

    constructor(
        name: string, 
        cheese: boolean, 
        bacon: boolean,
        lettuce: boolean,
        tomato: boolean
    ) {
        this.name = name;
        this.cheese = cheese;
        this.bacon = bacon;
        this.lettuce = lettuce;
        this.tomato = tomato;
    }

    showDetails() : string {
        let details = this.name + " burger has: ";
        if (this.cheese) {
            details += 'cheese, ';
        }
        if (this.bacon) {
            details += 'bacon, ';
        }
        if (this.lettuce) {
            details += 'lettuce, ';
        }
        if (this.tomato) {
            details += 'tomato.'
        }
        return details;
    }
}


export class BurgerBuilder {
    private name: string;
    private cheese: boolean = false;
    private bacon: boolean = false;
    private lettuce: boolean = false;
    private tomato: boolean = false;

    constructor(name: string) {
        this.name = name;
    }

    addCheese(): BurgerBuilder {
        this.cheese = true;
        return this;
    }

    addBacon(): BurgerBuilder {
        this.bacon = true;
        return this;
    }

    addLettuce(): BurgerBuilder {
        this.lettuce = true;
        return this;
    }

    addTomato(): BurgerBuilder {
        this.tomato = true;
        return this;
    }

    build(): Burger {
        return new Burger(
            this.name, 
            this.cheese, 
            this.bacon, 
            this.lettuce, 
            this.tomato
        );
    }
}