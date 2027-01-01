export abstract class Post {
    abstract post() : void;
}

export class InstagramPost extends Post {
    
    post(): void {
        console.log("Posting to instagram");
    }
}

export class TikTokPost extends Post {

    post() : void {
        console.log("Posting to TikTok")
    }
}

export class TwitterPost extends Post {

    post() : void {
        console.log("Posting to Twitter")
    }
}

// Facade
export class FacadePublisher {
    private ig = new InstagramPost();
    private tt = new TikTokPost();
    private twt = new TwitterPost();

    publish() : void {
        this.ig.post();
        this.tt.post();
        this.twt.post();
    }
}