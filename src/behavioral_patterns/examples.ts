import { AddPassengerCommand, BarkStrategy, Cat, CircleState, Context, Dog, FedExPackage, Invoker, IteratorPatternRoster, MediaLibrary, MediaPlayer, MoveTrainCommand, PackageManager, RectangleState, SUV, Sedan, Shape, SpeakStrategy, TeamMember, Train, UPSPackage } from "../behavioral_patterns";

export function iteratorClient() {
    let m1 = new TeamMember("Jon", 22, "Forward");
    let m2 = new TeamMember("Jack", 25, "Point Guard");
    let m3 = new TeamMember("James", 33, "Shooting Guard");

    let roster = new IteratorPatternRoster([m1, m2, m3]);
    let iter = roster.getIterator();

    while (iter.hasNext()) {
        iter.next()?.printMemberInfo();
    }
}

export function stateClient() {
    let circle = new Shape(new CircleState());
    circle.draw();
    circle.erase();

    let rectangle = new Shape(new RectangleState());
    rectangle.draw();
    rectangle.erase();
}

export function templateMethodClient() {
    let sedan = new Sedan();
    sedan.run();

    let suv = new SUV();
    suv.run();
}

export function commandClient() {
    let train = new Train("ChooChoo", "Bkk", []);

    let addPassengerCommand = new AddPassengerCommand("Alice");
    let moveTrainCommand = new MoveTrainCommand("Station B");

    let invoker = new Invoker();
    invoker.setCommand(addPassengerCommand);
    invoker.executeCommand(train);
    invoker.setCommand(moveTrainCommand);
    invoker.executeCommand(train);
}

export function mediatorClient() {
    let packageManager = new PackageManager(true);

    let upsPackage = new UPSPackage(packageManager);
    let fedexPackage = new FedExPackage(packageManager);

    upsPackage.ship();
    fedexPackage.ship();
    upsPackage.deliver();
    fedexPackage.deliver();
}

export function observerClient() {
    let lib = new MediaLibrary();

    let p1 = new MediaPlayer();
    lib.attach(p1);

    let p2 = new MediaPlayer();
    lib.attach(p2);

    let p3 = new MediaPlayer();
    lib.attach(p3);

    lib.addMediaPlayer("video.mp4");
    lib.addMediaPlayer("video.mp3");

    lib.detach(p2)
}

export function strategyClient() {
    let cat = new Cat();
    let dog = new Dog();

    let speakStrategy = new SpeakStrategy(cat);
    let barkStrategy = new BarkStrategy(dog);

    let context = new Context(speakStrategy);
    console.log(context.executeStrategy());

    context.setStrategy(barkStrategy);
    console.log(context.executeStrategy());
}