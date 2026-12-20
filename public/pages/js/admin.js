// Admin dashboard: loads /api/admin (protected by ADMIN_KEY) and shows each MongoDB collection as a table.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("admin-form");
    const keyInput = document.getElementById("admin-key");
    const statusBox = document.getElementById("admin-status");
    const dataBox = document.getElementById("admin-data");

    function shorten(value) {
        const text = typeof value === "object" ? JSON.stringify(value) : String(value);
        return text.length > 160 ? text.slice(0, 160) + "..." : text;
    }

    function renderCollection(name, info) {
        const heading = document.createElement("h3");
        heading.textContent = name + " (" + info.total + " total)";
        dataBox.appendChild(heading);
        if (!info.latest.length) {
            const empty = document.createElement("p");
            empty.textContent = "No documents yet.";
            dataBox.appendChild(empty);
            return;
        }
        const columns = Array.from(new Set(info.latest.flatMap(doc => Object.keys(doc))));
        const wrap = document.createElement("div");
        wrap.className = "table-scroll";
        const table = document.createElement("table");
        const headRow = document.createElement("tr");
        columns.forEach(function (c) {
            const th = document.createElement("th");
            th.textContent = c;
            headRow.appendChild(th);
        });
        table.appendChild(headRow);
        info.latest.forEach(function (doc) {
            const row = document.createElement("tr");
            columns.forEach(function (c) {
                const td = document.createElement("td");
                td.textContent = doc[c] === undefined ? "" : shorten(doc[c]);
                row.appendChild(td);
            });
            table.appendChild(row);
        });
        wrap.appendChild(table);
        dataBox.appendChild(wrap);
    }

    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        dataBox.replaceChildren();
        statusBox.hidden = false;
        statusBox.classList.remove("ai-result-error");
        statusBox.textContent = "Loading...";
        try {
            const data = await SP.request("/api/admin", { headers: { "x-admin-key": keyInput.value } });
            statusBox.hidden = true;
            Object.keys(data).forEach(function (name) { renderCollection(name, data[name]); });
        } catch (err) {
            SP.showError(statusBox, err);
        }
    });
});
