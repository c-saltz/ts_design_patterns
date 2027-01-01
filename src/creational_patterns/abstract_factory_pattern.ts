export abstract class Apple {
    abstract color(): void;
}

export abstract class Grapes {
    abstract color(): void;
}

export class FujiApple extends Apple {
    color(): void {
        console.log("Fuji apples are red")
    }
}

export class GrannySmithApple extends Apple {
    color(): void {
        console.log("Granny smith apples are green")
    }
}

export class CottonCandyGrapes extends Grapes {
    color(): void {
        console.log("Cotton candy grapes are yellow")
    }
}

export class KoshuGrapes extends Grapes {
    color(): void {
        console.log("Koshu grapes are pink")
    }
}

export abstract class FruitFactory {
    abstract createApple(): Apple;
    abstract createGrapes(): Grapes;
}

// concrete factories
export class AmericanOriginFruitFactory extends FruitFactory {
    createApple(): Apple {
        return new GrannySmithApple();
    }

    createGrapes(): Grapes {
        return new CottonCandyGrapes();
    }
}

export class AsianOriginFruitFactory extends FruitFactory {
    createApple(): Apple {
        return new FujiApple();
    }

    createGrapes(): Grapes {
        return new KoshuGrapes();
    }
}