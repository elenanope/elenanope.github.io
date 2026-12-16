window.addEventListener("load", () => {
    const headerIcon = document.querySelector('.header-icon');
    if (window.matchMedia('(hover: hover)').matches) {
        headerIcon.addEventListener("mouseenter", turnIcon);
        headerIcon.addEventListener("mouseleave", turnIcon);
    }
    headerIcon.addEventListener("click", turnIcon);//tanto en mobile como en pc se puede clickar
});

const docTitle = document.title;
window.addEventListener("blur", () => {
    document.title = "elenanope - come back here!"
});

window.addEventListener("focus", () => {
    document.title = docTitle;
});

function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

let didTurn = false;
function turnIcon() {
    const inner = document.querySelector('.inner');
    const realisticIcon = document.querySelector('.icon-realistic');
    if (!didTurn) {
        realisticIcon.style.transform = 'rotateY(180deg)';
        inner.style.transform = 'rotateY(180deg)';
        didTurn = true;
    }
    else {
        inner.style.transform = 'rotateY(0deg)';
        didTurn = false;
    }
}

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

const form = document.querySelector('.contact-form');
if (form != null) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!validateFields()) {
            return;
        }

        //captcha
        const hCaptcha = form.querySelector('textarea[name=h-captcha-response]').value;
        if (!hCaptcha) {
            alert("Please fill out captcha field");
            return;
        }

        e.currentTarget.submit();
    });
}

let validName = true;
let validEmail = true;
let validMessage = true;

function validateFields() {
    let valid = true;

    //name
    const nameField = document.getElementById("form-name");
    let nameError;

    nameField.value = nameField.value.trim("");
    if (!nameField.checkValidity()) {
        valid = false;
        validName = false;
        nameError = document.getElementById("name-error");
        handleError(nameField, nameError, validName);
    }
    else if (!validName) {
        validName = true;
        nameError = document.getElementById("name-error");
        handleError(nameField, nameError, validName);
    }

    //email
    const emailField = document.getElementById("form-email");
    let emailError;

    emailField.value = emailField.value.trim("");
    if (!emailField.checkValidity()) {
        valid = false;
        validEmail = false;
        emailError = document.getElementById("email-error");
        handleError(emailField, emailError, validEmail);
    }
    else if (!validEmail) {
        validEmail = true;
        emailError = document.getElementById("email-error");
        handleError(emailField, emailError, validEmail);
    }

    //message
    const messageField = document.getElementById("form-message");
    let messageError;

    messageField.value = messageField.value.trim("");
    if (!messageField.checkValidity()) {
        valid = false;
        validMessage = false;
        messageError = document.getElementById("message-error");
        handleError(messageField, messageError, validMessage);
    }
    else if (!validMessage) {
        validMessage = true;
        messageError = document.getElementById("message-error");
        handleError(messageField, messageError, validMessage);
    }

    return valid;
}

function handleError(inputField, errorText, isValid) {
    isValid ? errorText.classList.remove("visible") : errorText.classList.add("visible");
    isValid ? inputField.classList.remove("invalid") : inputField.classList.add("invalid");
    errorText.setAttribute("aria-hidden", isValid);
    errorText.setAttribute("aria-invalid", !isValid);
    isValid ? inputField.removeEventListener('change', validateFields) : inputField.addEventListener('change', validateFields);
}