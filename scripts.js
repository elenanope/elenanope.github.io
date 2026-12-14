window.addEventListener("load", (event) => {
    const headerIcon = document.querySelector('.header-icon');
    if (window.matchMedia('(hover: hover)').matches) {
        headerIcon.addEventListener("mouseenter", turnIcon);
        headerIcon.addEventListener("mouseleave", turnIcon);
    }
    headerIcon.addEventListener("click", turnIcon);//tanto en mobile como en pc se puede clickar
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

/* captcha verification*/
const form = document.querySelector('.contact-left');

form.addEventListener('submit', function(e) {

    const hCaptcha = form.querySelector('textarea[name=h-captcha-response]').value;

    if (!hCaptcha) {
        e.preventDefault();
        alert("Please fill out captcha field");
        return;
    }
});