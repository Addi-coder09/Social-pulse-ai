document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("ahsan-audit-form");
    const nameInput = document.getElementById("clientName");
    const emailInput = document.getElementById("clientEmail");
    const phoneInput = document.getElementById("clientPhone");
    const budgetInput = document.getElementById("monthlyBudget");
    const platformSelect = document.getElementById("platformSelect");

    // 2 Regular Expressions (Chapter 9.6)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const pakPhoneRegex = /^03[0-9]{9}$/;

    function setError(inputEl, errorId, message) {
        if (inputEl) {
            inputEl.classList.remove("input-valid");
            inputEl.classList.add("input-error");
        }
        document.getElementById(errorId).textContent = message;
    }

    function setValid(inputEl, errorId) {
        if (inputEl) {
            inputEl.classList.remove("input-error");
            inputEl.classList.add("input-valid");
        }
        document.getElementById(errorId).textContent = "";
    }

    // Focus & Blur Listeners for UX Enhancement
    const textFields = [nameInput, emailInput, phoneInput, budgetInput];
    textFields.forEach(function (field) {
        field.addEventListener("focus", function () {
            field.classList.add("input-focus");
        });

        field.addEventListener("blur", function () {
            field.classList.remove("input-focus");
            if (field.value.trim() === "") {
                field.classList.add("input-error");
            }
        });
    });

    // Change Listener on <select> Dropdown
    platformSelect.addEventListener("change", function () {
        if (platformSelect.value === "") {
            setError(platformSelect, "platformError", "Please select a primary platform.");
        } else {
            setValid(platformSelect, "platformError");
        }
    });

    // Form Submit Validation
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let isValid = true;

        // 1. Name check
        if (nameInput.value.trim().length < 3) {
            setError(nameInput, "nameError", "Full name must be at least 3 characters.");
            isValid = false;
        } else {
            setValid(nameInput, "nameError");
        }

        // 2. Email RegEx check (.test())
        if (!emailRegex.test(emailInput.value.trim())) {
            setError(emailInput, "emailError", "Enter a valid business email (e.g., name@domain.com).");
            isValid = false;
        } else {
            setValid(emailInput, "emailError");
        }

        // 3. Pakistani Mobile RegEx check (.test())
        if (!pakPhoneRegex.test(phoneInput.value.trim())) {
            setError(phoneInput, "phoneError", "Enter a valid 11-digit mobile number starting with 03.");
            isValid = false;
        } else {
            setValid(phoneInput, "phoneError");
        }

        // 4. Numeric Budget check
        const budgetVal = Number(budgetInput.value);
        if (budgetInput.value.trim() === "" || isNaN(budgetVal) || budgetVal < 100 || budgetVal > 50000) {
            setError(budgetInput, "budgetError", "Monthly budget must be between $100 and $50,000.");
            isValid = false;
        } else {
            setValid(budgetInput, "budgetError");
        }

        // 5. Select Dropdown check
        if (platformSelect.value === "") {
            setError(platformSelect, "platformError", "Please choose an advertising platform.");
            isValid = false;
        } else {
            setValid(platformSelect, "platformError");
        }

        // 6. Radio Button check
        const selectedGoal = document.querySelector('input[name="goal"]:checked');
        if (!selectedGoal) {
            setError(null, "goalError", "Please select one target goal.");
            isValid = false;
        } else {
            setValid(null, "goalError");
        }

        if (!isValid) {
            alert("Form Validation Failed! Please fix the highlighted red fields before submitting.");
            return;
        }

        // All fields valid: send them to the backend, which stores them in MongoDB and asks the AI agent for an audit.
        SP.submitToAgent({
            button: document.getElementById("submit-btn"),
            resultEl: document.getElementById("audit-result"),
            url: "/api/audits",
            payload: {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneInput.value.trim(),
                budget: budgetVal,
                platform: platformSelect.value,
                goal: selectedGoal.value
            },
            onSuccess: function () {
                form.reset();
                textFields.forEach(f => f.classList.remove("input-valid"));
                platformSelect.classList.remove("input-valid");
            }
        });
    });
});