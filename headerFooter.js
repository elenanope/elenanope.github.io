const header = document.querySelector('#header');
const footer = document.querySelector('#footer');
window.addEventListener('load', function () {
    header.innerHTML = `
    <nav>
        <div class="header-profile">
            <section class="header-icon">
                <section class="inner">
                    <img class="icon-cartoon" src="./assets/plantMascot.png" height="70" alt="cartoon portrait of elenanope">
                    <img class="icon-realistic" src="./assets/welcomeIcon.png" height="70" alt="photo of elenanope">
                </section>
            </section>
            <h1>elenanope</h1>
        </div>
        <ul class='page-guide'>
            <li class="hideOnMobile"><a href="./index.html">home</a></li>
            <li class="hideOnMobile"><a href="./arcade.html">arcade</a></li>
            <li class="hideOnMobile"><a href="./ocean.html">ocean</a></li>
            <li class="hideOnMobile"><a href="./projects.html">projects</a></li>
            <li class="hideOnMobile"><a href="./blog.html">blog</a></li>
            <li class="hideOnMobile"><a href="./contact.html">about me</a></li>
            <li class="menu-button" onclick="showSidebar()"><img class="icon" src="./assets/icon_menu.svg" alt="open menu button" width=35></li>
        </ul>
        <ul class='sidebar'>
            <li onclick="hideSidebar()"><img class="icon" src="./assets/icon_close.svg" alt="close menu button" width=35></li>
            <li><a href="./index.html">home</a></li>
            <li><a href="./arcade.html">arcade</a></li>
            <li><a href="./ocean.html">ocean</a></li>
            <li><a href="./projects.html">projects</a></li>
            <li><a href="./blog.html">blog</a></li>
            <li><a href="./contact.html">about me</a></li>
        </ul>
    </nav>`;
    footer.innerHTML = `
    <div>
        <h1>contact (for now):</h1>
        <ul>
            <li><a href="https://elenanope.itch.io/" target="_blank">itch.io</a></li>
            <li><a href="https://ko-fi.com/elenanope" target="_blank">kofi</a></li>
            <li><a href="https://www.instagram.com/elenanope/" target="_blank">instagram</a></li>
        </ul>  
    </div>
    
    <div class="right-side">
        <p>i need to create my mail</p>
        <p>this website and all my creations are made uniquely by me</p>
        <p>no GenAI was used in the making</p>
        <p>go make some art!</p>
    </div>`;
});

