// Component Interface
abstract class Package {
    abstract ship() : void;
    abstract deliver(): void;
    abstract allowShipping(): void;
}

// Mediator Interface
abstract class Mediator {
    abstract canShip(pack: Package) : boolean;
    abstract notifyAboutDelivery() : void;
}

// Concrete Components
export class FedExPackage extends Package {
    mediator: Mediator;

    constructor(mediator: Mediator) {
        super();
        this.mediator = mediator;
    }

    ship(): void {
        if (this.mediator.canShip(this)) {
            console.log("FedEx Package shipping blocked ... waiting.");
        }
    }

    deliver(): void {
        console.log("Deliverying FedEx package");
        this.mediator.notifyAboutDelivery();
    }

    allowShipping(): void {
        console.log("FedEx Package: ready to ship.");
        this.ship();
    }
}
export class UPSPackage extends Package {
    mediator: Mediator;

    constructor(mediator: Mediator) {
        super();
        this.mediator = mediator;
    }

    ship(): void {
        if (this.mediator.canShip(this)) {
            console.log("UPS Package shipping blocked ... waiting.");
        }
    }

    deliver(): void {
        console.log("Deliverying UPS package");
        this.mediator.notifyAboutDelivery();
    }

    allowShipping(): void {
        console.log("UPS Package: ready to ship.");
        this.ship();
    }
}

// Concrete Mediator
export class PackageManager extends Mediator {
    isPackagePacked: boolean;
    packages: Package[] = [];
    
    constructor(isPackagePacked: boolean) {
        super();
        this.isPackagePacked = isPackagePacked;
    }

    canShip(pack: Package): boolean {
        if (this.isPackagePacked) {
            this.isPackagePacked = false;
            return true;
        } else {
            this.packages.push(pack);
            return false;
        }
    }

    //if the package is ready to be shipped
    notifyAboutDelivery(): void {
        if (!this.isPackagePacked) {
            this.isPackagePacked = true;
        }

        if (this.packages.length > 0) {
            let firstPackage = this.packages[0];
            //remove the 1st item from array
            this.packages.shift();
            //allow the 1st package to be shipped
            firstPackage?.allowShipping();
        }
    }
}