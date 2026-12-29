//* Basically a bucket of items to draw.
class ItemsRemaining {
    //Useful for debugging.
    #remaining = 0;
    constructor () {
        this.gameItems = new Map();
    }

    getRemaining() {
        return this.#remaining;
    }

    listOfAll() {
        let message = 'You pulled ' + this.#remaining + ' items:\r\n';
        for (const item of this.gameItems.values()) {
            message += item.text + '\r\n';
        }
        return message;
    }

    /** Randomly selects an item from the map, removes it from the map, and returns it. */
    takeOne() {
        if(this.gameItems.size === 0) {
            return null;
        }
        const remainingItems = [...this.gameItems.keys()];
        const selectedIndex = remainingItems[Math.floor(Math.random() * remainingItems.length)];
        const selectedItem = this.gameItems.get(selectedIndex);
        this.gameItems.delete(selectedIndex);
        this.#remaining--;
        console.log(`${this.#remaining} left.`);
        return {key: selectedIndex, value: selectedItem};
    }

    addOne({key, value}) {
        if(this.gameItems.has(key) == false) {
            this.#remaining++;
        }
        this.gameItems.set(key, value);
    }

    /** Loads the container of items from localStorage.*/
    loadItems() {
        let n = 1; //The loop runs from [1...count inclusive]
        let itemToAdd = localStorage.getItem(n);
        while(itemToAdd !== null) {
            this.gameItems.set(Number(n), Item.fromStored(itemToAdd));
            n++;
            itemToAdd = localStorage.getItem(n);
        }
        //n is 1 more than the number of items you have.
        this.#remaining = n-1;
    }
    
    /** Replaces the contents with items parsed from text (one per line). Throws if any line is invalid. */
    loadItemsFromText(text) {
        const newItems = text
            .split(/\r?\n/)
            .filter(line => line.trim() !== "")
            .map(line => Item.fromString(line));   // throws before anything changes

        this.resetItems();
        newItems.forEach((item, i) => this.addOne({ key: i + 1, value: item }));
        //TODO: Don't I have to load these into localStorage?
    }
    
    static constructNewList() {
        const newList = new ItemsRemaining();
        return newList;
    }
    
    /** Show the items you've pulled so far. */
    static showListSoFar(itemsPulled) {
        renderItems(document.getElementById("listSoFar"), [...itemsPulled.gameItems.values()], false);
        getListSoFarContainer().style.display = "block";
        document.getElementById("btnListSoFar").style.display = "none";
        document.getElementById("btnHideList").style.display = "";
    }

    /** Hide the list of items you've pulled so far. */
    static hideListSoFar() {
        getListSoFarContainer().style.display = "none";
        document.getElementById("btnListSoFar").style.display = "";
        document.getElementById("btnHideList").style.display = "none";
    }

    resetItems() {
        this.gameItems.clear();
        this.#remaining = 0;
    }
}
