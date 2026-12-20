document.addEventListener("DOMContentLoaded", function () {
    // Built-in fallback list; the real case studies come from MongoDB via /api/portfolio.
    let caseStudies = [
        {
            id: 1,
            title: "Fashion Hub Store",
            category: "E-Commerce",
            result: "340% ROI on Meta Ads",
            img: "assets/images/case1.jpeg",
            desc: "Scaled an online clothing store sales using AI targeted Instagram video ads and audience targeting."
        },
        {
            id: 2,
            title: "Spice Grill Restaurant",
            category: "Local Business",
            result: "1,200+ Local Footfalls",
            img: "assets/images/case2.jpeg",
            desc: "Executed localized Facebook ad campaign driving weekend foot traffic and online table reservations."
        },
        {
            id: 3,
            title: "Urban Real Estate",
            category: "Lead Generation",
            result: "85 High-Quality Property Leads",
            img: "assets/images/case3.jpeg",
            desc: "Generated verified buyer leads for luxury apartments through interactive lead form ads."
        }
    ];

    const portfolioContainer = document.getElementById("portfolio-container");

    function renderPortfolio() {
    caseStudies.forEach(function (study) {
        const article = document.createElement("article");
        article.className = "card";

        const img = document.createElement("img");
        img.className = "lazy-img case-photo";
        img.dataset.src = "../../" + study.img; // image paths are stored relative to the site root
        img.alt = study.title;

        const title = document.createElement("h3");
        title.textContent = study.title;

        const cat = document.createElement("p");
        cat.textContent = "Category: " + study.category;

        const res = document.createElement("p");
        res.textContent = "Result: " + study.result;

        const desc = document.createElement("p");
        desc.textContent = study.desc;
        desc.style.marginTop = "10px";

        article.appendChild(img);
        article.appendChild(title);
        article.appendChild(cat);
        article.appendChild(res);
        article.appendChild(desc);

        portfolioContainer.appendChild(article);
    });
    // Images are lazy-loaded: trigger a scroll check once the cards exist.
    setTimeout(function () {
        window.dispatchEvent(new Event("scroll"));
    }, 100);
    }

    SP.get("/api/portfolio")
        .then(function (data) {
            if (data.portfolio && data.portfolio.length) caseStudies = data.portfolio;
        })
        .catch(function () { /* keep fallback data */ })
        .finally(renderPortfolio);
});