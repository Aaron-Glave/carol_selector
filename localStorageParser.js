function DebugLocalStorage(passedList) {
    console.log(localStorage);
    passedList.loadItems();
    console.log(passedList);
}

/* ---------- Setup list: state and storage ---------- */

const editableItems = [];   // Item objects shown in the setup list

function saveItems() {
    localStorage.clear();
    editableItems.forEach((item, i) => localStorage.setItem(i + 1, JSON.stringify(item)));
}

function loadItemsFromStorage() {
    editableItems.length = 0;
    let n = 1, raw = null;
    while ((raw = localStorage.getItem(n)) !== null) {
        editableItems.push(Item.fromStored(raw));
        n++;
    }
}

/*  Setup list: rendering and editing. */
function renderItems(container, items, editable) {
    container.replaceChildren();
    items.forEach(item => {
        const row = document.createElement('div');
        row.id = `item-${item.id}`;
        row.className = 'itemRow';
        row.classList.add('shiny-green');

        if (item.imageUrl) {
            const img = document.createElement('img');
            img.src = item.imageUrl;
            img.alt = item.text;
            img.width = 60;
            row.append(img);
        }

        const label = document.createElement('span');
        label.textContent = item.text;   // textContent, not innerHTML: safe for any typed text
        row.append(label);

        if (editable) {
            const imgBtn = document.createElement('button');
            imgBtn.textContent = item.imageUrl ? 'Change image' : 'Add image';
            imgBtn.onclick = () => addImageTo(item.id);

            const delBtn = document.createElement('button');
            delBtn.textContent = 'Remove';
            delBtn.onclick = () => removeItem(item.id);

            row.append(' ', imgBtn, ' ', delBtn);
        }
        container.append(row);
    });
}

function refreshSetupList() {
    renderItems(document.getElementById('itemList'), editableItems, true);
    saveItems();
}

function addTextItem() {
    const box = document.getElementById('newText');
    try {
        editableItems.push(new Item(box.value));
    } catch (e) {
        alert(e.message);
        return;
    }
    box.value = '';
    box.focus();
    refreshSetupList();
}

async function addImageTo(id) {
    const link = prompt('Paste the image address (Google Drive share link or any image URL):');
    if (!link) return;
    const url = normalizeImageUrl(link);
    if (!url || !(await imageLoads(url))) {
        alert('That image could not be loaded. Check the link, and that a Drive file is shared with "Anyone with the link".');
        return;
    }
    const i = editableItems.findIndex(item => item.id === id);
    editableItems[i] = editableItems[i].withImage(url);
    refreshSetupList();
}

function removeItem(id) {
    const i = editableItems.findIndex(item => item.id === id);
    editableItems.splice(i, 1);
    refreshSetupList();
}

/* ---------- Game flow ---------- */

function hideSetup() {
    document.getElementById("setUp").style.display = "none";
}

/** Starts the game from the saved list of items. 
    Note that the class ItemsRemaining must be loaded before these functions are loaded.*/
function startGame(itemsRemainig, itemsPulled) {
    itemsRemainig.resetItems();
    itemsPulled.resetItems();
    itemsRemainig.loadItems();
    document.getElementById("setUp").style.display = "none";
    document.getElementById("playGame").style.display = "block";
}

function reset_pick(start_string, myItemsRemaining, itemsPulled) {
    ItemsRemaining.hideListSoFar();
    document.getElementById("setUp").style.display = "block";
    document.getElementById("playGame").style.display = "none";
    document.getElementById("selectedItem").textContent = start_string;
    document.getElementById("selectedImage").style.display = "none";
}

function isListSoFarVisible() {
    return document.getElementById("listSoFarContainer").style.display == "none";
}

function getListSoFarContainer() {
    return document.getElementById("listSoFarContainer");
}

function myPull(start_string, myItemsRemaining, itemsPulled) {
    ItemsRemaining.hideListSoFar();

    const pulled_item = myItemsRemaining.takeOne();
    if(pulled_item !== null) {
        const item = pulled_item.value;
        document.getElementById("selectedItem").textContent = item.text;
        const img = document.getElementById("selectedImage");
        if (item.imageUrl) {
            img.src = item.imageUrl;
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
        itemsPulled.addOne(pulled_item);
    } else {
        alert("You drew every item.\nHit OK to edit the list of items or restart the game.");
        reset_pick(start_string, myItemsRemaining, itemsPulled);
    }
}

/** Show the items you've pulled so far. */
/*
function showListSoFar(itemsPulled) {
    renderItems(document.getElementById("listSoFar"), [...itemsPulled.gameItems.values()], false);
    getListSoFarContainer().style.display = "block";
    document.getElementById("btnListSoFar").style.display = "none";
    document.getElementById("btnHideList").style.display = "";
}

function hideListSoFar() {
    getListSoFarContainer().style.display = "none";
    document.getElementById("btnListSoFar").style.display = "";
    document.getElementById("btnHideList").style.display = "none";
} // */
