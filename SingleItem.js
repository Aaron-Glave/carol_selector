//* A data structure for items with a descriptive name and an imageUrl for their picture.
class Item {
    constructor(text, imageUrl = null, id = crypto.randomUUID()) {
        text = String(text ?? '').trim();
        if (text === '') throw new Error('Item description cannot be empty.');
        this.id = id;
        this.text = text;
        this.imageUrl = imageUrl || null;
    }
    withImage(url) { return new Item(this.text, url, this.id); }
    toJSON() { return { id: this.id, text: this.text, imageUrl: this.imageUrl }; }
    static fromStored(raw) {
        try {
            const o = JSON.parse(raw);
            if (o && typeof o === 'object') return new Item(o.text, o.imageUrl, o.id);
        } catch (e) {}
        return new Item(raw);
    }
}

/** Drive links become thumbnail URLs. Other http(s) links are kept as typed. */
function normalizeImageUrl(link) {
    link = link.trim();
    if (link.includes('drive.google.com')) {
        const id = extractDriveId(link);
        return id ? driveImageUrl(id) : null;
    }
    return /^https?:\/\//i.test(link) ? link : null;
}

function imageLoads(url) {
    return new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => resolve(true);
        probe.onerror = () => resolve(false);
        probe.src = url;
    });
}
