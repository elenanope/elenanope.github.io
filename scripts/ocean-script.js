import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
let alreadyOpened = false;
function showFishPanel(on) {
    const fishPanel = document.getElementById('create-fish_panel');
    if (on && !alreadyOpened) {
        alreadyOpened = true;

        //checks if you click outside the dialog
        fishPanel.addEventListener('click', function (event) {
            var rect = fishPanel.getBoundingClientRect();
            var isInDialog = (rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX && event.clientX <= rect.left + rect.width);
            if (!isInDialog) {
                fishPanel.close();
            }
        });
    }
    on ? fishPanel.showModal() : fishPanel.close();
}
window.showFishPanel = showFishPanel; //this makes the function public, needed because of importing the script with type="module"

const supabaseClient = createClient('https://hqduhrpckxnmzkrdegrj.supabase.co', 'sb_publishable_omZyxvkF9aOth2Pi2cDfew_yW8J4Ao3');
const fishForm = document.getElementById("fish-form");

fishForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fishName = document.getElementById("fish-name").value.trim();
    const turnstileToken = turnstile.getResponse();

    if (!turnstileToken) {
        alert("espera a que se complete el captcha");
        return;
    }

    const { data, error } = await supabaseClient.functions.invoke("add-fish", {
        body: { name: fishName, token: turnstileToken }
    });

    if (error) {
        alert(error.message);
    } else {
        alert("fish added!");
        fishForm.reset();
    }

    turnstile.reset();
});

//add message if your fish name already exists
//handle verification here (like the contact form)
//(min 2 characters, max 20, no spaces) -> check on supabase

//change the sprites and store their numbers so you know which one to send
//disable/enable previous/next and swim! buttons (both functionality and css)
//add functionality to them, program with js how the instructions <p> and the sprite to change changes
