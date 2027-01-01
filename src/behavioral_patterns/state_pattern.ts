abstract class ShapeState {
    abstract drawShape() : void;
    abstract eraseShape() : void;
}

// Concrete state
export class CircleState extends ShapeState {
    
    drawShape(): void {
        console.log("Drawing Circle");
    }

    eraseShape(): void {
        console.log("Erase Circle")
    }
}
export class RectangleState extends ShapeState {
    
    drawShape(): void {
        console.log("Drawing Rectangle");
    }

    eraseShape(): void {
        console.log("Erase Rectangle")
    }
}

// Context
export class Shape {
    state: ShapeState;

    constructor(state: ShapeState) {
        this.state = state;
    }

    draw(): void {
        this.state.drawShape();
    }

    erase(): void {
        this.state.eraseShape();
    }
}