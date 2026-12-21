import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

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