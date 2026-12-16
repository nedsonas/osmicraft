// Edit each weapon tier below. Materials share the same displayed stats.
// ===== SETTINGS =====
const materials = [
    'Wooden', 'Stone', 'Copper', 'Iron', 'Golden', 'Diamond', 'Netherite'
];
const tiers = [
    'Worn', 'Refined', 'Superior', 'Exalted', 'Masterwork'
];
const tierColors = {
    Worn: '#ded9d3', Refined: '#77df86', Superior: '#68baff', Exalted: '#cf91ff', Masterwork: '#ffd36a'
};
const materialColors = { Wooden: '#c9a477', Stone: '#b8b8c2', Copper: '#e69a72', Iron: '#e0e0e5', Golden: '#ffd36a', Diamond: '#66e5db', Netherite: '#b3a0b8' };
// Edit the values for each weapon and tier below.
// PNG names are automatic unless overridden.
// ===== EDIT WEAPON STATS HERE =====
// Staff damage uses the same progression multiplier as existing weapons.
// Approximate multipliers inferred from the existing displayed weapon stats.
const staffMultipliers = [0.64, 0.84, 1.04, 1.24, 1.44];
function staffTiers(effect) {
    return Object.fromEntries(tiers.map((tier, i) => [tier, {stats: {
        'Magic Damage': `~${(4 * staffMultipliers[i]).toFixed(2)} hearts${i === 4 ? ' (MAX LEVEL: ~6.40 hearts)' : ''}`,
        Cooldown: `${5 - i * 0.5} s${i === 4 ? ' (MAX LEVEL: 2.5 s)' : ''}`,
        Effect: effect,
    }}]));
}
const weapons = [
    {
        // ================= SCYTHE =================
        type: 'Scythe',
        icon: '🌙',
        tiers: {
            Worn: {
                stats: {
                    Damage: '51%',
                    Lifesteal: '0 hearts',
                    Cooldown: '3 seconds'
                }
            },
            Refined: {
                stats: {
                    Damage: '67%',
                    Lifesteal: '0.25 hearts',
                    Cooldown: '3 seconds'
                }
            },
            Superior: {
                stats: {
                    Damage: '83%',
                    Lifesteal: '0.5 hearts',
                    Cooldown: '3 seconds'
                }
            },
            Exalted: {
                stats: {
                    Damage: '99%',
                    Lifesteal: '0.75 hearts',
                    Cooldown: '3 seconds'
                }
            },
            Masterwork: {
                stats: {
                    Damage: '115% (MAX LEVEL: 128%)',
                    Lifesteal: '1 heart (MAX LEVEL: 1.25 hearts)',
                    Cooldown: '3 seconds'
                }
            },
        }
    },
    {
        // ================= SWORD =================
        type: 'Sword',
        icon: '⚔️',
        tiers: {
            Worn: {
                stats: {
                    Damage: '60%'
                }
            },
            Refined: {
                stats: {
                    Damage: '79%'
                }
            },
            Superior: {
                stats: {
                    Damage: '98%'
                }
            },
            Exalted: {
                stats: {
                    Damage: '116%'
                }
            },
            Masterwork: {
                stats: {
                    Damage: '135% (MAX LEVEL: 150%)'
                }
            },
        }
    },
    {
        // ================= GREATSWORD =================
        type: 'Greatsword',
        icon: '🗡️',
        tiers: {
            Worn: {
                stats: {
                    Damage: '81%'
                }
            },
            Refined: {
                stats: {
                    Damage: '106%'
                }
            },
            Superior: {
                stats: {
                    Damage: '132%'
                }
            },
            Exalted: {
                stats: {
                    Damage: '157%'
                }
            },
            Masterwork: {
                stats: {
                    Damage: '182% (MAX LEVEL: 203%)'
                }
            },
        }
    },
    {
        // ================= KATANA =================
        type: 'Katana',
        icon: '⚔️',
        tiers: {
            Worn: {
                stats: {
                    Damage: '54%',
                    'Attack Speed': '+0%'
                }
            },
            Refined: {
                stats: {
                    Damage: '71%',
                    'Attack Speed': '+5%'
                }
            },
            Superior: {
                stats: {
                    Damage: '88%',
                    'Attack Speed': '+10%'
                }
            },
            Exalted: {
                stats: {
                    Damage: '105%',
                    'Attack Speed': '+15%'
                }
            },
            Masterwork: {
                stats: {
                    Damage: '122% (MAX LEVEL: 135%)',
                    'Attack Speed': '+20% (MAX LEVEL: +25%)'
                }
            },
        }
    },
    { type: 'Fire Staff', icon: '🔥', image: 'fire_staff.png', staff: true, tiers: staffTiers('Burns enemies for 3 seconds') },
    { type: 'Frost Staff', icon: '❄️', image: 'frost_staff.png', staff: true, tiers: staffTiers('Slowness II for 4 seconds') },
];
// ===== ITEM VARIANT RESOLUTION =====
function variant(w, m, t) {
    const custom = w.tiers?.[t] || {};
    return {
        name: w.staff ? `${t} ${w.type}` : `${t} ${m} ${w.type}`, tier: t, color: tierColors[t], image: w.image || `${m.toLowerCase()}_${w.type.toLowerCase()}.png`, ...custom, stats: {
            Type: w.type, ...(w.staff ? {} : {Damage: "To be added"}), ...custom.stats
        }
    };
}
// ===== CAROUSEL AND CARD RENDERING =====
const stage = document.querySelector('.weapon-stage'), ring = document.querySelector('.weapon-ring'), dots = document.querySelector('.weapon-dots');
let index = 0, start = null, dragged = false, radius = 0;
const step = 360 / weapons.length;
const mod = n => (n % weapons.length + weapons.length) % weapons.length;
function select(i) { let d = i - mod(index); if (d > weapons.length / 2)
    d -= weapons.length; if (d < -weapons.length / 2)
    d += weapons.length; index += d; update(); }
function element(tag, cls, value) { const e = document.createElement(tag); e.className = cls; if (value !== undefined)
    e.textContent = value; return e; }
weapons.forEach((w, i) => {
    const c = element('article', 'weapon-card');
    c.setAttribute('aria-label', w.type);
    const content = element('div', 'wc-content'), buttons = element('div', 'wc-materials');
    const tierButtons = element('div', 'wc-materials wc-tiers');
    const materialLabel = element('div', 'wc-selector-label', 'Material'), tierLabel = element('div', 'wc-selector-label', 'Quality Tier');
    c.append(content);
    if (!w.staff) c.append(materialLabel, buttons);
    c.append(tierLabel, tierButtons);
    let material = 'Wooden', tier = 'Worn';
    function render() {
        const v = variant(w, material, tier);
        content.replaceChildren();
        c.style.setProperty("--tier-color", v.color);
        const header = element('div', 'wc-header'), picture = element('span', 'wc-picture'), img = element('img', 'wc-image'), icon = element('span', 'weapon-icon', w.icon);
        img.alt = '';
        img.draggable = false;
        icon.hidden = true;
        img.onerror = () => { img.hidden = true; icon.hidden = false; };
        img.src = '/images/weapons/' + v.image;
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
    (w.staff ? [] : materials).forEach(m => { const b = element('button', 'wc-material', m); b.type = 'button'; b.style.setProperty('--option-color', materialColors[m]); b.onclick = e => { e.stopPropagation(); material = m; render(); if (mod(index) !== i)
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
function update() { const active = mod(index), w = weapons[active]; radius = Math.max(150, (ring.firstElementChild.offsetWidth + 30) / 2 / Math.tan(Math.PI / weapons.length) + 65); Array.from(ring.children).forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; c.classList.toggle('active', i === active); c.tabIndex = i === active ? 0 : -1; c.querySelectorAll('button').forEach(b => b.tabIndex = i === active ? 0 : -1); }); rotate(-index * step); Array.from(dots.children).forEach((d, i) => { d.classList.toggle('active', i === active); d.setAttribute('aria-pressed', String(i === active)); }); document.querySelector('#weapon-count').textContent = `${active + 1} / ${weapons.length}`; }
function move(d) { index += d; update(); }
document.querySelector('#weapon-prev').onclick = () => move(-1);
document.querySelector('#weapon-next').onclick = () => move(1);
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
const modal = document.querySelector('#weapon-dialog');
const opener = document.querySelector('#open-weapons');
opener.onclick = () => { modal.showModal(); document.body.classList.add('weapon-modal-open'); update(); };
document.querySelector('#close-weapons').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        modal.close();
} });
modal.addEventListener('close', () => { document.body.classList.remove('weapon-modal-open'); start = null; dragged = false; ring.classList.remove('dragging'); opener.focus(); });
window.addEventListener('resize', () => { if (modal.open)
    update(); });
