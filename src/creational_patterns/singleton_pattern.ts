export class Database {
    private static instance: Database;

    private constructor() {}

    static getInstance(): Database {
        if (!Database.instance) {
            console.log("Creating a single DB.");
            Database.instance = new Database()
        } else {
            console.log("DB has been created.")
        }
        return this.getInstance;
    }
}