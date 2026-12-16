// Edit the server rules here.
const SERVER_RULES = [
  {
    title: "PAGARBA",
    description: "Privalote gerbti vieni kitų nuosavybes.",
    rules: [
      "Lįsti į kitų chest'us ir imti daiktus be leidimo yra draudžiama.",
      "Griauti kitų pastatus ar aplinką šalia be leidimo yra draudžiama.",
      "Statyti namus, struktūras kitų teritorijoje be leidimo yra draudžiama.",
      "Bereikalingas PvP netoleruojamas, jei norite kovoti, susitarkite."
    ]
  },
  {
    title: "BENDRAVIMAS",
    description: "Pagarba privaloma ir bendravime.",
    rules: [
      "Patyčios yra draudžiamos - piktybiškas prasivardžiavimas, daužymasis, iškeikimai ir t.t.",
      "Rasizmas, homofobija, transfobija, seksizmas yra draudžiami ir už toki bendravima gresią BAN.",
      "Politiniai pokalbiai yra draudžiami dėl temos jautrios natūros.",
      "Visi atėjome smagiai pažaisti, todėl stengiamės palaikyti draugišką atmosferą."
    ]
  },
  {
    title: "SUKČIAVIMAS",
    description: "Draudžiama naudoti bet kokias programas, žaidimo glitch'us ar failus kurie suteiktų nesąžiningą pranašumą žaidime.",
    listTitle: "Pavyzdžiai:",
    rules: [
      "Bet kokie X-RAY resource-pack'ai, suteikiantys galimybę lengvai rasti vertingus blokus.",
      "Bet kokie 3rd Party Application, kurie suteikia galimybę skraidyti, keisti gamemodą, tapti nenugalimu.",
      "Seedcrackinimas - priverstinai išgauti Minecraft pasaulio seed'ą, siekiant rasti loot, struktūras ir panašiai.",
      "Dupinimas - daiktų duplikavimas, naudojant žaidimo glitch'us."
    ]
  }
];
const RULES_NOTICE = "Taisyklių nežinojimas neatleidžia nuo atsakomybės.";
(() => {
  const dialog = document.getElementById('rules-dialog');
  const trigger = document.getElementById('rules-open');
  const content = document.getElementById('rules-content');
  const close = document.getElementById('rules-close');
  if (!dialog || !trigger || !content || !close) return;
  const element = (tag, text) => { const node = document.createElement(tag); node.textContent = text; return node; };
  SERVER_RULES.forEach(group => {
    const section = document.createElement('section');
    section.className = 'rules-section';
    section.append(element('h3', group.title), element('p', group.description));
    if (group.listTitle) section.append(element('strong', group.listTitle));
    const list = document.createElement('ul');
    group.rules.forEach(rule => list.append(element('li', rule)));
    section.append(list); content.append(section);
  });
  const notice = element('p', RULES_NOTICE); notice.className = 'rules-notice'; content.append(notice);
  trigger.addEventListener('click', () => { dialog.showModal(); content.scrollTop = 0; });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
})();
