let aboutImage = null;
let soupElements = null;
window.addEventListener("load", () => {
    aboutImage = document.querySelector('.about_main-image');
    aboutImage.addEventListener("mouseenter", () => {
        if (window.matchMedia("(width > 800px)").matches) { fixImage(); }
    });
    aboutImage.addEventListener("mouseleave", () => {
        if (window.matchMedia("(width > 800px)").matches) { fixImage(); }
    });
    aboutImage.addEventListener("click", () => {
        if (window.matchMedia("(width <= 800px)").matches) { fixImage(); }
    });

    soupElements = [...document.querySelector('.soup-container').children];
    for (let i = 0; i < soupElements.length; i++) {
        soupElements[i].addEventListener("click", (event) => {
            if (window.matchMedia("(width <= 800px)").matches) { seeIcon(event.currentTarget); }
        });
    }
});

let isFixed = false;
function fixImage() {
    if (!isFixed) {
        aboutImage.style.transform = 'translateX(-30px) rotateY(180deg) rotateZ(0deg)';
        isFixed = true;
    }
    else {
        aboutImage.style.transform = 'translateX(0px) rotateY(180deg) rotateZ(13deg)';
        isFixed = false;
    }
}

//similar code in blog-script: optimize!
let contactWindowSize = window.matchMedia("(width <= 800px)");
contactWindowSize.addEventListener("change", (e) => {
    if (!e.matches) {
        seeIcon(null);
    }
});

function seeIcon(clickedElement) {
    soupElements.forEach(el => {
        el.classList.toggle('active', el === clickedElement);
    });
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