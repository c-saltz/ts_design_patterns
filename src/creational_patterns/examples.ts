import { BurgerBuilder, ConcreteFurnitureFactory } from './index';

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