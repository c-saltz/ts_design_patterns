// - Allows you to traverse through elements of a collection
// - Hides the underlying structure (list, stack, etc.)
abstract class AbstractIterator {
    abstract next(): TeamMember | undefined;
    abstract hasNext(): boolean;
}

abstract class Aggregator {
    abstract getIterator(): AbstractIterator;
}

export class TeamMember {
    name: string;
    teamNumber: number;
    position: string;

    constructor(name: string, teamMember: number, position: string) {
        this.name = name;
        this.teamNumber = teamMember;
        this.position = position;
    }

    printMemberInfo(): void {
        console.log('Name: %s, Team: %s, Position: %s', this.name, this.teamNumber, this.position);
    }
}

class TeamMemberIterator extends AbstractIterator {

    teamMembers: TeamMember[];
    index: number = 0;

    constructor(teamMember: TeamMember[]) {
        super()
        this.teamMembers = teamMember;
    }

    hasNext(): boolean {
        return this.index < this.teamMembers.length;
    }

    next(): TeamMember | undefined{
        if (!this.hasNext()) {
            return undefined;
        }
        return this.teamMembers[this.index++];
    }

    getIterator(): AbstractIterator {
        return this
    }
}

// Concrete Collection
export class IteratorPatternRoster extends Aggregator {
    teamMember: TeamMember[];

    constructor(teamMembers: TeamMember[]) {
        super();
        this.teamMember = teamMembers;
    }

    getIterator(): TeamMemberIterator {
        return new TeamMemberIterator(this.teamMember);
    }
}