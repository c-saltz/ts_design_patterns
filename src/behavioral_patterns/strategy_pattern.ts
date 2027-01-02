abstract class Animal {
    abstract makeSound() : string;
}

// Concrete objects
export class Cat extends Animal {
    makeSound(): string {
        return "Meow";
    }
}
export class Dog extends Animal {
    makeSound(): string {
        return "Hong hong";
    }
}

// Strategy interface
abstract class Strategy {
    abstract execute(): string;
}

// Concrete strategy
export class SpeakStrategy extends Strategy {
    animal: Animal;

    constructor(animal: Animal) {
        super()
        this.animal = animal;
    }

    execute(): string {
        return this.animal.makeSound();
    }
}

export class BarkStrategy extends Strategy {
    animal: Animal;

    constructor(animal: Animal) {
        super()
        this.animal = animal;
    }

    execute(): string {
        return this.animal.makeSound();
    }
}

// Context
export class Context {
    strategy: Strategy;

    constructor(strategy: Strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: Strategy) {
        this.strategy = strategy;
    }

    executeStrategy(): string {
        return this.strategy.execute();
    }
}