// Home page: "AI Strategy & Caption Generator" - sends the chosen niche to the AI agent.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("ai-generator-form");
    if (!form) return;
    const nicheSelect = document.getElementById("gen-niche");
    const nameInput = document.getElementById("gen-name");
    const detailsInput = document.getElementById("gen-details");
    const button = document.getElementById("gen-btn");
    const resultBox = document.getElementById("gen-result");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        SP.submitToAgent({
            button: button,
            resultEl: resultBox,
            url: "/api/generate",
            payload: {
                niche: nicheSelect.value,
                businessName: nameInput.value.trim(),
                details: detailsInput.value.trim()
            }
        });
    });
});
