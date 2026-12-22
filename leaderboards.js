const endpoint = "https://xshhxhziklvxkeropewc.supabase.co/rest/v1/leaderboards";
const key = "sb_publishable_HaqsnH3XYuEh79MOw46dnw_4484MkX-";
const labels = {guilds:"Bendruomenės",money:"Pinigai",networth:"Turto vertė",playtime:"Laikas",deaths:"Mirtys",mining:"Kasybos",woodcutting:"Medžių Kirtimas",farming:"Ūkininkavimas",hunting:"Medžioklė",fishing:"Žvejyba"};
let currentData = [];
let category = "money", requestId = 0, controller;
const podium = document.getElementById("lb-podium");
const rest = document.getElementById("lb-rest");
const descriptions = {guilds:"Didžiausią bendrą turto vertę turinčios bendruomenės",money:"Daugiausiai pinigų turintys žaidėjai",networth:"Didžiausią bendrą turto vertę turintys žaidėjai",playtime:"Ilgiausiai žaidžiantys žaidėjai",deaths:"Daugiausiai mirčių",mining:"Geriausi kasėjai",woodcutting:"Geriausi medkirčiai",farming:"Geriausi ūkininkai",hunting:"Geriausi žvejai"};
const guildColors = {0:"#000000",1:"#0000aa",2:"#00aa00",3:"#00aaaa",4:"#aa0000",5:"#aa00aa",6:"#ffaa00",7:"#aaaaaa",8:"#555555",9:"#5555ff",a:"#55ff55",b:"#55ffff",c:"#ff5555",d:"#ff55ff",e:"#ffff55",f:"#ffffff"};
function guildName(el, player) {
    const match = /^&([0-9a-f])(.+)$/i.exec(player.player_name);
    el.textContent = (match ? match[2] : player.player_name).replace(/\s*\(\d+\s*\/\s*\d+\)\s*$/, "");
    if (match) el.style.color = guildColors[match[1].toLowerCase()];
}
// Player names resolve correctly even when an exported UUID does not.
function loadLeaderboardSkin(img, player, kind, size, fallbackSize = size) {
    const name = String(player.player_name ?? "").trim();
    const uuid = String(player.player_uuid ?? "").trim();
    const ids = [...new Set([/^[A-Za-z0-9_]{1,16}$/.test(name) ? name : "", uuid].filter(Boolean))];
    const url = (view, id, pixels) => "https://mc-heads.net/" + view + "/" + encodeURIComponent(id) + "/" + pixels;
    const sources = ids.map(id => url(kind, id, size));
    if (kind === "body") sources.push(...ids.map(id => url("avatar", id, fallbackSize)));

    let attempt = 0;
    img.onerror = () => {
        if (++attempt < sources.length) img.src = sources[attempt];
        else { img.onerror = null; img.hidden = true; }
    };
    if (sources.length) img.src = sources[0];
    else img.hidden = true;
}

function renderPodium(data, cat) {
    podium.replaceChildren();
    for (const rank of [2, 1, 3]) {
        const player = data[rank - 1];
        const card = document.createElement(player ? "button" : "article");
        if (player) { card.type = "button"; card.addEventListener("click", () => cat === "guilds" ? openGuild(player, rank) : openProfile(player, rank, cat)); }
        card.className = "lb-place place-" + rank;
        const badge = document.createElement("div");
        badge.className = "lb-rank";
        badge.textContent = "#" + rank;
        const head = document.createElement("img");
        head.alt = "";
        head.referrerPolicy = "no-referrer";
        if (player && cat !== "guilds") {
            loadLeaderboardSkin(head, player, "body", 150, 100);
        } else { head.style.visibility = "hidden"; }
        const name = document.createElement("strong");
        name.textContent = player ? player.player_name : "Laisva vieta";
        const score = document.createElement("div");
        score.className = "lb-podium-score";
        score.textContent = player ? formatScore(player.score, cat) : "—";
        if (player && cat === "guilds") guildName(name, player);
        card.append(badge);
        if (cat !== "guilds") card.append(head);
        card.append(name, score);
        if (!player) card.classList.add("lb-empty");
        podium.append(card);
    }
}
const rows = document.getElementById("lb-rows");
const status = document.getElementById("lb-status");
const updated = document.getElementById("lb-updated");
const number = new Intl.NumberFormat("lt-LT");
function formatScore(score, cat) {
    if (cat === "networth" || cat === "guilds") return number.format(score) + " €";
    if (cat !== "playtime") return number.format(score);
    const minutes = Math.max(0, Math.floor(Number(score)));
    return `${Math.floor(minutes/1440)} d. ${Math.floor(minutes/60)%24} val. ${minutes%60} min.`;
}
async function refresh(clear = false) {
    const id = ++requestId, cat = category;
    controller?.abort();
    controller = new AbortController();
    if (clear) { currentData = []; rows.replaceChildren(); podium.replaceChildren(); rest.hidden = true; updated.textContent = ""; }
    status.textContent = "Kraunama...";
    const query = new URLSearchParams({select:"player_uuid,player_name,score,updated_at",category:"eq."+cat,order:"score.desc,player_name.asc,player_uuid.asc",limit:"10"});
    try {
        const response = await fetch(endpoint+"?"+query, {headers:{apikey:key},signal:controller.signal,cache:"no-store"});
        if (!response.ok) throw new Error("HTTP "+response.status);
        const data = await response.json();
        if (id !== requestId) return;
        currentData = data;
        renderCurrent();
        const times=data.map(p=>Date.parse(p.updated_at)).filter(Number.isFinite);
        updated.textContent=times.length ? "Duomenys atnaujinti: "+new Date(Math.max(...times)).toLocaleString("lt-LT") : "";
        status.textContent=data.length ? "Automatiškai atnaujinama kas 60 sek." : "Šioje kategorijoje dar nėra duomenų.";
    } catch(error) {
        if(id!==requestId || error.name==="AbortError") return;
        status.textContent="Nepavyko gauti duomenų. Bus bandoma dar kartą.";
        console.error("Leaderboard request failed:",error);
    }
}
document.querySelectorAll(".lb-tabs button").forEach(button=>button.addEventListener("click",()=>{
    category=button.dataset.category;
    document.querySelectorAll(".lb-tabs button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    document.getElementById("lb-title").textContent="Top 10 • "+labels[category];
    document.getElementById("lb-score").textContent=category === "guilds" ? "Turto vertė" : labels[category];
    document.getElementById("lb-identity").textContent=category === "guilds" ? "Bendruomenė" : "Žaidėjas";
    document.getElementById("lb-search-label").textContent=category === "guilds" ? "Bendruomenės paieška" : "Žaidėjo paieška";
    document.getElementById("lb-search").placeholder=category === "guilds" ? "Bendruomenės pavadinimas..." : "Žaidėjo vardas...";
    document.getElementById("lb-description").textContent=descriptions[category];
    refresh(true);
}));
function renderCurrent() {
    const data=currentData, cat=category, term=document.getElementById("lb-search").value.trim().toLowerCase();
        rows.replaceChildren();
        renderPodium(data, cat);
        podium.querySelectorAll(".lb-place").forEach(card=>{ const name=card.querySelector("strong").textContent; card.hidden=!!term && !name.toLowerCase().includes(term); });
        rest.hidden = data.length <= 3;
        data.slice(3).forEach((player,i)=>{
            if (term && !player.player_name.toLowerCase().includes(term)) return;
            const tr=document.createElement("tr");
            const rank=tr.insertCell(); rank.textContent="#"+(i+4);
            const cell=tr.insertCell(), wrap=document.createElement("button");
            wrap.className="lb-player"; wrap.type="button"; wrap.addEventListener("click",()=>cat === "guilds" ? openGuild(player,i+4) : openProfile(player,i+4,cat));
            const head=document.createElement("img");
            head.alt=""; head.loading="lazy"; head.referrerPolicy="no-referrer";
            if (cat !== "guilds") loadLeaderboardSkin(head, player, "avatar", 40);
            const name=document.createElement("span"); name.textContent=player.player_name;
            if (cat === "guilds") guildName(name, player);
            if (cat !== "guilds") wrap.append(head);
            wrap.append(name); cell.append(wrap);
            tr.insertCell().textContent=formatScore(player.score,cat);
            rows.append(tr);
        });
        rest.hidden = rows.children.length === 0;
    document.getElementById("lb-search").setCustomValidity("");
}
document.getElementById("lb-search").addEventListener("input",renderCurrent);
// The same profile popup is also used on the homepage.
function openProfile(player, rank, cat) {
    return window.OsmiPlayerProfile.open(player, rank, cat);
}
const guildDialog = document.getElementById("lb-guild");
let guildRequest = 0;
document.getElementById("guild-close").onclick = () => guildDialog.close();
guildDialog.addEventListener("close", () => guildRequest++);
function plainGuildMemberName(value) {
    const name = String(value ?? "");
    const match = /^TextComponentImpl\{content='([^']*)'/.exec(name);
    return match ? match[1] : name;
}
async function openGuild(guild, rank) {
    const id = ++guildRequest;
    const name = document.getElementById("guild-name");
    name.style.color = "";
    guildName(name, guild);
    document.getElementById("guild-rank").textContent = "#" + rank + " • " + formatScore(guild.score, "guilds");
    const list = document.getElementById("guild-members");
    const note = document.getElementById("guild-note");
    list.replaceChildren(); note.textContent = "Kraunama…";
    if (!guildDialog.open) guildDialog.showModal();
    try {
        const query = new URLSearchParams({select:"guild_members",category:"eq.guilds",player_uuid:"eq."+guild.player_uuid});
        const response = await fetch(endpoint+"?"+query,{headers:{apikey:key},cache:"no-store"});
        if (!response.ok) throw Error("HTTP "+response.status);
        const [row] = await response.json();
        if (id !== guildRequest) return;
        if (!Array.isArray(row?.guild_members)) { note.textContent = "Narių duomenys dar nesinchronizuoti."; return; }
        const priority = {"Savininkas":0,"Pareigūnas":1,"Narys":2};
        const members = [...row.guild_members].sort((a,b)=>(priority[a.role]??3)-(priority[b.role]??3)||plainGuildMemberName(a.name).localeCompare(plainGuildMemberName(b.name)));
        note.textContent = "Nariai: " + members.length + "/10";
        for (const member of members) {
            const item = document.createElement("li"), button = document.createElement("button"), head = document.createElement("img"), label = document.createElement("strong"), role = document.createElement("span");
            const playerName = plainGuildMemberName(member.name);
            const uuid = String(member.uuid ?? "").trim();
            button.type = "button";
            button.className = "guild-member-button";
            head.alt=""; head.referrerPolicy="no-referrer";
            // Names also work when the server uses offline-mode UUIDs.
            const sources = ["https://mc-heads.net/avatar/"+encodeURIComponent(playerName)+"/40", "https://minotar.net/avatar/"+encodeURIComponent(playerName)+"/40", "https://mc-heads.net/avatar/"+encodeURIComponent(uuid)+"/40"];
            let attempt = 0;
            head.onerror = () => { if (++attempt < sources.length) head.src = sources[attempt]; else { head.onerror = null; head.hidden = true; } };
            head.src = sources[0];
            label.textContent=playerName; role.textContent=member.role;
            button.addEventListener("click", () => openProfile({player_uuid:uuid,player_name:playerName}, null, null));
            button.append(head,label,role); item.append(button); list.append(item);
        }
    } catch (error) { if (id === guildRequest) note.textContent = "Nepavyko gauti narių sąrašo."; }
}
refresh(true);
setInterval(()=>refresh(),60000);
