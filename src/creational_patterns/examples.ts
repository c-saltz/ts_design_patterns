import { BurgerBuilder, Circle, ConcreteFurnitureFactory, Database, FruitFactory } from './index';

// Builder
export function builderClient() {
    const everythingBurgerBuilder = new BurgerBuilder('Everything');
    everythingBurgerBuilder.addCheese().addBacon().addLettuce().addTomato();
    const everythignBurger = everythingBurgerBuilder.build();
    console.log(everythignBurger.showDetails())
}

// Factory Method
export function factoryClient() {
    const factory = new ConcreteFurnitureFactory();

    const chair = factory.createFurniture('chair');
    chair.assemble();

    const desk = factory.createFurniture('desk');
    desk.assemble();
}

// Abstract Factory
export function fruitClient(factory: FruitFactory) {
    const apple = factory.createApple();
    apple.color();
    const grapes = factory.createGrapes();
    grapes.color();
}

// Prototype
export function prototypeClient(){
    const greenCircle = new Circle('green');
    const greenCircleClone = greenCircle.clone();

    greenCircle.print()
    greenCircleClone.print()
}

// Singleton
export function singletonClient() {
    for (let i = 0; i < 5; i++) {
        Database.getInstance();
    }
}