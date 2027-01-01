import { AmericanOriginFruitFactory, AsianOriginFruitFactory } from './creational_patterns/index'
import { builderClient, factoryClient, fruitClient } from './creational_patterns/examples'

console.log('\nDemo: builder')
builderClient()

console.log('\nDemo: factory method')
factoryClient()

console.log('\nDemo: abstract factory')
fruitClient(new AsianOriginFruitFactory());
fruitClient(new AmericanOriginFruitFactory());