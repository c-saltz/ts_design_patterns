export class Train {
    name: string;
    location: string;
    passengers: string[];

    constructor(name: string, location: string, passengers: string[]) {
        this.name = name;
        this.location = location;
        this.passengers = passengers;
    }
}

// Command Interface
abstract class Command {
    abstract execute(train: Train): void;
}

// Concreate classes
export class AddPassengerCommand extends Command {
    passenger : string;

    constructor(passenger: string) {
        super();
        this.passenger = passenger
    }

    execute(train: Train): void {
        train.passengers.push(this.passenger);
        console.log("Added: ", this.passenger);
    }
}
export class MoveTrainCommand extends Command {
    location : string;

    constructor(location: string) {
        super();
        this.location = location
    }

    execute(train: Train): void {
        train.location = this.location;
        console.log("Moved to: ", this.location);
    }
}

// Invoker
export class Invoker {
    command! : Command;

    setCommand(command: Command) {
        this.command = command;
    }

    executeCommand(train: Train) {
        this.command.execute(train);
    }
}