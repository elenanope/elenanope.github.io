let windowSize = window.matchMedia("(width <= 800px)");
let isMobile = windowSize.matches;
let hasBeenMobile = false;
windowSize.addEventListener("change", (e) => {
    isMobile = e.matches;
    checkSize();
});

const blogDetail = document.getElementById('blog-detail');
async function changeBlogDetail(detailId) {
    const entry = await fetch(`./blog-entries/${detailId}.html`);
    blogDetail.innerHTML = await entry.text();
    if (isMobile) {
        searchInput.blur();
    }
}

const searchInput = document.getElementById('search-input');
const entriesContainer = document.getElementById('entries-container');
const entries = [...entriesContainer.children].slice(1);
const noResultText = document.getElementById('no-result');

let areResults = true;

if (searchInput != null) {
    searchInput.addEventListener("keydown", (e) => {
        var keyCode = e.code || e.key;
        if (keyCode == 'Enter') {
            searchEntries();
        }
    });
    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim() === "") {
            activateEntries(true);
            if (!noResultText.classList.contains("invisible")) {
                noResultText.classList.add("invisible");
                areResults = true;
            }
        }
    });

    checkSize();
}

function checkSize() {
    searchEntries();
    const helpMessage = "<p>to see the latest entries, select the search bar</p>";
    if(isMobile){
        if(!blogDetail.innerHTML.includes(helpMessage)){
            blogDetail.innerHTML += helpMessage;
        }
    }
    else{
        if(blogDetail.innerHTML.includes(helpMessage)){
            blogDetail.innerHTML = blogDetail.innerHTML.replace(helpMessage, '');
        }
    }
    if(isMobile && document.activeElement !== searchInput){
        activateEntries(false);
    }
    
    if (!hasBeenMobile && isMobile) {
        hasBeenMobile = true;

        activateEntries(false);
        searchInput.addEventListener("focus", () => {
            if (isMobile) {
                if (!areResults) {
                    noResultText.classList.remove("invisible");
                    return;
                }
                activateEntries(true);
            }
        });

        entriesContainer.addEventListener("pointerdown", (e) => {
            if (isMobile && entries.some(entry => entry.contains(e.target))) {
                e.preventDefault();
            }
        });

        searchInput.addEventListener("blur", () => {
            if (isMobile) {
                activateEntries(false);
                if (!noResultText.classList.contains("invisible")) {
                    areResults = false;
                    noResultText.classList.add("invisible");
                }
                else {
                    areResults = true;
                }
            }
        });
    }
}
function searchEntries() {
    const textToSearch = searchInput.value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const entriesText = entries.map((entryText) => entryText.textContent.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));

    let isResult = false;
    if (textToSearch === "") {
        activateEntries(true);

        isResult = true;
    }

    for (let i = 0; i < entries.length; i++) {
        if (entriesText[i].includes(textToSearch)) {
            if (entries[i].classList.contains("invisible")) {
                entries[i].classList.remove("invisible");
            }
            isResult = true;
        }
        else {
            entries[i].classList.add("invisible");
        }
    }

    if (!isResult) {
        if (noResultText.classList.contains("invisible")) {
            noResultText.classList.remove("invisible");
        }
    }
    else {
        noResultText.classList.add("invisible");
    }
}

function activateEntries(activate) {
    for (const entry of entries) {
        if (!activate) {
            if (!entry.classList.contains("invisible")) {
                entry.classList.add("invisible");
            }
        }
        else {
            if (entry.classList.contains("invisible")) {
                entry.classList.remove("invisible");
            }
        }
    }
}