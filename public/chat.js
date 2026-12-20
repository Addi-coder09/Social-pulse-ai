// Floating AI chat assistant, shown on every page. Sends the conversation to /api/chat.
document.addEventListener("DOMContentLoaded", function () {
    const sessionId = "s" + Math.random().toString(36).slice(2, 10);
    const history = []; // [{ role: "user" | "assistant", content }]

    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "chat-launcher";
    launcher.setAttribute("aria-label", "Open AI chat");
    launcher.textContent = "💬";

    const panel = document.createElement("div");
    panel.className = "chat-panel";
    panel.hidden = true;

    const header = document.createElement("div");
    header.className = "chat-header";
    header.textContent = "SocialPulse AI Assistant";

    const log = document.createElement("div");
    log.className = "chat-log";

    const form = document.createElement("form");
    form.className = "chat-form";
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 500;
    input.placeholder = "Ask about our AI packages...";
    input.setAttribute("aria-label", "Your message");
    const send = document.createElement("button");
    send.type = "submit";
    send.className = "btn btn-primary";
    send.textContent = "Send";
    form.appendChild(input);
    form.appendChild(send);

    panel.appendChild(header);
    panel.appendChild(log);
    panel.appendChild(form);
    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    function addBubble(role, text) {
        const bubble = document.createElement("div");
        bubble.className = "chat-bubble chat-" + role;
        if (role === "bot") SP.renderText(bubble, text); else bubble.textContent = text;
        log.appendChild(bubble);
        log.scrollTop = log.scrollHeight;
        return bubble;
    }

    addBubble("bot", "Hi! I'm the SocialPulse AI assistant. Ask me which package fits your business.");

    launcher.addEventListener("click", function () {
        panel.hidden = !panel.hidden;
        if (!panel.hidden) input.focus();
    });

    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        addBubble("user", text);
        history.push({ role: "user", content: text });
        send.disabled = true;
        const typing = addBubble("bot", "Typing...");
        try {
            const data = await SP.post("/api/chat", { messages: history, sessionId: sessionId });
            history.push({ role: "assistant", content: data.reply });
            SP.renderText(typing, data.reply);
        } catch (err) {
            history.pop(); // drop the unanswered question so the history stays valid
            typing.textContent = "Sorry, I could not answer: " + err.message;
        } finally {
            send.disabled = false;
            log.scrollTop = log.scrollHeight;
        }
    });
});
