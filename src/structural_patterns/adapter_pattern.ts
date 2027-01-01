// What?
// - Bridge between 2 incompatible classes
// - Uses a single interface to join different functionalities together
// - Both sides are unaware that there is an adapter
// When?
// - Want to use a specific class but it's incompatible with the rest
// - Want to reuse subclasses that do not have common functionality
// Types
// - Object adapter: 
//        Implements interface one object and wraps the other object into itself.
// - Class adapter: 
//        The adapter inherits from both objects at the same time. 
//        Only work in the languages that allow multiple inheritance. 

export abstract class Platform {
    abstract postMedia(): void
}

export class Publisher {
    constructor () {}

    publishContentOnPlatform(platform: Platform) {
        console.log("Ready to post")
        platform.postMedia()
    }
}

export class Instagram extends Platform {
    postMedia(): void {
        console.log("Published on IG")
    }
}

// Incompatible services
export class TikTok {
    constructor() {}

    scheduleMedia() {
        console.log("Ready to schedule your post")
    }
}

// Adapter
export class TikTokAdapter extends Platform {
    tikTok: TikTok
    constructor(tikTok: TikTok) {
        super()
        this.tikTok = tikTok;
    }

    postMedia(): void {
        this.tikTok.scheduleMedia()
        console.log("Adapter has posted to TikTok")
    }
}