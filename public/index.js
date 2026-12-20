document.addEventListener("DOMContentLoaded", function () {
    renderSharedLayout();
    initLazyLoading();
});

function renderSharedLayout() {
    const navbarContainer = document.getElementById("shared-navbar");
    const footerContainer = document.getElementById("shared-footer");

    const currentPath = window.location.pathname;
    let rootPrefix = "";
    if (currentPath.includes("/pages/html/")) {
        rootPrefix = "../../";
    } else if (currentPath.includes("/formValidation/")) {
        rootPrefix = "../";
    }

    const navItems = [
        { name: "Home", href: rootPrefix + "index.html", match: "index.html" },
        { name: "Packages", href: rootPrefix + "pages/html/packages.html", match: "packages.html" },
        { name: "Portfolio", href: rootPrefix + "pages/html/portfolio.html", match: "portfolio.html" },
        { name: "Ahsan Form", href: rootPrefix + "formValidation/036_ahsan.html", match: "036_ahsan.html" },
        { name: "Abdur Rehman Form", href: rootPrefix + "formValidation/048_abdurRehman.html", match: "048_abdurRehman.html" }
    ];

    if (navbarContainer) {
        const logoLink = document.createElement("a");
        logoLink.href = rootPrefix + "index.html";
        logoLink.className = "logo";
        logoLink.textContent = "SocialPulse";

        const logoSpan = document.createElement("span");
        logoSpan.textContent = ".ai";
        logoLink.appendChild(logoSpan);

        const hamburgerBtn = document.createElement("button");
        hamburgerBtn.className = "hamburger-btn";
        hamburgerBtn.setAttribute("aria-label", "Toggle Navigation");
        hamburgerBtn.textContent = "☰";

        const nav = document.createElement("nav");
        const ul = document.createElement("ul");
        ul.className = "nav-links";

        navItems.forEach(function (item) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = item.href;
            a.textContent = item.name;

            if (currentPath.endsWith(item.match) || (rootPrefix === "" && item.match === "index.html" && currentPath.endsWith("/"))) {
                a.classList.add("active");
            }

            li.appendChild(a);
            ul.appendChild(li);
        });

        nav.appendChild(ul);

        const ctaBtn = document.createElement("a");
        ctaBtn.href = rootPrefix + "pages/html/packages.html#booking";
        ctaBtn.className = "btn btn-primary nav-cta";
        ctaBtn.textContent = "Book a Call";

        navbarContainer.appendChild(logoLink);
        navbarContainer.appendChild(hamburgerBtn);
        navbarContainer.appendChild(nav);
        navbarContainer.appendChild(ctaBtn);

        hamburgerBtn.addEventListener("click", function () {
            nav.classList.toggle("nav-open");
            hamburgerBtn.textContent = nav.classList.contains("nav-open") ? "✕" : "☰";
        });
    }

    if (footerContainer) {
        const footerText = document.createElement("p");
        footerText.textContent = "© 2026 SocialPulse AI Marketing Solutions | Developed by Ahsan Sharif (036) & Abdur Rehman (048)";
        footerContainer.appendChild(footerText);
    }
}

function initLazyLoading() {
    function checkImagesInViewport() {
        const lazyImages = document.querySelectorAll("img.lazy-img");

        lazyImages.forEach(function (img) {
            const rect = img.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom >= 0) {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute("data-src");
                    img.classList.remove("lazy-img");
                    img.classList.add("img-loaded");
                }
            }
        });
    }

    window.addEventListener("scroll", checkImagesInViewport);
    window.addEventListener("resize", checkImagesInViewport);
    checkImagesInViewport();
}