export abstract class Member {
    abstract printMemberInfo() : void;
}

// Leaf
export class TeamMember extends Member {
    name: string;
    teamNumber: number;
    position: string;

    constructor(name: string, teamNumber: number, position: string) {
        super();
        this.name = name;
        this.teamNumber = teamNumber;
        this.position = position;
    }

    printMemberInfo(): void {
        console.log(`
            Name: ${this.name}, 
            Team: ${this.teamNumber},
            Position: ${this.position}
        `);
    }
}

// Composite
export class Roster extends Member {
    members: Member[] = [];
    name: string;

    constructor(name: string) {
        super();
        this.name = name;
    }

    printMemberInfo(): void {
        console.log(`Roster Name: ${this.name}`)
        for (let i = 0; i < this.members.length; i ++) {
            this.members[i]?.printMemberInfo();
        }
    }

    add(m: Member) : void {
        this.members.push(m);
    }
}