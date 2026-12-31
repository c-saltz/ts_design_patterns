export class Animal {
    Speak() {
        console.log('This animal makes a sound.');
    }
}

export class Owl extends Animal {
    Speak() {
        super.Speak();
        console.log('WOOT');
    }
}

