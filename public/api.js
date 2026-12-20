// Shared browser helpers used by every page: talking to the backend and showing AI replies.
(function () {
    const SP = {};

    // fetch() wrapper: sends/receives JSON and throws a readable Error on failure.
    SP.request = async function (url, options) {
        const response = await fetch(url, options);
        let data = {};
        try { data = await response.json(); } catch (e) { /* non-JSON response */ }
        if (!response.ok) {
            const err = new Error(data.error || "Request failed (" + response.status + ")");
            err.details = data.details || [];
            throw err;
        }
        return data;
    };

    SP.get = function (url) { return SP.request(url); };

    SP.post = function (url, payload) {
        return SP.request(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
    };

    // Safely show AI text (uses textContent, never innerHTML, so replies cannot inject HTML).
    // Lines ending with ":" are shown as headings; other lines as paragraphs.
    SP.renderText = function (container, text) {
        container.replaceChildren();
        text.replace(/[*#`]/g, "").split("\n").forEach(function (line) {
            line = line.trim();
            if (!line) return;
            const el = document.createElement(line.endsWith(":") && line.length < 60 ? "strong" : "p");
            el.textContent = line;
            if (el.tagName === "STRONG") el.className = "ai-result-heading";
            container.appendChild(el);
        });
    };

    const SOURCE_LABELS = { gemini: "Gemini AI", claude: "Claude AI", fallback: "Offline fallback (no AI key / AI unavailable)" };

    // Fill a result box with the agent's reply.
    SP.showResult = function (box, data) {
        box.hidden = false;
        box.classList.remove("ai-result-error");
        box.replaceChildren();

        const head = document.createElement("div");
        head.className = "ai-result-head";
        const title = document.createElement("span");
        title.textContent = "AI Agent Response";
        const tag = document.createElement("span");
        tag.className = "ai-tag";
        tag.textContent = SOURCE_LABELS[data.source] || data.source;
        head.appendChild(title);
        head.appendChild(tag);

        const text = document.createElement("div");
        SP.renderText(text, data.reply);

        box.appendChild(head);
        box.appendChild(text);

        if (data.saved !== undefined) {
            const note = document.createElement("small");
            note.className = "ai-result-note";
            note.textContent = data.saved ? "✔ Your request was saved to our database." : "⚠ Reply generated, but the database is not connected yet.";
            box.appendChild(note);
        }
    };

    SP.showError = function (box, err) {
        box.hidden = false;
        box.classList.add("ai-result-error");
        box.replaceChildren();
        const p = document.createElement("p");
        p.textContent = "Something went wrong: " + err.message;
        box.appendChild(p);
        (err.details || []).forEach(function (d) {
            const li = document.createElement("p");
            li.textContent = "• " + d;
            box.appendChild(li);
        });
    };

    // Whole "send form data to the agent and show the answer" flow in one place.
    SP.submitToAgent = async function (opts) {
        const original = opts.button.textContent;
        opts.button.disabled = true;
        opts.button.textContent = "AI agent is working...";
        opts.resultEl.hidden = false;
        opts.resultEl.classList.remove("ai-result-error");
        opts.resultEl.textContent = "Sending your details to the AI agent...";
        try {
            const data = await SP.post(opts.url, opts.payload);
            SP.showResult(opts.resultEl, data);
            if (opts.onSuccess) opts.onSuccess(data);
            opts.resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } catch (err) {
            SP.showError(opts.resultEl, err);
        } finally {
            opts.button.disabled = false;
            opts.button.textContent = original;
        }
    };

    window.SP = SP;
})();
