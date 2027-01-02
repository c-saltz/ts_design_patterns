// Observer interface
abstract class Observer {
    abstract update(mediaFiles: string[]): void;
}

// Subject interface
abstract class Subject {
    abstract attach(observer: Observer) : void;
    abstract detach(observer: Observer) : void;
    abstract notify(mediaFiles: string[]) : void;
}

// Concrete subject
export class MediaLibrary extends Subject {
    // Maintain the list of observers
    observers: Observer[] = [];
    mediaFiles: string[] = [];

    attach(observer: Observer) {
        console.log('Subject: attached an observer.');
        this.observers.push(observer);
    }

    detach(observer: Observer): void {
        const index = this.observers.indexOf(observer);
        if (index === -1) {
            return console.log('Observer does not exist');
        }

        this.observers.splice(index, 1);
        console.log('Subject: detached obsever.');
    }

    addMediaPlayer(media: string) {
        this.mediaFiles.push(media);
        this.notify();
    }

    notify(): void {
        this.observers.forEach(observer => observer.update(this.mediaFiles));
    }
}

export class MediaPlayer extends Observer {
    update(mediaFiles: string[]): void {
        console.log("Observer: playing %s", mediaFiles[mediaFiles.length - 1]);
    }
}