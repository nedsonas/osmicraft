(() => {
    const endpoint = "https://xshhxhziklvxkeropewc.supabase.co/rest/v1/shop_catalog";
    const key = "sb_publishable_HaqsnH3XYuEh79MOw46dnw_4484MkX-";
    const items = [["coal", "Coal", "materials", "", ""], ["raw_iron", "Raw Iron", "materials", "", ""], ["iron_ingot", "Iron Ingot", "materials", "", ""], ["raw_gold", "Raw Gold", "materials", "", ""], ["gold_ingot", "Gold Ingot", "materials", "", ""], ["raw_copper", "Raw Copper", "materials", "", ""], ["copper_ingot", "Copper Ingot", "materials", "", ""], ["diamond", "Diamond", "materials", "", ""], ["emerald", "Emerald", "materials", "", ""], ["redstone", "Redstone", "materials", "", ""], ["lapis_lazuli", "Lapis Lazuli", "materials", "", ""], ["netherite_scrap", "Netherite Scrap", "materials", "", ""], ["netherite_ingot", "Netherite Ingot", "materials", "", ""], ["quartz", "Quartz", "materials", "", ""], ["amethyst_shard", "Amethyst Shard", "materials", "", ""], ["sethome", "SetHome Atrakinimas", "unlocks", "🏠", ""], ["backpack", "Backpack Unlock", "unlocks", "🎒", ""], ["repair", "Repair Scroll", "upgrades", "📜", ""], ["crystal", "Upgrade Crystal", "upgrades", "💎", ""], ["miner", "Miner’s Elixir", "upgrades", "🧪", ""], ["dashsword", "Dash Sword", "special", "⚔️", ""], ["infinitesponge", "Infinite Sponge", "special", "🧽", ""], ["timberaxe", "Treexecutioner", "special", "🪓", ""], ["fortunepick", "The Fortune", "special", "⛏️", ""], ["drillpick1", "Drill Pick", "special", "⛏️", ""], ["silkpick1", "Silk Pick", "special", "⛏️", ""], ["grappling", "Grappling Hook", "special", "🪝", ""]];

    const dlg = document.querySelector('#web-shop'), grid = document.querySelector('#shop-items'), status = document.querySelector('#shop-status'), tabs = document.querySelector('#shop-tabs');
    const categories = [['sell', 'Pardavimas'], ['unlocks', 'Atrakinimai'], ['upgrades', 'Patobulinimai'], ['special', 'Specialūs daiktai']];
    let selected = 'sell', prices = {}, timer, pending = false;
    const icons = { coal: '⬛', raw_iron: '🪨', raw_gold: '🟡', raw_copper: '🟠', emerald: '💚', redstone: '🔴', lapis_lazuli: '🔵', netherite_scrap: '🪨', netherite_ingot: '⬛', quartz: '🤍', amethyst_shard: '💜' };
    const assets = { iron_ingot: 'iron_ingot', raw_iron: 'raw_iron', raw_copper: 'raw_copper', raw_gold: 'raw_gold', gold_ingot: 'gold_ingot', copper_ingot: 'copper_ingot', diamond: 'diamond', dashsword: 'diamond_sword', coal: 'coal', emerald: 'emerald', redstone: 'redstone', lapis_lazuli: 'lapis_lazuli', netherite_ingot: 'netherite_ingot', netherite_scrap: 'netherite_scrap', quartz: 'quartz', amethyst_shard: 'amethyst_shard', sethome: 'sethome', backpack: 'backpack', infinitesponge: 'sponge', timberaxe: 'diamond_axe', fortunepick: 'diamond_pickaxe', drillpick1: 'diamond_pickaxe', silkpick1: 'diamond_pickaxe', grappling: 'fishing_rod',  crystal: null };
    function draw() {
        tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === selected)));
        grid.replaceChildren();
        for (const [id, name, cat, icon] of items) {
            if (cat !== (selected === 'sell' ? 'materials' : selected)) continue;
            const card = document.createElement('article'); card.className = 'shop-item';
            const picture = document.createElement('div'); picture.className = 'shop-icon';
            if (assets[id]) { const img = document.createElement('img'); img.src = '/images/shop/' + assets[id] + '.png'; img.alt = ''; picture.append(img); }
            else picture.textContent = icon || icons[id] || '◆';
            const title = document.createElement('strong'); title.textContent = name;
            const value = document.createElement('span'); value.className = 'shop-price';
            const price = prices[id + (selected === 'sell' ? '_sell' : '_buy')];
            value.textContent = typeof price === 'number' ? new Intl.NumberFormat('lt-LT').format(price) + ' €' : '—';
            card.append(picture, title, value); grid.append(card);
        }
    }
    for (const [id, label] of categories) { const b = document.createElement('button'); b.type = 'button'; b.dataset.category = id; b.textContent = label; b.onclick = () => { selected = id; draw(); }; tabs.append(b); }
    async function refresh() {
        if (pending) return; pending = true; try {
            const r = await fetch(endpoint + '?id=eq.1&select=prices,updated_at', { headers: { apikey: key }, cache: 'no-store' });
            if (!r.ok) throw Error('HTTP ' + r.status); const [row] = await r.json(); if (!row) throw Error('No data');
            prices = row.prices || {}; draw(); status.textContent = 'Kainos atnaujintos: ' + new Date(row.updated_at).toLocaleString('lt-LT');
        } catch { status.textContent = 'Nepavyko gauti aktualių kainų. ' + (Object.keys(prices).length ? 'Rodomos paskutinės gautos kainos.' : 'Kainos dar nesinchronizuotos.'); } finally { pending = false; }
    }
    document.querySelector('#open-shop').addEventListener('click', () => { selected = 'sell'; dlg.showModal(); draw(); refresh(); clearInterval(timer); timer = setInterval(refresh, 60000); });
    document.querySelector('#close-shop').addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => clearInterval(timer));
})();
