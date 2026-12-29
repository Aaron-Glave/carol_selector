/* A data structure for items with a descriptive name and an imageUrl for their picture.
 * All fields are constant. You can use an item's ID field to identify and search for it. 
 * Depends on ImageLinks.js for the normalizeImageUrl(...) function. */
class Item {
    constructor(text, imageUrl = null, id = null) {
        const cleaned = String(text ?? '').replace(/^[\u200B\u200C\uFEFF\s]+|[\u200B\u200C\uFEFF\s]+$/g, '');
        if (cleaned === '') throw new Error('Item description cannot be empty.');
        this.id = id ?? crypto.randomUUID();
        this.text = cleaned;
        this.imageUrl = imageUrl || null;
        Object.freeze(this);
    }
    
    //Converts the saved object into a developer-friendly line.
    toLine() {
        if (this.imageUrl) return `${this.text}|${this.imageUrl}`;
        return this.text.includes('|') ? this.text + '|' : this.text;  // trailing | keeps a pipe in the name from being read as an image
    }

    
    //Methods to edit an existing object
    withImage(url) { return new Item(this.text, url, this.id); }
    withNewText(newText) { return new Item(newText, this.imageUrl, this.id); }
    
    //Methods to help you store and load items based on their JSON representations
    toJSON() { return { id: this.id, text: this.text, imageUrl: this.imageUrl }; }
    static fromStored(raw) {
        let o = null;
        try { o = JSON.parse(raw); } catch (e) {}
        if (o && typeof o === 'object') return new Item(o.text, o.imageUrl, o.id);
        return new Item(raw); // old plain-string entries
    }
    
    static fromString(iString) {
        let parsed = iString.split('|');
        if (parsed.length == 1) return new Item(iString);
        let imageUrl = parsed[parsed.length - 1].trim();
        let name = parsed.slice(0, -1).join('|');
        if (imageUrl !== '') {
            imageUrl = normalizeImageUrl(imageUrl);
            if (!imageUrl) throw new Error('Unrecognized image link.');
        }
        return new Item(name, imageUrl);
    }
}
