// Abstract product
export abstract class Furniture {
    public abstract assemble(): void;
}

// Concrete products
export class Chair extends Furniture {
    public assemble(): void {
        console.log('Assembling a chair.')
    }
}
export class Desk extends Furniture {
    public assemble(): void {
        console.log('Assembling a desk.')
    }
}

export abstract class FurnitureFactory {
    public abstract createFurniture(type: string): Furniture;
}

export class ConcreteFurnitureFactory extends FurnitureFactory {
    public createFurniture(type: string): Furniture {
        switch (type) {
            case 'chair':
                return new Chair();
            case 'desk':
                return new Desk();
        }

        throw new Error(`Furniture type ${type} is not supported.`)
    }
}