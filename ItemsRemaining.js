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

    resetItems() {
        this.gameItems.clear();
        this.#remaining = 0;
    }
}

function constructNewList() {
    const newList = new ItemsRemaining();
    return newList;
}
