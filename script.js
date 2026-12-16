const menuToggle = document.getElementById("menu-toggle");
const siteHeader = document.querySelector(".site-header");
const mobileNavLinks = document.querySelectorAll(".mobile-nav a");

if (menuToggle && siteHeader) {

    menuToggle.addEventListener("click", function () {

        const isOpen = siteHeader.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    mobileNavLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            siteHeader.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


const pageWidth = document.documentElement.clientWidth;

[...document.querySelectorAll("body *")]
    .filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.right > pageWidth + 2 ||
               rect.left < -2;
    })
    .map(element => ({
        element: element.tagName.toLowerCase(),
        class: element.className,
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
        width: Math.round(element.getBoundingClientRect().width)
    }));