/* VOLTA — Dish Data, Bold Saturated Palettes, Ingredients & Editorial Copy */
window.VOLTA_DATA = {
  brand: {
    name: "VOLTA",
    address: "14 Via del Forno, Brera · 20121 Milano",
    phone: "+39 02 8942 1984",
    email: "tavola@voltapasta.it",
    hours: [
      { days: "Tue – Fri", time: "18:30 – 23:30" },
      { days: "Sat – Sun", time: "12:30 – 15:30 · 18:30 – 00:00" },
      { days: "Monday", time: "Closed for rolling" }
    ]
  },

  stats: [
    { value: 7, suffix: "am", label: "The First Sheet Is Rolled", detail: "Forty-yolk dough kneaded before dawn." },
    { value: 42, suffix: "kg", label: "Of Pasta Made By Hand Each Day", detail: "Bronze-die extruded & cut to order." },
    { value: 6, suffix: "", label: "Worlds On One Turning Board", detail: "Never a seventh. Every plate perfected." },
    { value: 0, suffix: "", label: "Jars, Tins Or Shortcuts", detail: "Only whole tomatoes, stone-milled flour, cold oil." }
  ],

  diningQuote:
    "Forty seats, one long oak table, warm olive oil hitting stoneware, and six plates leaving the pass — one unhurried turn at a time.",

  dishes: [
    {
      id: "pomodoro",
      index: "01",
      word: "POMODORO",
      eyebrow: "01 — IL MONDO · CAMPANIA",
      headline: "Sunday sauce, every day.",
      name: "Spaghetti al Pomodoro San Marzano",
      region: "Campania · Vesuvian Slopes",
      price: "€16",
      tags: "BRONZE-CUT · 6-HOUR SAUCE · VEGETARIAN",
      pastaShape: "Bronze-Die Spaghetti No. 5",
      pairing: "Etna Rosso DOC, 2022",
      shortNote: "Volcanic San Marzano tomatoes, torn Genovese basil, cold-pressed Nocellara oil, 24-month Parmigiano.",
      story:
        "Simmered slow so the volcanic sweetness of whole DOP San Marzano tomatoes stays bright and sunlit. Finished off the flame with raw green olive oil and hand-torn Genovese basil.",
      plate: "assets/img/plate-pomodoro.webp",
      ticket: "TABLE 04 · 20:12",
      ingredientList: ["San Marzano tomato", "Genovese basil", "Parmigiano 24 mesi", "Sweet garlic"],
      theme: {
        bg: "#C83E1B",
        bgDeep: "#A62E11",
        ink: "#FFF9F2",
        inkMuted: "rgba(255, 249, 242, 0.78)",
        accent: "#FFF9F2",
        accentContrast: "#C83E1B",
        wordColor: "#FFFFFF",
        majolica: "#1038A8",
        oil: ["#F2B830", "#E86825", "#9B1D0A"],
        panelBg: "#C83E1B",
        panelInk: "#FFF9F2",
        panelAccent: "#FFFFFF"
      },
      ingredients: ["tomato", "basil", "garlic", "chili", "parmigiano", "cherry-tomato", "salt"]
    },
    {
      id: "basilico",
      index: "02",
      word: "BASILICO",
      eyebrow: "02 — IL MONDO · PRA' DI GENOVA",
      headline: "Marble mortar, green gold.",
      name: "Trofie al Pesto Genovese",
      region: "Liguria · Pra' Terraces",
      price: "€17",
      tags: "HAND-TWISTED · COLD MORTAR · VEGETARIAN",
      pastaShape: "Hand-Twisted Ligurian Trofie",
      pairing: "Vermentino Colli di Luni, 2023",
      shortNote: "Young Pra' basil crushed cold in marble, toasted pine nuts, Pecorino Fiore Sardo & Parmigiano.",
      story:
        "Crushed cold in Carrara marble with a beechwood pestle so the young basil leaves never bruise or blacken. Every spiral of hand-twisted trofie traps ribbons of emerald pesto and pine-nut crunch.",
      plate: "assets/img/plate-basilico.webp",
      ticket: "COUNTER 02 · 20:19",
      ingredientList: ["Young Pra' basil", "Toasted pine nuts", "Pecorino & Parmigiano", "Sweet garlic"],
      theme: {
        bg: "#354C16",
        bgDeep: "#26380E",
        ink: "#FBF7EA",
        inkMuted: "rgba(251, 247, 234, 0.78)",
        accent: "#FBF7EA",
        accentContrast: "#354C16",
        wordColor: "#FBF7EA",
        majolica: "#1038A8",
        oil: ["#B8D954", "#659B2C", "#2A4A10"],
        panelBg: "#354C16",
        panelInk: "#FBF7EA",
        panelAccent: "#FBF7EA"
      },
      ingredients: ["basil", "pine-nut", "parmigiano", "garlic", "olive", "zest", "salt"]
    },
    {
      id: "limone",
      index: "03",
      word: "LIMONE",
      eyebrow: "03 — IL MONDO · COSTIERA AMALFITANA",
      headline: "Bottled Amalfi sunlight.",
      name: "Tagliolini al Limone di Amalfi",
      region: "Costiera Amalfitana · Sfusato",
      price: "€18",
      tags: "40-YOLK RIBBONS · MOUNTAIN BUTTER · VEGETARIAN",
      pastaShape: "40-Yolk Hand-Cut Tagliolini",
      pairing: "Greco di Tufo Riserva, 2022",
      shortNote: "Sfusato Amalfitano lemon & candied zest, cultured Alpine butter, Tellicherry pepper, fresh mint.",
      story:
        "Forty pasture-raised egg yolks per kilo of flour cut into silk ribbons, mantecato over low heat with mountain butter and the perfumed essential oils of thick-skinned Amalfi lemons.",
      plate: "assets/img/plate-limone.webp",
      ticket: "TABLE 09 · 20:24",
      ingredientList: ["Amalfi lemon", "Candied zest", "Tellicherry pepper", "Parmigiano"],
      theme: {
        bg: "#FAD338",
        bgDeep: "#E6BC1B",
        ink: "#1E1B16",
        inkMuted: "rgba(30, 27, 22, 0.76)",
        accent: "#1137A5",
        accentContrast: "#FFFDF4",
        wordColor: "#1137A5",
        majolica: "#1137A5",
        oil: ["#FFF199", "#F5C419", "#C98D00"],
        panelBg: "#FAD338",
        panelInk: "#1E1B16",
        panelAccent: "#1137A5"
      },
      ingredients: ["lemon", "zest", "mint", "pepper", "parmigiano", "salt", "olive"]
    },
    {
      id: "tartufo",
      index: "04",
      word: "TARTUFO",
      eyebrow: "04 — IL MONDO · NORCIA & LANGHE",
      headline: "Forest floor, shaved tableside.",
      name: "Tajarin al Tartufo Nero",
      region: "Piemonte · Langhe Hills",
      price: "€29",
      tags: "KNIFE-CUT TAJARIN · BLACK NORCIA TRUFFLE",
      pastaShape: "Knife-Cut Piedmontese Tajarin",
      pairing: "Barbaresco DOCG, 2020",
      shortNote: "Shaved black Norcia truffle, noisette mountain butter, crispy sage leaf, free-range egg yolk.",
      story:
        "Paper-thin golden tajarin folded through browned butter until glossy, then buried tableside beneath fragrant marbled ribbons of fresh black Norcia truffle and a blistered sage leaf.",
      plate: "assets/img/plate-tartufo.webp",
      ticket: "TABLE 11 · 20:31",
      ingredientList: ["Black Norcia truffle", "Noisette butter", "Free-range yolk", "Parmigiano"],
      theme: {
        bg: "#3E2412",
        bgDeep: "#2A170A",
        ink: "#FAF5E8",
        inkMuted: "rgba(250, 245, 232, 0.76)",
        accent: "#FAF5E8",
        accentContrast: "#3E2412",
        wordColor: "#FAF5E8",
        majolica: "#1038A8",
        oil: ["#DFAD5A", "#9B6532", "#472812"],
        panelBg: "#3E2412",
        panelInk: "#FAF5E8",
        panelAccent: "#FAF5E8"
      },
      ingredients: ["truffle", "sage", "parmigiano", "pepper", "garlic", "salt", "yolk"]
    },
    {
      id: "nero",
      index: "05",
      word: "NERO",
      eyebrow: "05 — IL MONDO · ORTIGIA COAST",
      headline: "Midnight sea, Calabrian spark.",
      name: "Spaghetti al Nero di Seppia",
      region: "Sicilia · Ortigia Coast",
      price: "€26",
      tags: "CUTTLEFISH INK · SEARED CALAMARI · SPICY",
      pastaShape: "Cuttlefish-Ink Spaghetti",
      pairing: "Carricante Etna Bianco, 2023",
      shortNote: "Jet-black cuttlefish ink, blistered Datterini tomatoes, flash-seared calamari, Calabrian chilli.",
      story:
        "Briny, dramatic, and lit with coastal heat. Dough kneaded with fresh cuttlefish ink, tossed with sweet blistered cherry tomatoes, tender seared calamari rings, and bright flat-leaf parsley.",
      plate: "assets/img/plate-nero.webp",
      ticket: "COURTYARD 03 · 20:39",
      ingredientList: ["Seared calamari", "Calabrian chilli", "Datterini tomato", "Flat-leaf parsley"],
      theme: {
        bg: "#07142B",
        bgDeep: "#040B18",
        ink: "#FFFFFF",
        inkMuted: "rgba(255, 255, 255, 0.74)",
        accent: "#FFFFFF",
        accentContrast: "#07142B",
        wordColor: "#FFFFFF",
        majolica: "#C83E1B", /* Signature terracotta-red medallion shift on Nero */
        oil: ["#D4A94E", "#234982", "#091A36"],
        panelBg: "#07142B",
        panelInk: "#FFFFFF",
        panelAccent: "#FFFFFF"
      },
      ingredients: ["calamari", "chili", "cherry-tomato", "parsley", "lemon", "garlic", "salt"]
    },
    {
      id: "carbonara",
      index: "06",
      word: "CARBONARA",
      eyebrow: "06 — IL MONDO · TESTACCIO, ROMA",
      headline: "No cream. Only Roman gold.",
      name: "Rigatoni alla Carbonara Romana",
      region: "Lazio · Testaccio, Roma",
      price: "€19",
      tags: "90-DAY GUANCIALE · PECORINO ROMANO DOP",
      pastaShape: "Ridged Rigatoni di Gragnano",
      pairing: "Frascati Superiore DOCG, 2023",
      shortNote: "Golden pasture yolks, crisp 90-day guanciale, aged Pecorino Romano, toasted Sarawak black pepper.",
      story:
        "No cream, no shortcuts. Rendered guanciale fat emulsified slowly with pasture egg yolks and sharp Pecorino Romano DOP into a velvet glaze that clings to every ridge of Gragnano rigatoni.",
      plate: "assets/img/plate-carbonara.webp",
      ticket: "TABLE 01 · 20:46",
      ingredientList: ["Golden yolks", "Crisp guanciale", "Pecorino Romano", "Black pepper"],
      theme: {
        bg: "#D47808",
        bgDeep: "#B06004",
        ink: "#FFFDF5",
        inkMuted: "rgba(255, 253, 245, 0.80)",
        accent: "#FFFDF5",
        accentContrast: "#B06004",
        wordColor: "#FFFDF5",
        majolica: "#1038A8",
        oil: ["#FFE17D", "#EE9B1C", "#A85602"],
        panelBg: "#D47808",
        panelInk: "#FFFDF5",
        panelAccent: "#FFFDF5"
      },
      ingredients: ["guanciale", "yolk", "parmigiano", "pepper", "sage", "chili", "salt"]
    }
  ],

  /* Bespoke painterly botanical & culinary SVG cut-outs */
  ingredients: {
    tomato: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="tomR" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#FF6B4A"/><stop offset="55%" stop-color="#D92E1C"/><stop offset="100%" stop-color="#8C140A"/></radialGradient></defs>
      <ellipse cx="48" cy="52" rx="34" ry="38" fill="url(#tomR)"/>
      <ellipse cx="48" cy="53" rx="26" ry="30" fill="#B52214" opacity="0.45"/>
      <ellipse cx="39" cy="48" rx="6" ry="11" transform="rotate(-14 39 48)" fill="#9E1A0E"/>
      <ellipse cx="57" cy="48" rx="6" ry="11" transform="rotate(14 57 48)" fill="#9E1A0E"/>
      <circle cx="38" cy="44" r="2.2" fill="#F8D98E"/><circle cx="40" cy="52" r="2.2" fill="#F8D98E"/>
      <circle cx="58" cy="45" r="2.2" fill="#F8D98E"/><circle cx="56" cy="53" r="2.2" fill="#F8D98E"/>
      <path d="M48 16C44 10 38 11 36 16C41 16 44 18 46 21C49 18 54 16 60 17C57 12 52 11 48 16Z" fill="#2E7A38"/>
      <ellipse cx="35" cy="34" rx="7" ry="4" transform="rotate(-28 35 34)" fill="#FFFFFF" opacity="0.32"/>
    </svg>`,
    "cherry-tomato": `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="ctG" cx="35%" cy="30%" r="68%"><stop offset="0%" stop-color="#FF7857"/><stop offset="55%" stop-color="#D92916"/><stop offset="100%" stop-color="#801108"/></radialGradient></defs>
      <circle cx="44" cy="48" r="29" fill="url(#ctG)"/>
      <path d="M44 18L40 9M44 19C39 16 32 18 30 22C36 22 41 21 44 24C47 21 53 21 58 23C55 18 49 16 44 19Z" stroke="#2D6F34" stroke-width="2.6" stroke-linecap="round" fill="#3B8C43"/>
      <ellipse cx="33" cy="36" rx="7" ry="4.5" transform="rotate(-32 33 36)" fill="#FFFFFF" opacity="0.45"/>
    </svg>`,
    basil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="basG" x1="15%" y1="10%" x2="85%" y2="90%"><stop offset="0%" stop-color="#60B84B"/><stop offset="50%" stop-color="#2D8539"/><stop offset="100%" stop-color="#174D23"/></linearGradient></defs>
      <path d="M22 80C18 48 34 20 76 14C82 54 62 78 28 80C26 80 24 80 22 80Z" fill="url(#basG)"/>
      <path d="M16 86C28 74 48 52 72 19" stroke="#8EE06F" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
      <path d="M36 66C34 54 38 45 45 40M48 53C56 54 64 50 69 42M54 44C49 36 52 28 59 23" stroke="#8EE06F" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
      <ellipse cx="45" cy="36" rx="10" ry="4" transform="rotate(-35 45 36)" fill="#FFFFFF" opacity="0.18"/>
    </svg>`,
    garlic: `<svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="garG" cx="35%" cy="35%" r="70%"><stop offset="0%" stop-color="#FFFDF7"/><stop offset="65%" stop-color="#EFE4CE"/><stop offset="100%" stop-color="#C8B18E"/></radialGradient></defs>
      <path d="M56 14C44 26 24 38 22 57C21 71 33 79 47 77C64 75 72 60 68 42C66 30 62 21 56 14Z" fill="url(#garG)"/>
      <path d="M55 18C50 34 45 55 46 75" stroke="#D5C2A3" stroke-width="1.6" opacity="0.7"/>
      <ellipse cx="38" cy="50" rx="7" ry="13" transform="rotate(18 38 50)" fill="#FFFFFF" opacity="0.45"/>
    </svg>`,
    chili: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="chiG" x1="20%" y1="15%" x2="80%" y2="85%"><stop offset="0%" stop-color="#FF4C2E"/><stop offset="55%" stop-color="#C9190E"/><stop offset="100%" stop-color="#780A04"/></linearGradient></defs>
      <path d="M72 20C64 26 62 38 52 50C40 64 24 68 16 74C28 79 49 75 64 59C76 46 79 31 76 22L72 20Z" fill="url(#chiG)"/>
      <path d="M74 21C76 15 80 12 85 11" stroke="#367A39" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M68 20C72 19 76 20 78 24C74 25 71 24 68 20Z" fill="#2E6B31"/>
      <path d="M63 34C56 46 46 57 32 64" stroke="#FF9B85" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>
    </svg>`,
    parmigiano: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="parG" x1="10%" y1="10%" x2="90%" y2="90%"><stop offset="0%" stop-color="#FFF5D6"/><stop offset="55%" stop-color="#F2D794"/><stop offset="100%" stop-color="#C9A252"/></linearGradient></defs>
      <path d="M18 58L32 24L78 34L69 68L42 76L18 58Z" fill="url(#parG)"/>
      <path d="M78 34L82 46L70 74L42 76L69 68L78 34Z" fill="#B68937"/>
      <circle cx="38" cy="45" r="2.2" fill="#FFFDF4" opacity="0.7"/><circle cx="54" cy="52" r="1.8" fill="#FFFDF4" opacity="0.7"/>
    </svg>`,
    salt: `<svg viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="34,18 48,26 42,40 26,34" fill="#FFFFFF" stroke="#DCE2E8" stroke-width="1.2"/>
      <polygon points="56,36 70,44 62,56 49,50" fill="#F6F8FA" stroke="#D5DCE4" stroke-width="1.2"/>
      <polygon points="24,48 39,53 33,68 18,62" fill="#FFFFFF" stroke="#DCE2E8" stroke-width="1.2"/>
      <polygon points="44,56 54,60 50,70 40,66" fill="#F1F5F9" stroke="#CFD8E2" stroke-width="1"/>
    </svg>`,
    "pine-nut": `<svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="pnG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FBF0CE"/><stop offset="60%" stop-color="#DFB975"/><stop offset="100%" stop-color="#A67838"/></linearGradient></defs>
      <path d="M24 38C28 24 44 20 50 28C55 35 45 48 32 48C25 48 22 44 24 38Z" fill="url(#pnG)"/>
      <path d="M44 52C52 40 68 42 70 52C72 60 58 68 47 64C42 62 41 56 44 52Z" fill="url(#pnG)"/>
      <path d="M20 62C26 54 38 56 39 64C40 71 29 76 22 72C18 70 17 66 20 62Z" fill="url(#pnG)"/>
    </svg>`,
    olive: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="olvG" cx="35%" cy="32%" r="68%"><stop offset="0%" stop-color="#96A844"/><stop offset="60%" stop-color="#5B6B22"/><stop offset="100%" stop-color="#2D3610"/></radialGradient></defs>
      <ellipse cx="44" cy="44" rx="22" ry="30" transform="rotate(24 44 44)" fill="url(#olvG)"/>
      <ellipse cx="39" cy="33" rx="6" ry="11" transform="rotate(24 39 33)" fill="#FFFFFF" opacity="0.28"/>
    </svg>`,
    lemon: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="40" fill="#F2C824"/><circle cx="50" cy="50" r="35" fill="#FFF8DC"/><circle cx="50" cy="50" r="31" fill="#FCE055"/>
      <g stroke="#FFF8DC" stroke-width="2.6"><line x1="50" y1="19" x2="50" y2="81"/><line x1="19" y1="50" x2="81" y2="50"/><line x1="28" y1="28" x2="72" y2="72"/><line x1="72" y1="28" x2="28" y2="72"/></g>
      <circle cx="50" cy="50" r="5" fill="#FFF8DC"/>
    </svg>`,
    zest: `<svg viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 64C26 42 42 54 50 34C56 18 72 22 76 34" stroke="#F4C71A" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M18 64C26 42 42 54 50 34C56 18 72 22 76 34" stroke="#FFF199" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <path d="M30 76C38 66 56 72 68 58" stroke="#EAB80E" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    pepper: `<svg viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="34" r="10" fill="#2A221D"/><circle cx="29" cy="30" r="3" fill="#63534A" opacity="0.7"/>
      <circle cx="55" cy="48" r="11" fill="#231C18"/><circle cx="51" cy="44" r="3.2" fill="#5A4B42" opacity="0.7"/>
      <circle cx="34" cy="60" r="7.5" fill="#322823"/><polygon points="52,24 61,27 57,34 49,30" fill="#3B302A"/>
    </svg>`,
    truffle: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="trfG" cx="45%" cy="45%" r="55%"><stop offset="0%" stop-color="#6B5546"/><stop offset="70%" stop-color="#3E2E24"/><stop offset="100%" stop-color="#221813"/></radialGradient></defs>
      <path d="M22 44C18 28 36 16 56 18C74 20 84 36 80 56C76 74 58 84 38 78C24 74 26 58 22 44Z" fill="url(#trfG)" stroke="#1B130E" stroke-width="2"/>
      <path d="M32 34C44 42 54 34 66 44M28 54C42 48 56 62 72 54M40 26C44 44 38 60 50 72M58 24C54 40 66 56 60 72" stroke="#C5B09B" stroke-width="1.7" stroke-linecap="round" opacity="0.55"/>
    </svg>`,
    sage: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="sagG" x1="15%" y1="15%" x2="85%" y2="85%"><stop offset="0%" stop-color="#9EB58E"/><stop offset="55%" stop-color="#68805B"/><stop offset="100%" stop-color="#3E5136"/></linearGradient></defs>
      <path d="M20 78C18 54 36 22 80 18C78 58 52 78 20 78Z" fill="url(#sagG)"/>
      <path d="M16 82C34 66 56 44 76 22" stroke="#CFDDC5" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    </svg>`,
    calamari: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="calG" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="#FFF9EE"/><stop offset="65%" stop-color="#ECDAC1"/><stop offset="100%" stop-color="#BA8C5A"/></radialGradient></defs>
      <path fill-rule="evenodd" clip-rule="evenodd" d="M48 16C65.7 16 80 30.3 80 48C80 65.7 65.7 80 48 80C30.3 80 16 65.7 16 48C16 30.3 30.3 16 48 16ZM48 31C38.6 31 31 38.6 31 48C31 57.4 38.6 65 48 65C57.4 65 65 57.4 65 48C65 38.6 57.4 31 48 31Z" fill="url(#calG)"/>
      <path d="M28 28C34 22 44 20 52 21" stroke="#A66530" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
    </svg>`,
    parsley: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M48 82L48 48M48 56L30 44M48 52L66 42" stroke="#2C7B37" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M48 16C40 24 38 36 48 48C58 36 56 24 48 16Z" fill="#3B9B46"/>
      <path d="M20 34C22 46 30 52 40 48C38 38 30 32 20 34Z" fill="#2E863A"/>
      <path d="M76 32C66 32 58 38 56 48C66 52 74 44 76 32Z" fill="#46AD51"/>
    </svg>`,
    guanciale: `<svg viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="24" width="34" height="24" rx="5" transform="rotate(-12 20 24)" fill="#A83A1E"/>
      <rect x="23" y="34" width="31" height="9" rx="2" transform="rotate(-12 23 34)" fill="#F3D6B3" opacity="0.85"/>
      <rect x="40" y="48" width="32" height="22" rx="5" transform="rotate(14 40 48)" fill="#8F2D15"/>
      <rect x="42" y="56" width="28" height="8" rx="2" transform="rotate(14 42 56)" fill="#F7E1C4" opacity="0.82"/>
    </svg>`,
    yolk: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="ylkG" cx="36%" cy="32%" r="65%"><stop offset="0%" stop-color="#FFE066"/><stop offset="55%" stop-color="#F29E13"/><stop offset="100%" stop-color="#C66B04"/></radialGradient></defs>
      <circle cx="44" cy="44" r="28" fill="url(#ylkG)"/>
      <ellipse cx="35" cy="34" rx="8" ry="4.5" transform="rotate(-30 35 34)" fill="#FFFFFF" opacity="0.5"/>
    </svg>`,
    mint: `<svg viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 72C24 44 42 22 74 20C72 52 52 70 22 72Z" fill="#3B9E5C"/>
      <path d="M22 72C38 56 54 40 70 24" stroke="#9DF0B5" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    </svg>`
  }
};
