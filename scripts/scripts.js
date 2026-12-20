window.addEventListener("load", () => {
    const headerIcon = document.querySelector('.header-icon');
    headerIcon.addEventListener("mouseenter", () => {
        if (window.matchMedia("(width > 800px)").matches) { turnIcon(); }
    });
    headerIcon.addEventListener("mouseleave", () => {
        if (window.matchMedia("(width > 800px)").matches) { turnIcon(); }
    });

    headerIcon.addEventListener("click", () => {
        if (window.matchMedia("(width <= 800px)").matches) { turnIcon(); }
    });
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
