export abstract class Shape {
    abstract print(): void
    abstract clone(): Shape
}

export class Circle extends Shape {
    color: string;

    constructor(color: string){
        super();
        this.color = color
    }

    print(): void {
        console.log(`This circle is ${this.color}`)
    }

    clone(): Shape {
        console.log(`Cloning ${this.color} circle`)
        return new Circle(this.color)
    }
}