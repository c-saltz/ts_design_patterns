import { Burger, BurgerBuilder } from './builder_pattern'

// Builder
export function builderClient() {
    const everythingBurgerBuilder = new BurgerBuilder('Everything');
    everythingBurgerBuilder.addCheese().addBacon().addLettuce().addTomato();
    const everythignBurger = everythingBurgerBuilder.build();
    console.log(everythignBurger.showDetails())
}