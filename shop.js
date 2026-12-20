(() => {
    // Current catalog and base prices from shop(20261220-203611).sk.
    // The publishable key is intentionally client-side. Supabase RLS must allow only public reads.
    const endpoint = "https://xshhxhziklvxkeropewc.supabase.co/rest/v1/shop_catalog";
    const key = "sb_publishable_HaqsnH3XYuEh79MOw46dnw_4484MkX-";
    // [id, display name, category, fallback icon, base price]
    const items = [
        ["coal", "Coal", "materials", "", 5],
        ["raw_iron", "Raw Iron", "materials", "", 10],
        ["raw_iron_block", "Raw Iron Block", "materials", "🪨", 90],
        ["raw_gold", "Raw Gold", "materials", "", 15],
        ["raw_gold_block", "Raw Gold Block", "materials", "🪨", 135],
        ["raw_copper", "Raw Copper", "materials", "", 4],
        ["raw_copper_block", "Raw Copper Block", "materials", "🪨", 36],
        ["diamond", "Diamond", "materials", "", 100],
        ["emerald", "Emerald", "materials", "", 15],
        ["redstone", "Redstone", "materials", "", 4],
        ["lapis_lazuli", "Lapis Lazuli", "materials", "", 4],
        ["netherite_scrap", "Netherite Scrap", "materials", "", 750],
        ["netherite_ingot", "Netherite Ingot", "materials", "", 3250],
        ["quartz", "Quartz", "materials", "", 7],
        ["amethyst_shard", "Amethyst Shard", "materials", "", 5],
        ["rotten_flesh", "Rotten Flesh", "drops", "🧟", 3],
        ["bone", "Bone", "drops", "🦴", 4],
        ["arrow", "Arrow", "drops", "🏹", 2],
        ["string", "String", "drops", "🧶", 4],
        ["spider_eye", "Spider Eye", "drops", "🕷️", 4],
        ["gunpowder", "Gunpowder", "drops", "💥", 6],
        ["ender_pearl", "Ender Pearl", "drops", "🟢", 7],
        ["blaze_rod", "Blaze Rod", "drops", "🔥", 10],
        ["breeze_rod", "Breeze Rod", "drops", "🌬️", 15],
        ["slime_ball", "Slimeball", "drops", "🟩", 5],
        ["magma_cream", "Magma Cream", "drops", "🟠", 6],
        ["ghast_tear", "Ghast Tear", "drops", "💧", 12],
        ["phantom_membrane", "Phantom Membrane", "drops", "🪽", 8],
        ["leather", "Leather", "drops", "🟫", 5],
        ["rabbit_hide", "Rabbit Hide", "drops", "🐇", 3],
        ["feather", "Feather", "drops", "🪶", 2],
        ["ink_sac", "Ink Sac", "drops", "⚫", 3],
        ["glow_ink_sac", "Glow Ink Sac", "drops", "✨", 4],
        ["prismarine_shard", "Prismarine Shard", "drops", "🔹", 4],
        ["prismarine_crystals", "Prismarine Crystals", "drops", "💠", 6],
        ["shulker_shell", "Shulker Shell", "drops", "🐚", 25],
        ["sethome", "SetHome Atrakinimas", "unlocks", "🏠", 5000],
        ["backpack", "Backpack atrakinimas", "unlocks", "🎒", 10000],
        ["backpack_expansion", "Backpack dydžio atrakinimas", "unlocks", "🎒", 15000],
        ["quests", "Quests Atrakinimas", "unlocks", "📖", 10000],
        ["modifiers", "Modifiers Atrakinimas", "unlocks", "⚒️", 15000],
        ["shop", "Shop Atrakinimas", "unlocks", "🛒", 25000],
        ["repair", "Repair Scroll", "upgrades", "📜", 1500],
        ["crystal", "Upgrade Crystal", "upgrades", "💎", 15000],
        ["miner", "Miner’s Elixir", "upgrades", "🧪", 1500],
        ["dashsword", "Dash Sword", "special", "⚔️", 7500],
        ["infinitesponge", "Infinite Sponge", "special", "🧽", 1000],
        ["timberaxe", "Treexecutioner", "special", "🪓", 15000],
        ["fortunepick", "The Fortune", "special", "⛏️", 25000],
        ["drillpick1", "Drill Pick", "special", "⛏️", 40000],
        ["silkpick1", "Silk Pick", "special", "⛏️", 40000],
        ["grappling", "Grappling Hook", "special", "🪝", 10000]
    ];
    const assets = { raw_iron: 'raw_iron', raw_copper: 'raw_copper', raw_gold: 'raw_gold', diamond: 'diamond', dashsword: 'diamond_sword', coal: 'coal', emerald: 'emerald', redstone: 'redstone', lapis_lazuli: 'lapis_lazuli', netherite_ingot: 'netherite_ingot', netherite_scrap: 'netherite_scrap', quartz: 'quartz', amethyst_shard: 'amethyst_shard', sethome: 'sethome', backpack: 'backpack', backpack_expansion: 'backpack', infinitesponge: 'sponge', timberaxe: 'diamond_axe', fortunepick: 'diamond_pickaxe', drillpick1: 'diamond_pickaxe', silkpick1: 'diamond_pickaxe', grappling: 'fishing_rod',  crystal: null };
    const rawBlocks = {"raw_iron_block": "raw_iron", "raw_gold_block": "raw_gold", "raw_copper_block": "raw_copper"};
    const unlockIcons = new Set(['quests', 'modifiers', 'shop']);
    const icons = { coal: '⬛', raw_iron: '🪨', raw_gold: '🟡', raw_copper: '🟠', emerald: '💚', redstone: '🔴', lapis_lazuli: '🔵', netherite_scrap: '🪨', netherite_ingot: '⬛', quartz: '🤍', amethyst_shard: '💜' };

    const categories = [['sell', 'Pardavimas'], ['drops', "Mob'ų dropai"], ['unlocks', 'Atrakinimai'], ['upgrades', 'Patobulinimai'], ['special', 'Specialūs daiktai']];
    const dlg = document.querySelector('#web-shop');
    const grid = document.querySelector('#shop-items');
    const status = document.querySelector('#shop-status');
    const tabs = document.querySelector('#shop-tabs');
    const openButton = document.querySelector('#open-shop');
    const closeButton = document.querySelector('#close-shop');
    if (!dlg || !grid || !status || !tabs || !openButton || !closeButton) return;

    const sellingCategory = cat => cat === 'materials' || cat === 'drops';
    const priceKey = (id, cat) => id + (sellingCategory(cat) ? '_sell' : '_buy');
    const basePrices = Object.fromEntries(items.map(([id, , cat, , price]) => [priceKey(id, cat), price]));
    const fixedPrices = new Set(['diamond', 'netherite_scrap', 'netherite_ingot']);
    const number = new Intl.NumberFormat('lt-LT');
    let selected = 'sell', prices = {...basePrices}, timer, pending = false;
    let hasSyncedPrices = false;
    const fallbackStatus = 'Rodomos pradinės kainos pagal dabartinę serverio parduotuvę.';

    const footer = Array.from(dlg.querySelectorAll('p')).find(p => p !== status && p.textContent.includes('/shop'));
    if (footer) footer.textContent = 'Parduotuvę atidaryk pas NPC arba naudok /shop, jei turi komandos atrakinimą.';

    function drawIcon(picture, id, cat, icon) {
        const useWebimg = Boolean(rawBlocks[id]) || unlockIcons.has(id);
        const asset = useWebimg ? id : (cat === 'drops' ? id : assets[id]);
        const fallback = () => { picture.textContent = icon || icons[id] || '◆'; };
        if (!asset) { fallback(); return; }

        const img = document.createElement('img');
        img.alt = '';
        img.src = (useWebimg ? '/images/webimg/' : (cat === 'drops' ? '/images/mobdrops/' : '/images/shop/')) + asset + '.png';
        img.onerror = () => {
            if (cat === 'drops') {
                // Older website versions stored mob drops alongside the shop icons.
                img.onerror = fallback;
                img.src = '/images/shop/' + asset + '.png';
                return;
            }
            if (!rawBlocks[id]) { fallback(); return; }
            // Reuse the raw ore sprite if the dedicated PNG has not been uploaded yet.
            img.onerror = fallback;
            img.src = '/images/shop/' + rawBlocks[id] + '.png';
        };
        picture.append(img);
    }

    function draw() {
        tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === selected)));
        grid.replaceChildren();
        if (selected === 'sell' || selected === 'drops') {
            const note = document.createElement('p');
            note.textContent = selected === 'sell'
                ? 'Rodomos pradinės kainos. Parduodant daugiau, kaina mažėja; po 1 val. atsistato. Neapdorotos rūdos ir jos blokai dalijasi pardavimo limitu (1 blokas = 9 vnt.). Deimantų ir netherite kainos nekinta.'
                : 'Rodomos pradinės kainos. Parduodant daugiau, kaina mažėja; po 1 val. atsistato.';
            note.style.gridColumn = '1 / -1';
            grid.append(note);
        }
        for (const [id, name, cat, icon] of items) {
            if (cat !== (selected === 'sell' ? 'materials' : selected)) continue;
            const card = document.createElement('article');
            card.className = 'shop-item';
            const picture = document.createElement('div');
            picture.className = 'shop-icon';
            drawIcon(picture, id, cat, icon);
            const title = document.createElement('strong');
            title.textContent = name;
            const value = document.createElement('span');
            value.className = 'shop-price';
            const selling = sellingCategory(cat);
            const fixed = fixedPrices.has(id);
            const price = prices[priceKey(id, cat)];
            value.textContent = (selling && !fixed ? 'Iki ' : '') + number.format(price) + ' €';
            if (selling && !fixed) value.title = 'Kaina mažėja pagal tavo parduotą kiekį per 1 valandą. Tiksli kaina rodoma serveryje.';
            card.append(picture, title, value);
            grid.append(card);
        }
    }

    for (const [id, label] of categories) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.category = id;
        b.textContent = label;
        b.onclick = () => { selected = id; draw(); };
        tabs.append(b);
    }

    async function refresh() {
        if (pending) return;
        pending = true;
        try {
            const r = await fetch(endpoint + '?id=eq.1&select=prices,updated_at', {
                headers: {apikey: key},
                cache: 'no-store',
                signal: AbortSignal.timeout(8000)
            });
            if (!r.ok) throw Error('HTTP ' + r.status);
            const [row] = await r.json();
            if (!row || !row.prices) throw Error('No price snapshot');
            // Old sync plugins may still publish ingots but not raw ore blocks.
            // Never mix an outdated/incomplete catalog with the new prices.
            const complete = Object.keys(basePrices).every(k =>
                typeof row.prices[k] === 'number' && Number.isFinite(row.prices[k]) && row.prices[k] > 0
            );
            if (!complete) {
                status.textContent = hasSyncedPrices
                    ? 'Kainų sinchronizacija nepilna. Rodomos paskutinės gautos kainos.'
                    : fallbackStatus + ' Laukiama atnaujintos kainų sinchronizacijos.';
                return;
            }
            prices = Object.fromEntries(Object.keys(basePrices).map(k => [k, row.prices[k]]));
            hasSyncedPrices = true;
            draw();
            const updated = new Date(row.updated_at);
            status.textContent = Number.isFinite(updated.getTime())
                ? 'Kainos atnaujintos: ' + updated.toLocaleString('lt-LT')
                : 'Kainos sinchronizuotos.';
        } catch {
            status.textContent = hasSyncedPrices
                ? 'Nepavyko gauti aktualių kainų. Rodomos paskutinės gautos kainos.'
                : fallbackStatus + ' Nepavyko gauti sinchronizuotų kainų.';
        } finally {
            pending = false;
        }
    }

    openButton.addEventListener('click', () => {
        selected = 'sell';
        dlg.showModal();
        draw();
        if (!hasSyncedPrices) status.textContent = fallbackStatus;
        clearInterval(timer);
        refresh();
        timer = setInterval(refresh, 60000);
    });
    closeButton.addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => clearInterval(timer));
})();
