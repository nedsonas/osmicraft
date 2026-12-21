// EDIT: Lithuanian descriptions for the server guide.
const GUIDE = {
    // EDIT: Add your community commands and descriptions here.
    bendruomenes: ["Bendruomenės", "Informacija apie bendruomenes.", [
        ["Komandos",
            "/bendruomenecreate <pavadinimas> <sutrumpinimas> - sukuria bendruomenę (pavadinimas 3-20 raidžių, sutrumpinimas 2-5 raidžių).",
            "/bendruomeneaccept - priimti pakvietimą, /bendruomenedeny - atmesti kvietimą.",
            "/bendruomeneinfo - parodo visą bendruomenės turtą ir žaidėjus.",
            "/bendruomenedelete - ištrina bendruomenę.",
            "/bendruomeneinvite <žaidėjas> - pakviečia žmogų į bendruomenę.",
            "/bendruomeneleave - išeiti iš bendruomenės.",
            "/bendruomenesettings - atidaro bendruomenės nustatymus.",
            "/bendruomenekick <žaidėjas> - išmesti žmogų iš bendruomenės.",
            "/bendruomenetransfer <žaidėjas> - perduoda bendruomenės nuosavybę kitam žaidėjui.",
            "/bendruomenes - parodo top bendruomenes.",
            "/bendruoemenechat <tekstas> - bendruomenės chat. (/bc)"
            // Add more command descriptions as comma-separated strings.
        ]
    ]],
    modifiers: ["Modifiers", "Explore the available modifiers for each item type.", []],
    money: ["Pinigai", "Serverio valiuta, skirta prekybai ir atrakinamiems patobulinimams.", [
        ["Pervedimai", "/withdraw <suma> - leidžia gauti čekį kitam žaidėjui.", "Pinigus gali išleisti parduotuvėje arba prekiaudamas su kitais žaidėjais."]]],
    shop: ["Parduotuvė", "Pirk ir parduok daiktus serverio parduotuvėje.", [
        ["Prekyba", "Parduotuvėje pasirink pirkimo arba pardavimo kategoriją.", "Prekiauk ištekliais, pavyzdžiui, anglimi, geležimi, variu, auksu ir deimantais."],
        ["Atrakinimai", "Specialių prekių skiltyje ieškok papildomų galimybių, pavyzdžiui, namų nustatymo.", "Aktualias kainas visada tikrink žaidimo meniu."]]],
    market: ["Turgus", "Žaidėjų tarpusavio prekyba.", [["Kaip naudotis", "/turgus - turguje ieškok kitų žaidėjų siūlomų daiktų arba parduok savuosius.", "/turguscreate - sukurti savo turgaus pardavėja.", "/turgussell <suma> - laikant daiktą rankoje, parašant šią komandą galėsite įdėti pardavimą į savo turgaus parduotuvę.", "/turgusmove - galėsti patraukti savo pardavėja į kitą vietą.", "/turgusremove - panaikinsite savo turgaus pardavėja.", "/myturgus - atidaro jūsų pardavinėjimus daiktus."
    ]]],
    blood: ["Kruvinasis Mėnulis", "Pavojingas nakties įvykis.", [["Kas pasikeičia", "Monstrai tampa greitesni ir stipresni.", "Pasiruošk kovai, apsirūpink maistu ir šarvais."]]],
    zombie: ["Zombių Apokalipsė", "Naktį pasaulį užplūsta zombiai.", [["Kas pasikeičia", "Įvykio metu periodiškai atsiranda papildomų zombių.", "Saugok savo bazę ir stebėk aplinką."]]],
    mining: ["Kasyklų Brangenybės", "Dienos įvykis, naudingas kasėjams.", [["Kas pasikeičia", "Kasant rūdas atsiranda galimybė gauti papildomų išteklių.", "Pasiruošk kirtiklį ir išnaudok įvykio laiką."]]],
    nature: ["Gamtos Kerštas", "Įprastai taikūs gyvūnai tampa pavojingi.", [["Kas pasikeičia", "Avys ir karvės gali atakuoti žaidėjus.", "Būk atsargus šalia gyvūnų."]]],
    rain: ["Rūgšties Lietus", "Lietus tampa pavojingas.", [["Kas pasikeičia", "Būnant lietuje galima patirti žalą.", "Ieškok pastogės ir palauk, kol įvykis pasibaigs."]]],
    gravity: ["Mėnulio Gravitacija", "Laikinai sumažėja gravitacija.", [["Kas pasikeičia", "Šuoliai ir kritimas skiriasi nuo įprastų.", "Būk atsargus keliaudamas aukštose vietose."]]],
    levels: ["Lygiai", "Tobulink savo veikėją rinkdamas patirtį.", [["Progresija", "Veikėjo lygis neribojamas. Paskutinis progresijos atrakinimas – 34 lygyje.", "Atrakinimai kas 2 lygius. XP reikalavimas didėja iki 6 000 XP vienam lygiui."], ["Komandos", "/levels – atsirakinimų meniu."]]],
    professions: ["Profesijos", "Tobulink savo veiklas.", [["Profesijų rūšys", "Kasyba – akmenys ir rūdos.", "Medžių kirtimas – mediena.", "Ūkininkavimas – žemės ūkio veikla.", "Medžioklė – gyvūnų ir monstrų medžioklė.", "Žvejyba – žuvų, lobių ir kitų daiktų gaudymas meškere."], ["Profesijų lygiai", "Kiekviena profesija turi 50 lygių. Premijos kas 10 lygių.", "Kasyba: +2% kasimo greičio su kirtikliu, iki +10%.", "Medžių kirtimas: +2% kirtimo greičio su kirviu, iki +10%.", "Ūkininkavimas: +20% automatinio atsodinimo tikimybė, iki 100%. Atsodinimas sunaudoja sėklą.", "Medžioklė: +2% žalos prieš mobus, iki +10%. PvP žala nesikeičia.", "Žvejyba: 5% trumpesnis žuvies laukimo laikas kas 10 lygių, iki 25%. Laimikių tikimybės nesikeičia.", "Žvejyba: 5 XP už šiukšles, 10 XP už menkes ir lašišas, 15 XP už tropines žuvis ir pūsliažuves, 25 XP už lobius."], ["Komandos", "/professions – profesijų meniu.", "Profesijų reitingus gali peržiūrėti svetainės lyderių lentelėje."]]],
    profiles: ["Profiliai", "Peržiūrėk veikėjo statistiką.", [["Komandos", "/profile – tavo profilis.", "/profile <žaidėjas> – kito žaidėjo profilis."], ["Statistika", "Lygis, gyvybės, pinigai, mirtys, profesijos, turtas."]]],
    tops: ["Lyderių lentelės", "Palygink savo pasiekimus su kitais žaidėjais.", [["Kategorijos", "Pinigai, žaidimo laikas, mirtys, profesijos, turtas ir bendruomenės."], ["Komandos", "/tops – žaidimo reitingų meniu.", "Svetainėje spustelėk žaidėją, kad peržiūrėtum jo statistiką."]]],
    unlocks: ["Atrakinimai", "Papildomos galimybės, kurias galima atrakinti žaidime.", [["Namai", "Namų nustatymo galimybė atrakinama naudojant specialų parduotuvės daiktą.", "/sethome – nustatyk namų vietą, kai ši funkcija atrakinta."], ["Papildomos prekės", "Aktualius atrakinimus ir jų kainas peržiūrėk parduotuvės meniu."]]],
    tools: ["Įrankiai", "Įrankiai tobulėja juos naudojant.", [["Progresija", "Kirtikliai, kirviai ir kastuvai turi tobulinamas savybes, pavyzdžiui, kasimo greitį."], ["Modifikatoriai", "Kirtikliams gali būti taikomi specialūs modifikatoriai. Jų pasirinkimus tikrink žaidimo meniu."]]],
    armor: ["Šarvai", "Tobulink savo apsaugą žaisdamas.", [["Savybės", "Šarvai suteikia apsaugą ir gali turėti papildomų savybių.", "Antkrūtinis gali didinti gyvybes, kelnės – judėjimo greitį, batai – mažinti kritimo žalą."]]],
};
// Level 1, then even progression milestones from 2 through 34.
const LEVEL_UNLOCKS = [
    ["⚔️", "Pradžia", "Pagrindinis išgyvenimas ir custom ginklų gamyba.", "webimg/diamond_sword.png"],
    ["⛏️", "Iron", "Geležies rūdos kasimas.", "shop/iron_ingot.png"],
    ["🛡️", "Shield", "Skydų naudojimas.", "webimg/shield.png"],
    ["📖", "Modifier", "Prieiga prie Modifier villager.", "webimg/anvil.png"],
    ["🧑‍🌾", "Villagers", "Prieiga prie villager’ių.", "webimg/emerald.png"],
    ["💎", "Diamond", "Deimantų rūdos kasimas.", "shop/diamond.png"],
    ["📚", "Enchanting", "Anvil ir Enchanting Table naudojimas.", "webimg/enchantingtable.png"],
    ["🔥", "Nether", "Prieiga prie Nether.", "webimg/netherrack.png"],
    ["⚒️", "Smithing", "Prieiga prie Smithing Table.", "webimg/smithing.png"],
    ["🪨", "Ancient Debris", "Ancient Debris kasimas.", "webimg/ancientdebris.png"],
    ["🧪", "Brewing", "Brewing Stand naudojimas.", "webimg/brewing.png"],
    ["🔆", "Beacon", "Beacon pastatymas.", "webimg/beacon.png"],
    ["🔑", "Trial Keys", "Ominous Trial Key naudojimas.", "webimg/ominous.png"],
    ["🗿", "Totem", "Totem of Undying naudojimas.", "webimg/totem.png"],
    ["🐉", "End", "Prieiga prie End.", "webimg/end.png"],
    ["📦", "Shulker Box", "Shulker Box pastatymas ir atidarymas.", "webimg/shulker.png"],
    ["🪽", "Elytra", "Elytra naudojimas.", "webimg/elytra.png"],
    ["🟩", "Ender Chest", "Ender Chest naudojimas.", "webimg/enderchest.png"],
];

(() => {
    const cards = [...document.querySelectorAll("[data-guide]")];
    if (!cards.length) return;
    const dialog = document.createElement("dialog");
    dialog.id = "guide-dialog"; dialog.setAttribute("aria-labelledby", "guide-title");
    dialog.innerHTML = '<div class="guide-header"><div><div class="eyebrow">OSMICRAFT / GIDAS</div><h2 id="guide-title"></h2><p id="guide-intro"></p></div><button type="button" aria-label="Uždaryti">×</button></div><div class="guide-content" tabindex="0"></div>';
    document.body.append(dialog);
    const content = dialog.querySelector(".guide-content");
    const make = (tag, txt) => { const el = document.createElement(tag); el.textContent = txt; return el; };
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
    for (const card of cards) {
        card.addEventListener("click", () => {
            const [title, intro, sections] = GUIDE[card.dataset.guide];
            dialog.querySelector("h2").textContent = title; dialog.querySelector("#guide-intro").textContent = intro;
            content.replaceChildren();
            for (const [heading, ...lines] of sections) { const section = document.createElement("section"); const ul = document.createElement("ul"); for (const line of lines) ul.append(make("li", line)); section.append(make("h3", heading), ul); content.append(section); }
            if (card.dataset.guide === "levels") {
                const section = document.createElement("section");
                section.className = "level-unlocks";
                section.append(make("h3", "Atsirakinimai"));
                const grid = document.createElement("div");
                grid.className = "level-grid";
                const detail = make("p", "Pasirink lygį, kad pamatytum jo atrakinimą.");
                detail.className = "level-detail";
                detail.setAttribute("aria-live", "polite");
                LEVEL_UNLOCKS.forEach(([emoji, name, description, image], i) => {
                    const level = i === 0 ? 1 : i * 2;
                    const tile = document.createElement("button");
                    tile.type = "button";
                    tile.className = "level-tile" + (level === 34 ? " level-max" : "");
                    tile.title = description;
                    tile.setAttribute("aria-label", `Lygis ${level}: ${description}`);
                    tile.setAttribute("aria-pressed", "false");
                    const icon = make("span", emoji);
                    icon.className = "level-icon";
                    icon.setAttribute("aria-hidden", "true");
                    if (image) {
                        const img = document.createElement("img");
                        img.alt = "";
                        img.onload = () => icon.replaceChildren(img);
                        img.src = "/images/" + image;
                    }
                    const label = make("span", `LVL ${level}`);
                    label.className = "level-number";
                    tile.append(label, icon, make("span", name));
                    const show = () => { detail.textContent = `Lygis ${level} – ${description}`; };
                    tile.addEventListener("mouseenter", show);
                    tile.addEventListener("focus", show);
                    tile.addEventListener("click", () => {
                        grid.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === tile)));
                        show();
                    });
                    grid.append(tile);
                });
                section.append(grid, detail);
                const commands = [...content.querySelectorAll("section")].find(s => s.querySelector("h3")?.textContent === "Komandos");
                content.insertBefore(section, commands || null);
            }
            if (card.dataset.guide === "modifiers") renderModifiers(content);
            if (card.dataset.guide === "tops") { const link = make("a", "Atidaryti lyderių lentelę →"); link.href = "leaderboards.html"; content.append(link); }
            dialog.showModal(); content.scrollTop = 0;
        });
    }
})();
