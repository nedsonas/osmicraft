(() => {
// Armor stats from itemprogression(4).sk at levels 1, 6, 11, 16, 21.
const materials = ['Leather', 'Chainmail', 'Copper', 'Iron', 'Golden', 'Diamond', 'Netherite'];
const tiers = [
    'Worn', 'Refined', 'Superior', 'Exalted', 'Masterwork'
];
const tierColors = {
    Worn: '#ded9d3', Refined: '#77df86', Superior: '#68baff', Exalted: '#cf91ff', Masterwork: '#ffd36a'
};
const materialColors = { Leather: '#c9a477', Chainmail: '#b8b8c2', Copper: '#e69a72', Iron: '#e0e0e5', Golden: '#ffd36a', Diamond: '#66e5db', Netherite: '#b3a0b8' };
const armor = [
    {type: 'Helmet', icon: '⛑️', stat: null},
    {type: 'Chestplate', icon: '🛡️', stat: 'Bonus Health'},
    {type: 'Leggings', icon: '👖', stat: 'Movement Speed'},
    {type: 'Boots', icon: '🥾', stat: 'Fall Damage Reduction'}
];
// Edit any stat below. Each piece, material and quality is independent.
// Values match the minimum level of each tier; add or remove stat fields freely.
const armorStats = {
    Helmet: {
        Leather: {
            Worn: { 'Armor': '0.7' },
            Refined: { 'Armor': '0.71' },
            Superior: { 'Armor': '0.73' },
            Exalted: { 'Armor': '0.77' },
            Masterwork: { 'Armor': '0.82' },
        },
        Chainmail: {
            Worn: { 'Armor': '1.3' },
            Refined: { 'Armor': '1.33' },
            Superior: { 'Armor': '1.38' },
            Exalted: { 'Armor': '1.5' },
            Masterwork: { 'Armor': '1.61' },
        },
        Copper: {
            Worn: { 'Armor': '1.2' },
            Refined: { 'Armor': '1.24' },
            Superior: { 'Armor': '1.3' },
            Exalted: { 'Armor': '1.45' },
            Masterwork: { 'Armor': '1.59' },
        },
        Iron: {
            Worn: { 'Armor': '1.1' },
            Refined: { 'Armor': '1.15' },
            Superior: { 'Armor': '1.22' },
            Exalted: { 'Armor': '1.39' },
            Masterwork: { 'Armor': '1.56' },
        },
        Golden: {
            Worn: { 'Armor': '1.3' },
            Refined: { 'Armor': '1.33' },
            Superior: { 'Armor': '1.38' },
            Exalted: { 'Armor': '1.5' },
            Masterwork: { 'Armor': '1.61' },
        },
        Diamond: {
            Worn: { 'Armor': '1.05', 'Toughness': '0.7' },
            Refined: { 'Armor': '1.18', 'Toughness': '0.78' },
            Superior: { 'Armor': '1.36', 'Toughness': '0.91' },
            Exalted: { 'Armor': '1.79', 'Toughness': '1.19' },
            Masterwork: { 'Armor': '2.21', 'Toughness': '1.47' },
        },
        Netherite: {
            Worn: { 'Armor': '1.05', 'Toughness': '1.05', 'Knockback Resistance': '10%' },
            Refined: { 'Armor': '1.18', 'Toughness': '1.18', 'Knockback Resistance': '10%' },
            Superior: { 'Armor': '1.36', 'Toughness': '1.36', 'Knockback Resistance': '10%' },
            Exalted: { 'Armor': '1.79', 'Toughness': '1.79', 'Knockback Resistance': '10%' },
            Masterwork: { 'Armor': '2.21', 'Toughness': '2.21', 'Knockback Resistance': '10%' },
        },
    },
    Chestplate: {
        Leather: {
            Worn: { 'Armor': '2.1', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '2.14', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '2.19', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '2.32', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '2.45', 'Bonus Hearts': '+0.8' },
        },
        Chainmail: {
            Worn: { 'Armor': '3.25', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.33', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.46', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '3.74', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '4.02', 'Bonus Hearts': '+0.8' },
        },
        Copper: {
            Worn: { 'Armor': '3', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.1', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.26', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '3.61', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '3.97', 'Bonus Hearts': '+0.8' },
        },
        Iron: {
            Worn: { 'Armor': '3.3', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.45', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.67', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '4.18', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '4.69', 'Bonus Hearts': '+0.8' },
        },
        Golden: {
            Worn: { 'Armor': '3.25', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.33', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.46', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '3.74', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '4.02', 'Bonus Hearts': '+0.8' },
        },
        Diamond: {
            Worn: { 'Armor': '2.8', 'Toughness': '0.7', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.13', 'Toughness': '0.78', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.63', 'Toughness': '0.91', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '4.76', 'Toughness': '1.19', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '5.89', 'Toughness': '1.47', 'Bonus Hearts': '+0.8' },
        },
        Netherite: {
            Worn: { 'Armor': '2.8', 'Toughness': '1.05', 'Knockback Resistance': '10%', 'Bonus Hearts': '+0' },
            Refined: { 'Armor': '3.13', 'Toughness': '1.18', 'Knockback Resistance': '10%', 'Bonus Hearts': '+0.2' },
            Superior: { 'Armor': '3.63', 'Toughness': '1.36', 'Knockback Resistance': '10%', 'Bonus Hearts': '+0.4' },
            Exalted: { 'Armor': '4.76', 'Toughness': '1.79', 'Knockback Resistance': '10%', 'Bonus Hearts': '+0.6' },
            Masterwork: { 'Armor': '5.89', 'Toughness': '2.21', 'Knockback Resistance': '10%', 'Bonus Hearts': '+0.8' },
        },
    },
    Leggings: {
        Leather: {
            Worn: { 'Armor': '1.4', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '1.43', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '1.46', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '1.55', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '1.63', 'Movement Speed': '+8%' },
        },
        Chainmail: {
            Worn: { 'Armor': '2.6', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '2.67', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '2.77', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '2.99', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '3.22', 'Movement Speed': '+8%' },
        },
        Copper: {
            Worn: { 'Armor': '1.8', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '1.86', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '1.96', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '2.17', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '2.38', 'Movement Speed': '+8%' },
        },
        Iron: {
            Worn: { 'Armor': '2.75', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '2.88', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '3.06', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '3.49', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '3.91', 'Movement Speed': '+8%' },
        },
        Golden: {
            Worn: { 'Armor': '1.95', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '2', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '2.07', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '2.24', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '2.41', 'Movement Speed': '+8%' },
        },
        Diamond: {
            Worn: { 'Armor': '2.1', 'Toughness': '0.7', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '2.35', 'Toughness': '0.78', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '2.72', 'Toughness': '0.91', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '3.57', 'Toughness': '1.19', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '4.42', 'Toughness': '1.47', 'Movement Speed': '+8%' },
        },
        Netherite: {
            Worn: { 'Armor': '2.1', 'Toughness': '1.05', 'Knockback Resistance': '10%', 'Movement Speed': '+0%' },
            Refined: { 'Armor': '2.35', 'Toughness': '1.18', 'Knockback Resistance': '10%', 'Movement Speed': '+2%' },
            Superior: { 'Armor': '2.72', 'Toughness': '1.36', 'Knockback Resistance': '10%', 'Movement Speed': '+4%' },
            Exalted: { 'Armor': '3.57', 'Toughness': '1.79', 'Knockback Resistance': '10%', 'Movement Speed': '+6%' },
            Masterwork: { 'Armor': '4.42', 'Toughness': '2.21', 'Knockback Resistance': '10%', 'Movement Speed': '+8%' },
        },
    },
    Boots: {
        Leather: {
            Worn: { 'Armor': '0.7', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '0.71', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '0.73', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '0.77', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '0.82', 'Fall Damage Reduction': '12%' },
        },
        Chainmail: {
            Worn: { 'Armor': '0.65', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '0.67', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '0.69', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '0.75', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '0.8', 'Fall Damage Reduction': '12%' },
        },
        Copper: {
            Worn: { 'Armor': '0.6', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '0.62', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '0.65', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '0.72', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '0.79', 'Fall Damage Reduction': '12%' },
        },
        Iron: {
            Worn: { 'Armor': '1.1', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '1.15', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '1.22', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '1.39', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '1.56', 'Fall Damage Reduction': '12%' },
        },
        Golden: {
            Worn: { 'Armor': '0.65', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '0.67', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '0.69', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '0.75', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '0.8', 'Fall Damage Reduction': '12%' },
        },
        Diamond: {
            Worn: { 'Armor': '1.05', 'Toughness': '0.7', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '1.18', 'Toughness': '0.78', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '1.36', 'Toughness': '0.91', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '1.79', 'Toughness': '1.19', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '2.21', 'Toughness': '1.47', 'Fall Damage Reduction': '12%' },
        },
        Netherite: {
            Worn: { 'Armor': '1.05', 'Toughness': '1.05', 'Knockback Resistance': '10%', 'Fall Damage Reduction': '0%' },
            Refined: { 'Armor': '1.18', 'Toughness': '1.18', 'Knockback Resistance': '10%', 'Fall Damage Reduction': '3%' },
            Superior: { 'Armor': '1.36', 'Toughness': '1.36', 'Knockback Resistance': '10%', 'Fall Damage Reduction': '6%' },
            Exalted: { 'Armor': '1.79', 'Toughness': '1.79', 'Knockback Resistance': '10%', 'Fall Damage Reduction': '9%' },
            Masterwork: { 'Armor': '2.21', 'Toughness': '2.21', 'Knockback Resistance': '10%', 'Fall Damage Reduction': '12%' },
        },
    },
};
function variant(w, m, t) {
    return {name: `${t} ${m} ${w.type}`, tier: t, color: tierColors[t],
        image: `${m.toLowerCase()}_${w.type.toLowerCase()}.png`,
        stats: {Type: w.type, ...armorStats[w.type][m][t]}};
}
// ===== CAROUSEL AND CARD RENDERING =====
const modal = document.querySelector('#armor-dialog');
const stage = modal.querySelector('.weapon-stage'), ring = modal.querySelector('.weapon-ring'), dots = modal.querySelector('.weapon-dots');
let index = 0, start = null, dragged = false, radius = 0;
const step = 360 / armor.length;
const mod = n => (n % armor.length + armor.length) % armor.length;
function select(i) { let d = i - mod(index); if (d > armor.length / 2)
    d -= armor.length; if (d < -armor.length / 2)
    d += armor.length; index += d; update(); }
function element(tag, cls, value) { const e = document.createElement(tag); e.className = cls; if (value !== undefined)
    e.textContent = value; return e; }
armor.forEach((w, i) => {
    const c = element('article', 'weapon-card');
    c.setAttribute('aria-label', w.type);
    const content = element('div', 'wc-content'), buttons = element('div', 'wc-materials');
    const tierButtons = element('div', 'wc-materials wc-tiers');
    const materialLabel = element('div', 'wc-selector-label', 'Material'), tierLabel = element('div', 'wc-selector-label', 'Quality Tier');
    c.append(content);
    c.append(materialLabel, buttons);
    c.append(tierLabel, tierButtons);
    let material = 'Diamond', tier = 'Worn';
    function render() {
        const v = variant(w, material, tier);
        content.replaceChildren();
        c.style.setProperty("--tier-color", v.color);
        const header = element('div', 'wc-header'), picture = element('span', 'wc-picture'), img = element('img', 'wc-image'), icon = element('span', 'weapon-icon', w.icon);
        img.alt = '';
        img.draggable = false;
        icon.hidden = true;
        img.onerror = () => { img.hidden = true; icon.hidden = false; };
        img.src = v.image === 'diamond_chestplate.png' ? '/images/webimg/diamond_chestplate.png' : '/images/webimg/' + v.image;
        picture.append(img, icon);
        const identity = element('span', 'wc-identity'), name = element('strong', 'wc-name', v.name);
        name.style.color = v.color;
        identity.append(name, element('small', 'wc-tier', v.tier));
        header.append(picture, identity);
        content.append(header);
        const stats = element('div', 'wc-stats');
        Object.entries(v.stats).forEach(([k, val]) => { const row = element('span', 'wc-stat'), value = element('span', 'wc-value', String(val)); if (k === 'Lifesteal')
            value.style.color = '#ff5555'; row.append(element('span', 'wc-label', k + ':'), value); stats.append(row); });
        content.append(stats);
        Array.from(buttons.children).forEach(b => b.setAttribute('aria-pressed', String(b.textContent === material)));
        Array.from(tierButtons.children).forEach(b => b.setAttribute('aria-pressed', String(b.textContent === tier)));
    }
    materials.forEach(m => { const b = element('button', 'wc-material', m); b.type = 'button'; b.style.setProperty('--option-color', materialColors[m]); b.onclick = e => { e.stopPropagation(); material = m; render(); if (mod(index) !== i)
        select(i); }; buttons.append(b); });
    tiers.forEach(t => { const b = element('button', 'wc-tier-button', t); b.type = 'button'; b.style.setProperty('--option-color', tierColors[t]); b.onclick = e => { e.stopPropagation(); tier = t; render(); if (mod(index) !== i)
        select(i); }; tierButtons.append(b); });
    render();
    c.onclick = () => { if (!dragged)
        select(i); };
    ring.append(c);
    const d = element('button', '');
    d.type = 'button';
    d.setAttribute('aria-label', w.type);
    d.onclick = () => select(i);
    dots.append(d);
});
// ===== ROTATION AND DRAGGING =====
function rotate(angle) { ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`; }
function update() { const active = mod(index), w = armor[active]; radius = Math.max(150, (ring.firstElementChild.offsetWidth + 30) / 2 / Math.tan(Math.PI / armor.length) + 65); Array.from(ring.children).forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; c.classList.toggle('active', i === active); c.tabIndex = i === active ? 0 : -1; c.querySelectorAll('button').forEach(b => b.tabIndex = i === active ? 0 : -1); }); rotate(-index * step); Array.from(dots.children).forEach((d, i) => { d.classList.toggle('active', i === active); d.setAttribute('aria-pressed', String(i === active)); }); document.querySelector('#armor-count').textContent = `${active + 1} / ${armor.length}`; }
function move(d) { index += d; update(); }
document.querySelector('#armor-prev').onclick = () => move(-1);
document.querySelector('#armor-next').onclick = () => move(1);
stage.addEventListener('keydown', e => { if ([
    'ArrowLeft', 'ArrowRight'
].includes(e.key)) {
    e.preventDefault();
    move(e.key === 'ArrowRight' ? 1 : -1);
} });
stage.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('.wc-materials'))
    return; start = e.clientX; dragged = false; });
stage.addEventListener('pointermove', e => { if (start === null)
    return; const dx = e.clientX - start; if (Math.abs(dx) > 8 && !dragged) {
    dragged = true;
    stage.setPointerCapture(e.pointerId);
    ring.classList.add('dragging');
} if (dragged)
    rotate(-index * step + dx * .45); });
function finish(e) { if (start === null)
    return; const dx = e.clientX - start; start = null; ring.classList.remove('dragging'); if (dragged && Math.abs(dx) > 30)
    index -= Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) * .45 / step)); update(); }
stage.addEventListener('pointerup', finish);
stage.addEventListener('pointercancel', () => { start = null; ring.classList.remove('dragging'); update(); });
// ===== POPUP CONTROLS =====
const opener = document.querySelector('#open-armor');
opener.onclick = () => { modal.showModal(); document.body.classList.add('weapon-modal-open'); update(); };
document.querySelector('#close-armor').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close();
} });
modal.addEventListener('close', () => { document.body.classList.remove('weapon-modal-open'); start = null; dragged = false; ring.classList.remove('dragging'); opener.focus(); });
window.addEventListener('resize', () => { if (modal.open)
    update(); });

})();
