import { FacadePublisher, IceCream, Instagram, Publisher, Roster, Sprinkles, Syrup, TeamMember, TikTok, TikTokAdapter } from './index'

export function adapterClient() {
    let publisher = new Publisher();
    let ig = new Instagram();

    publisher.publishContentOnPlatform(ig);

    // Using the Adapter
    let tt = new TikTok();
    let ttAdapter = new TikTokAdapter(tt);
    publisher.publishContentOnPlatform(ttAdapter);
}

export function compositeClient() {
    let member1 = new TeamMember("Jack Roket", 5, "Forward");
    let member2 = new TeamMember("Bob Will", 3, "Point Guard");
    let member3 = new TeamMember("Billy Banks", 29, "Shooting Guard");

    let roster = new Roster("Bobcats");
    roster.add(member1);
    roster.add(member2);
    roster.add(member3);

    roster.printMemberInfo();
}

export function decoratorClient() {
    let iceCream = new IceCream('Chocolate');

    let iceCreamWithSprinkles = new Sprinkles(iceCream);
    iceCreamWithSprinkles.makeIceCream()

    let iceCreamWithSprinklesAndChocolate = new Syrup(iceCreamWithSprinkles);
    iceCreamWithSprinklesAndChocolate.makeIceCream();
}

export function facadeClient() {
    const pub = new FacadePublisher();
    pub.publish()
}