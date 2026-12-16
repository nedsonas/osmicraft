// ========================================================
// EDIT YOUR PATCH NOTES HERE.
// Add new updates at the top of the array.
// Remove the example entry when you publish your first update.
// ========================================================
//const PATCH_NOTES = [
    {
        title: "Atnaujinimo pavyzdys",
        version: "v1.0",
        date: "2026-12-08",
        example: true,
        sections: [
            {
                title: "Naujovės",
                changes: [
                    "Čia įrašyk naujas serverio funkcijas.",
                    "Čia įrašyk naujus daiktus arba eventus."
                ]
            },
            {
                title: "Pakeitimai",
                changes: [
                    "Čia įrašyk balanso ir sistemų pakeitimus."
                ]
            },
            {
                title: "Klaidų taisymai",
                changes: [
                    "Čia įrašyk ištaisytas klaidas."
                ]
            }
        ]
    }
];

// ========================================================
// Display logic — no need to edit below this line.
// ========================================================
(() => {
    const dialog = document.getElementById("updates-dialog");
    const list = document.getElementById("updates-list");
    const make = (tag, className, value) => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (value !== undefined) el.textContent = value;
        return el;
    };
    const notes = [...PATCH_NOTES].sort((a,b) => b.date.localeCompare(a.date));
    if (!notes.length) list.append(make("p","updates-empty","Atnaujinimų dar nėra."));
    notes.forEach((note, index) => {
        const card = make("article","update-card");
        const meta = make("div","update-meta");
        meta.append(make("span","update-version",note.version));
        const date = make("time","update-date",note.date);
        date.dateTime = note.date;
        meta.append(date);
        if (note.example) meta.append(make("span","update-badge","PAVYZDYS"));
        else if (index === 0) meta.append(make("span","update-badge","NAUJAUSIAS"));
        card.append(meta,make("h3","update-title",note.title));
        for (const section of note.sections) {
            const group = make("section","update-group");
            const ul = make("ul");
            for (const change of section.changes) ul.append(make("li","",change));
            group.append(make("h4","",section.title),ul);
            card.append(group);
        }
        list.append(card);
    });
    document.getElementById("updates-open").addEventListener("click", () => {
        dialog.showModal();
        list.scrollTop = 0;
    });
    document.getElementById("updates-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => {
        if (e.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
})();
