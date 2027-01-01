import { Instagram, Publisher, TikTok, TikTokAdapter } from './index'

export function adapterClient() {
    let publisher = new Publisher();
    let ig = new Instagram();

    publisher.publishContentOnPlatform(ig);

    // Using the Adapter
    let tt = new TikTok();
    let ttAdapter = new TikTokAdapter(tt);
    publisher.publishContentOnPlatform(ttAdapter);
}