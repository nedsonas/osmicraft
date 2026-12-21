// EDIT: Each modifier has its own name, price and description.
const MODIFIER_CATALOGUE = [
  [
    "Swords",
    "\u2694\ufe0f",
    "diamond_sword.png",
    [
      {
        "name": "XPBoost III",
        "price": 5000,
        "description": "Extra xp iš monstrų."
      },
      {
        "name": "Hell Hunter II",
        "price": 5000,
        "description": "Daugiau damage nether monstrams."
      },
      {
        "name": "Frostbite I",
        "price": 5000,
        "description": "Sulėtina ant įtrenkimo."
      },
      {
        "name": "Executioner I",
        "price": 5000,
        "description": "10% daugiau damage, priešams kurie turi mažiau nei 30% hp."
      },
      {
        "name": "Spirit Link I",
        "price": 5000,
        "description": "Gauni absorption širdučių ant nužudymo."
      },
      {
        "name": "Teleport I",
        "price": 5000,
        "description": "Right Click - nusiteleportuoti 15 block'ų į žiūrimą pusę."
      },
      {
        "name": "Withering I",
        "price": 5000,
        "description": "Šansas įtrenktus duoti wither efektą."
      }
    ]
  ],
  [
    "Pickaxe",
    "\u26cf\ufe0f",
    "diamond_pickaxe.png",
    [
      {
        "name": "Autosmelt I",
        "price": 5000,
        "description": "Automatiškai iškepą išgriautus block'us."
      },
      {
        "name": "Excavator I",
        "price": 5000,
        "description": "3x3 griovimas."
      },
      {
        "name": "Janitor I",
        "price": 5000,
        "description": "Automatiškai duodą block'us į inventorių."
      },
      {
        "name": "Enlightened V",
        "price": 5000,
        "description": "Gauni daugiau xp iš ore griovimo."
      },
      {
        "name": "Mason I",
        "price": 5000,
        "description": "Kitoje rankoje padedant block'us, gauni Haste efektą."
      },
      {
        "name": "Shatter III",
        "price": 5000,
        "description": "30% šansas iškart išgriauti block'ą."
      },
      {
        "name": "Veinminer III",
        "price": 5000,
        "description": "Išgriauna visus prisijungusius ores."
      }
    ]
  ],
  [
    "Axe",
    "\ud83e\ude93",
    "diamond_axe.png",
    [
      {
        "name": "Janitor I",
        "price": 5000,
        "description": "Automatiškai duodą block'us į inventorių."
      },
      {
        "name": "Magnet III",
        "price": 5000,
        "description": "Pritraukią artimiausius item'us prie tavęs."
      },
      {
        "name": "Mason III",
        "price": 5000,
        "description": "Kitoje rankoje padedant block'us, gauni Haste efektą."
      },
      {
        "name": "Timber I",
        "price": 5000,
        "description": "Iškart išgriauna medžius."
      }
    ]
  ],
  [
    "Shovel",
    "\ud83d\udd27",
    "diamond_shovel.png",
    [
      {
        "name": "Janitor I",
        "price": 5000,
        "description": "Automatiškai duodą block'us į inventorių."
      },
      {
        "name": "Magnet III",
        "price": 5000,
        "description": "Pritraukią artimiausius item'us prie tavęs."
      },
      {
        "name": "Mason III",
        "price": 5000,
        "description": "Kitoje rankoje padedant block'us, gauni Haste efektą."
      }
    ]
  ],
  [
    "Hoe",
    "\ud83c\udf31",
    "diamond_hoe.png",
    [
      {
        "name": "Farmer",
        "price": 5000,
        "description": "Automatiškai padeda sėklas išgriaunant."
      },
      {
        "name": "Harvester II",
        "price": 5000,
        "description": "Šansas gauti daugiau derliaus."
      },
      {
        "name": "Tiller I",
        "price": 5000,
        "description": "Right Click - apdirba daugiau žemės."
      }
    ]
  ],
  [
    "Bow/Crossbow",
    "\ud83c\udff9",
    "bow.png",
    [
      {
        "name": "Archer I",
        "price": 5000,
        "description": "Strėlės daro daugiau damage."
      },
      {
        "name": "Arrowstorm III",
        "price": 5000,
        "description": "Pataikius užkrenta daugiau strėlių iš dangaus."
      },
      {
        "name": "Entangle II",
        "price": 5000,
        "description": "Sulėtina pataikius."
      },
      {
        "name": "Homing III",
        "price": 5000,
        "description": "Strėlės užsisuka arčiausio priešo."
      },
      {
        "name": "Missile I",
        "price": 5000,
        "description": "Strėlės pavirsta fireballs."
      },
      {
        "name": "Detonate II",
        "price": 5000,
        "description": "Strėlės sprogsta nusileidus ar pataikius."
      }
    ]
  ],
  [
    "Fishing Rod",
    "🎣",
    "fishing_rod.png",
    [
      {
        "name": "Auto Reel I",
        "price": 5000,
        "description": "Automatiškai ištraukia laimikį, kai žuvis užkimba. Atrakinama 10 meškerės lygyje. Galimas tik vienas modifikatorius."
      },
      {
        "name": "Bait II",
        "price": 5000,
        "description": "Šansas gauti daugiau laimikių. Atrakinama 10 meškerės lygyje. Galimas tik vienas modifikatorius."
      }
    ]
  ],
  [
    "Helmet",
    "\u26d1\ufe0f",
    "diamond_helmet.png",
    [
      {
        "name": "Spotlight I",
        "price": 5000,
        "description": "Matymas tamsoje."
      },
      {
        "name": "Lifeline I",
        "price": 5000,
        "description": "Išgyveni mirtina įtrenkimą ant pusę širdutes."
      },
      {
        "name": "Nourished II",
        "price": 5000,
        "description": "Valgant prasideda regeneration."
      }
    ]
  ],
  [
    "Chestplate",
    "\ud83d\udee1\ufe0f",
    "diamond_chestplate.png",
    [
      {
        "name": "Dodge I",
        "price": 5000,
        "description": "Šansas negauti damage."
      },
      {
        "name": "Stealth",
        "price": 5000,
        "description": "Monstrai ignoruoja jei atsitūpęs."
      },
      {
        "name": "Last Stand I",
        "price": 5000,
        "description": "Jei įtrenkimas padaro tave mažiau 30% gyvybių, gauni absorption širdučių ir resistance efektą."
      }
    ]
  ],
  [
    "Leggings",
    "\ud83d\udc56",
    "diamond_leggings.png",
    [
      {
        "name": "Bounding I",
        "price": 5000,
        "description": "Gauni jump boost bėgant."
      },
      {
        "name": "Coward I",
        "price": 5000,
        "description": "Šansas gauti greičio, kai į tave itrenkia."
      },
      {
        "name": "Vanish I",
        "price": 5000,
        "description": "Šansas tapti nematomu, kai į tave itrenkia."
      }
    ]
  ],
  [
    "Boots",
    "\ud83e\udd7e",
    "diamond_boots.png",
    [
      {
        "name": "Greenstride",
        "price": 5000,
        "description": "Nebegali sumindyti jokių dalykų. (Fermų, kiaušinių)."
      },
      {
        "name": "Flippers I",
        "price": 5000,
        "description": "Plauki greičiau vandenį."
      },
      {
        "name": "Leap I",
        "price": 5000,
        "description": "Padidina tavo šuolį."
      }
    ]
  ]
];

function renderModifiers(content) {
    const make = (tag, txt) => { const el = document.createElement(tag); el.textContent = txt; return el; };
    const section = document.createElement("section");
    section.append(make("h3", "Item types"));
    const grid = document.createElement("div"); grid.className = "level-grid";
    const heading = make("h3", "");
    const list = document.createElement("div"); list.className = "modifier-grid";
    const show = index => {
        const [name, , , modifiers] = MODIFIER_CATALOGUE[index];
        heading.textContent = name + " modifiers";
        grid.querySelectorAll("button").forEach((b,i) => b.setAttribute("aria-pressed", String(i === index)));
        list.replaceChildren();
        for (const {name: label, price, description} of modifiers) {
            const tile = document.createElement("div"); tile.className = "modifier-tile";
            const name = make("strong", label); name.className = "modifier-name";
            const cost = make("span", price.toLocaleString("en-US") + " $"); cost.className = "modifier-price";
            const top = document.createElement("div"); top.className = "modifier-card-top"; top.append(name, cost);
            tile.append(top, make("p", description === "Add description here." ? "" : description));
            list.append(tile);
        }
    };
    MODIFIER_CATALOGUE.forEach(([name, emoji, image], index) => {
        const button = make("button", ""); button.type = "button"; button.className = "level-tile";
        const icon = make("span", emoji); icon.className = "level-icon"; icon.setAttribute("aria-hidden", "true");
        const img = document.createElement("img"); img.alt = ""; img.onload = () => icon.replaceChildren(img); img.src = "/images/webimg/" + image;
        button.append(icon, make("span", name)); button.addEventListener("click", () => show(index)); grid.append(button);
    });
    section.append(grid, heading, list); content.append(section); show(0);
}
