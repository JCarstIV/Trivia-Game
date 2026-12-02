const itemsEl = document.getElementById("leaderboard");

function createItem(item) {

    const li = document.createElement("li");

    li.textContent = item.time;

    return li;
}

async function getData() {

    const request = await fetch("/leaderboard");

    const items = await request.json();

    for (const item of items) {

        const itemEl = createItem(item);

        itemsEl.appendChild(itemEl);
    }
}

getData();