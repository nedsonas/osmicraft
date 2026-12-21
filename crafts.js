// =====================================================
// EDIT RECIPES HERE — each row contains three ingredients.
// null = empty slot. PNGs go in images/crafts/.
// =====================================================
const craftRecipes = [
    {
        name: 'Fire Staff',
        category: 'Staffs',
        image: 'fire_staff.png',
        recipe: [
            null, 'magma_cream', 'magma_block',
            null, 'blaze rod', 'magma_cream',
            'blaze rod', null, null
        ]
    },
    {
        name: 'Scythe',
        category: 'Weapons',
        image: 'wooden_scythe.png',
        recipe: [
            'oak_planks', 'oak_planks', null,
            null, 'stick', 'oak_planks',
            'stick', null, null
        ],
        example: true,
        materials: {
            Wooden: { ingredient: 'oak_planks', image: 'wooden_scythe.png' },
            Stone: { ingredient: 'cobblestone', image: 'stone_scythe.png' },
            Copper: { ingredient: 'copper_ingot', image: 'copper_scythe.png' },
            Iron: { ingredient: 'iron_ingot', image: 'iron_scythe.png' },
            Golden: { ingredient: 'gold_ingot', image: 'golden_scythe.png' },
            Diamond: { ingredient: 'diamond', image: 'diamond_scythe.png' }
        },
        replaceIngredient: 'oak_planks'
    },
    {
        name: 'Katana',
        category: 'Weapons',
        image: 'wooden_katana.png',
        recipe: [
            null, null, 'oak_planks',
            null, 'oak_planks', null,
            'stick', null, null
        ],
        example: true,
        materials: {
            Wooden: { ingredient: 'oak_planks', image: 'wooden_katana.png' },
            Stone: { ingredient: 'cobblestone', image: 'stone_katana.png' },
            Copper: { ingredient: 'copper_ingot', image: 'copper_katana.png' },
            Iron: { ingredient: 'iron_ingot', image: 'iron_katana.png' },
            Golden: { ingredient: 'gold_ingot', image: 'golden_katana.png' },
            Diamond: { ingredient: 'diamond', image: 'diamond_katana.png' }
        },
        replaceIngredient: 'oak_planks'
    },
    {
        name: 'Greatsword',
        category: 'Weapons',
        image: 'wooden_greatsword.png',
        recipe: [
            null, 'oak_planks', null,
            'oak_planks', 'oak_planks', 'oak_planks',
            null, 'stick', null
        ],
        example: true,
        materials: {
            Wooden: { ingredient: 'oak_planks', image: 'wooden_greatsword.png' },
            Stone: { ingredient: 'cobblestone', image: 'stone_greatsword.png' },
            Copper: { ingredient: 'copper_ingot', image: 'copper_greatsword.png' },
            Iron: { ingredient: 'iron_ingot', image: 'iron_greatsword.png' },
            Golden: { ingredient: 'gold_ingot', image: 'golden_greatsword.png' },
            Diamond: { ingredient: 'diamond', image: 'diamond_greatsword.png' }
        },
        replaceIngredient: 'oak_planks'
    },
    {
        name: 'Frost Staff',
        category: 'Staffs',
        image: 'frost_staff.png',
        recipe: [
            null, 'blue_ice', 'packed_ice',
            null, 'breeze rod', 'blue_ice',
            'breeze rod', null, null
        ],
        example: true
    }
];

// =====================================================
// INTERFACE — no need to edit below this line.
// =====================================================
(() => {
    const dialog = document.querySelector('#craft-dialog');
    const opener = document.querySelector('#open-crafts');
    const category = document.querySelector('#craft-category');
    const list = document.querySelector('#craft-list');
    const detail = document.querySelector('#craft-detail');
    const recipeOrder = ['Scythe', 'Katana', 'Greatsword', 'Fire Staff', 'Frost Staff'];
    craftRecipes.sort((a, b) => (recipeOrder.indexOf(a.name) + 1 || 999) - (recipeOrder.indexOf(b.name) + 1 || 999));
    let selected = craftRecipes[0];
    let material = '';
    const make = (tag, cls, value) => {
        const node = document.createElement(tag);
        node.className = cls;
        if (value !== undefined) node.textContent = value;
        return node;
    };
    const pretty = id => id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    function picture(file, name) {
        const wrap = make('span', 'craft-picture');
        const img = make('img', '');
        img.alt = name;
        const fallback = make('span', 'craft-fallback', name);
        fallback.hidden = true;
        img.onerror = () => { img.hidden = true; fallback.hidden = false; };
        img.src = '/images/crafts/' + file;
        wrap.append(img, fallback);
        return wrap;
    }
    function renderDetail() {
        detail.replaceChildren();
        if (!selected) { detail.textContent = 'Šioje kategorijoje receptų nėra.'; return; }
        const variant = selected.materials?.[material];
        const name = variant ? material + ' ' + selected.name : selected.name;
        const image = variant?.image || selected.image;
        const cells = selected.recipe.map(id => variant && id === selected.replaceIngredient ? variant.ingredient : id);
        if (selected.materials) {
            const controls = make('div', 'craft-materials');
            for (const key of Object.keys(selected.materials)) {
                const button = make('button', '', key);
                button.type = 'button';
                button.setAttribute('aria-pressed', String(key === material));
                button.onclick = () => { material = key; renderDetail(); };
                controls.append(button);
            }
            detail.append(controls);
        }
        const board = make('div', 'craft-board');
        const grid = make('div', 'craft-grid');
        for (const id of cells) {
            const slot = make('div', 'craft-slot');
            if (id) {
                slot.title = pretty(id);
                slot.append(picture(id + '.png', pretty(id)));
            }
            grid.append(slot);
        }
        const result = make('div', 'craft-slot craft-result');
        result.title = name;
        result.append(picture(image, name));
        board.append(grid, make('span', 'craft-arrow', '→'), result);
        detail.append(board);
    }
    function choose(recipe) {
        selected = recipe;
        material = Object.keys(recipe?.materials || {})[0] || '';
        renderList(); renderDetail();
    }
    function renderList() {
        list.replaceChildren();
        for (const recipe of craftRecipes.filter(r => category.value === 'All' || r.category === category.value)) {
            const button = make('button', 'craft-recipe');
            button.type = 'button';
            button.setAttribute('aria-pressed', String(recipe === selected));
            button.append(make('span', '', recipe.name));
            button.onclick = () => choose(recipe);
            list.append(button);
        }
    }
    for (const name of ['All', ...new Set(craftRecipes.map(r => r.category))]) { const option=make('option','',({All:'Visi',Weapons:'Ginklai',Staffs:'Magiškos lazdos'})[name] || name); option.value=name; category.append(option); }
    category.onchange = () => choose(craftRecipes.find(r => category.value === 'All' || r.category === category.value));
    opener.onclick = () => { dialog.showModal(); document.body.classList.add('craft-modal-open'); };
    document.querySelector('#close-crafts').onclick = () => dialog.close();
    dialog.addEventListener('close', () => { document.body.classList.remove('craft-modal-open'); opener.focus(); });
    dialog.addEventListener('click', e => {
        const r = dialog.getBoundingClientRect();
        if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
    });
    choose(selected);
})();
