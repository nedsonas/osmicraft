(() => {
    const endpoint = "https://xshhxhziklvxkeropewc.supabase.co/rest/v1/leaderboards";
    const key = "sb_publishable_HaqsnH3XYuEh79MOw46dnw_4484MkX-";
    const labels = {money:"Pinigai",networth:"Turto vertė",playtime:"Laikas",deaths:"Mirtys",mining:"Kasybos",woodcutting:"Medžių Kirtimas",farming:"Ūkininkavimas",hunting:"Medžioklė",fishing:"Žvejyba"};
    const number = new Intl.NumberFormat("lt-LT");
    const el = id => document.getElementById(id);
    const profile = el("lb-profile");
    let profileRequest = 0;
    let controller;
    el("profile-close").addEventListener("click", () => profile.close());
    profile.addEventListener("close", () => {
        if (!profile.open) {
            profileRequest++;
            controller?.abort();
        }
    });
    function formatScore(score, cat) {
        if (score == null || !Number.isFinite(Number(score))) return "—";
        if (cat === "networth") return number.format(score) + " €";
        if (cat !== "playtime") return number.format(score);
        const minutes = Math.max(0, Math.floor(Number(score)));
        return `${Math.floor(minutes/1440)} d. ${Math.floor(minutes/60)%24} val. ${minutes%60} min.`;
    }
    async function get(url, signal) {
        const response = await fetch(url, {headers:{apikey:key}, cache:"no-store", signal});
        if (!response.ok) throw Error("HTTP " + response.status);
        return response.json();
    }
    async function open(player, rank, cat, source) {
        const id = ++profileRequest;
        controller?.abort();
        controller = new AbortController();
        const signal = controller.signal;
        const active = () => id === profileRequest && profile.open;
        const stats = el("profile-stats"), presence = el("profile-presence"), note = el("profile-note");
        const name = String(player.player_name || "");
        const normalized = name.toLowerCase();
        let uuid = String(player.player_uuid || "").trim();
        const fromOnline = source === "online";
        el("profile-name").textContent = name;
        el("profile-rank").textContent = fromOnline ? "Žaidėjo statistika" : rank == null ? "Bendruomenės narys" : "#" + rank + " • " + labels[cat];
        const skin = el("profile-skin");
        const sources = [...new Set([uuid && "https://mc-heads.net/body/" + encodeURIComponent(uuid) + "/150", "https://mc-heads.net/body/" + encodeURIComponent(name) + "/150", "https://mc-heads.net/avatar/" + encodeURIComponent(name) + "/100"].filter(Boolean))];
        let attempt = 0;
        skin.hidden = false;
        skin.onerror = () => {
            if (++attempt < sources.length) skin.src = sources[attempt];
            else { skin.onerror = null; skin.hidden = true; }
        };
        skin.src = sources[0];
        presence.textContent = fromOnline ? "● Prisijungęs" + (player.level != null ? " • Lvl. " + player.level : "") : "Tikrinama būsena…";
        note.textContent = "Kraunama…";
        if (!profile.open) profile.showModal();
        function draw(values) {
            stats.replaceChildren();
            for (const [category,label] of Object.entries(labels)) {
                const box = document.createElement("div"), title = document.createElement("span"), value = document.createElement("strong");
                title.textContent = label;
                value.textContent = values.has(category) ? formatScore(values.get(category), category) : "—";
                box.append(title,value); stats.append(box);
            }
        }
        const values = new Map();
        if (cat && player.score != null) values.set(cat,player.score);
        draw(values);
        // Online status currently exports the player's name, not necessarily a UUID.
        // Match the exact name case-insensitively; escape SQL LIKE wildcards in Minecraft names.
        async function findStats() {
            try {
                let data = [];
                if (uuid) {
                    const query = new URLSearchParams({select:"category,score",player_uuid:"eq."+uuid,category:"neq.guilds"});
                    data = await get(endpoint+"?"+query, signal);
                } else {
                    const escaped = name.replace(/[\\%_]/g, "\\$&");
                    const query = new URLSearchParams({select:"category,score,player_name,player_uuid,updated_at",player_name:"ilike."+escaped,category:"neq.guilds",order:"updated_at.desc"});
                    const matches = (await get(endpoint+"?"+query, signal)).filter(row => String(row.player_name).toLowerCase() === normalized);
                    // Use the most recently synchronized identity if a name has more than one historical UUID.
                    uuid = matches.find(row => row.player_uuid)?.player_uuid || "";
                    data = matches.filter(row => !uuid || row.player_uuid === uuid);
                    if (uuid) {
                        const all = new URLSearchParams({select:"category,score",player_uuid:"eq."+uuid,category:"neq.guilds"});
                        data = await get(endpoint+"?"+all, signal);
                    }
                }
                if (!active()) return;
                for (const row of data) if (Object.hasOwn(labels, row.category)) values.set(row.category,row.score);
                draw(values);
                note.textContent = values.size === 0 ? "Žaidėjo statistika dar nesinchronizuota." : "— Duomenų nėra";
            } catch (error) {
                if (active() && error.name !== "AbortError") note.textContent = "Nepavyko gauti visos statistikos.";
            }
        }
        async function checkPresence() {
            try {
                const [row] = await get(endpoint.replace("/leaderboards","/server_status")+"?id=eq.1&select=updated_at,players", signal);
                if (!active()) return;
                if (!row || !Number.isFinite(Date.parse(row.updated_at)) || Date.now()-Date.parse(row.updated_at)>=90000 || !Array.isArray(row.players)) {
                    presence.textContent = "Būsena nežinoma"; return;
                }
                const online = row.players.find(p => p.name?.toLowerCase() === normalized);
                presence.textContent = online ? "● Prisijungęs" + (online.level != null ? " • Lvl. "+online.level : "") : "○ Neprisijungęs";
            } catch {
                if (active() && !fromOnline) presence.textContent = "Būsena nežinoma";
            }
        }
        await Promise.all([findStats(), checkPresence()]);
    }
    window.OsmiPlayerProfile = {open};
})();
