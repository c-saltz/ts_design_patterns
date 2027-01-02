// Creatational Patterns
// --------------------------------------------------------------------------

// import { AmericanOriginFruitFactory, AsianOriginFruitFactory } from './creational_patterns/index'
// import { builderClient, factoryClient, fruitClient, prototypeClient, singletonClient } from './creational_patterns/examples'

// Creational Patterns
// console.log('\nDemo: builder')
// builderClient()

// console.log('\nDemo: factory method')
// factoryClient()

// console.log('\nDemo: abstract factory')
// fruitClient(new AsianOriginFruitFactory());
// fruitClient(new AmericanOriginFruitFactory());

// console.log('\nDemo: prototype')
// prototypeClient()

// console.log('\nDemo: singleton')
// singletonClient()

// --------------------------------------------------------------------------
// Structural Patterns
// --------------------------------------------------------------------------

// import { adapterClient, compositeClient, decoratorClient, facadeClient } from './structural_patterns/examples'

// console.log('\nDemo: adapter');
// adapterClient();


// console.log('\nDemo: composite');
// compositeClient();

// console.log('\nDemo: decorator');
// decoratorClient();

// console.log('\nDemo: facade');
// facadeClient();

// --------------------------------------------------------------------------
// Behavioral Patterns
// --------------------------------------------------------------------------

import { commandClient, iteratorClient, mediatorClient, observerClient, stateClient, strategyClient, templateMethodClient } from './behavioral_patterns/examples'

console.log('\nDemo: iterator');
iteratorClient();

console.log('\nDemo: state');
stateClient();

console.log('\nDemo: template method');
templateMethodClient();

console.log('\nDemo: command');
commandClient();

console.log('\nDemo: mediator');
mediatorClient();

console.log('\nDemo: observer');
observerClient();

console.log('\nDemo: strategy');
strategyClient();