/* Coreteam — site scripts. No dependencies. */
(function () {
    "use strict";

    /* Mark that JS is running. Only then does the stylesheet collapse the nav
       on small screens, so without JS the nav always stays visible instead of
       becoming unreachable. */
    document.documentElement.classList.add("js");

    /* Mobile nav toggle. Open/closed is a class, and CSS decides whether that
       class means anything at the current width -- so resizing between mobile
       and desktop can never leave the nav hidden with no way to reopen it. */
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(open));
        });
    }

    /* Home page: show one random quote. Falls back to the first one, which is
       already visible in the markup if JS never runs. */
    var quoteBox = document.querySelector("[data-quotes]");

    if (quoteBox) {
        var quotes = quoteBox.querySelectorAll("blockquote");
        if (quotes.length > 1) {
            var pick = Math.floor(Math.random() * quotes.length);
            for (var i = 0; i < quotes.length; i++) {
                quotes[i].hidden = i !== pick;
            }
        }
    }
})();
