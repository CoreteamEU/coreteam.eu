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
})();
