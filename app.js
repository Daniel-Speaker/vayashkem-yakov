{
  const $ = (id) => document.getElementById(id);
  const LN = {
    he: "עברית",
    en: "English",
    fr: "Français",
    pt: "Português",
    it: "Italiano",
    es: "Español",
  };
  const CODE = {
      he: "HE",
      en: "EN",
      fr: "FR",
      pt: "POR",
      it: "ITA",
      es: "ESP",
    },
    SHORT = { he: "עב", en: "EN", fr: "FR", pt: "PT", it: "IT", es: "ES" };
  const MAIL = "vayashkemyakov@gmail.com",
    SITE = /claude/.test(location.hostname)
      ? "https://vayashkem.com/"
      : location.origin + location.pathname;
  const T = {
    en: {
      nav1: "All issues",
      nav2: "Get it weekly",
      desc: "A weekly Torah digest: divrei Torah on the parsha, stories of tzaddikim, mussar, halachah, riddles and Daf Yomi.",
      now: "This Shabbos",
      last: "Latest issue",
      read: "Read the issue",
      inside: "Inside this issue",
      avail: "Available in",
      past: "Find an issue",
      mt: "Large text",
      mp: "Printed pages",
      toc: "In this issue",
      chazak: "Shabbos Chazak",
      sub1: "Get it every week",
      sub2: "Free by email, in the language you choose.",
      sub3: "Ask to receive it",
      ded1: "Dedicate an issue",
      ded2: "For a yahrzeit, a bris, a refuah sheleimah or any simchah. Free of charge, ready to print and hand out.",
      ded3: "Dedicate an issue",
      topics: [
        ["Prayer"],
        ["Teshuvah"],
        ["Yosef"],
        ["Chanukah"],
        ["Lashon hara"],
        ["Riddles", "riddle"],
      ],
      lang: "Language",
      title: "Vayashkem Yaakov",
      verse: "“And Yaakov arose early in the morning” (Bereishis 28:18)",
      p1: "The Chafetz Chaim zt”l",
      p2: "The Chazon Ish zt”l",
      p3: "The Brisker Rav zt”l",
      p4: "Rav Moshe Feinstein zt”l",
      week: "Parsha",
      search: "Search the issues",
      ph: "Parsha, topic or any word",
      allw: "All weeks",
      par: "Parshas",
      no: "No.",
      n1: "1 week",
      nn: "{n} weeks",
      found: "Found on page",
      none: "No issue matches. Try another word, or choose All weeks.",
      write: "Comments, answers and chiddushim:",
      respect: "Contains divrei Torah: please treat with respect.",
      back: "All issues",
      pdf: "PDF",
      older: "Previous week",
      newer: "Next week",
      page: "Page",
      zin: "Zoom in",
      zout: "Zoom out",
      chanukah: "Shabbos Chanukah",
      zos: "Shabbos Chanukah · Zos Chanukah",
      kislev: "Kislev",
      teves: "Teves",
      bereishis: "Sefer Bereishis",
      err: "The archive could not load. Please refresh the page.",
    },
    he: {
      nav1: "כל החוברות",
      nav2: "קבלה מדי שבוע",
      desc: "חוברת תורנית שבועית: דברי תורה על הפרשה, סיפורי צדיקים, מוסר, הלכה, חידות והדף היומי.",
      now: "השבת הזאת",
      last: "החוברת האחרונה",
      read: "לקריאת החוברת",
      inside: "בחוברת הזאת",
      avail: "זמין בשפות",
      past: "חיפוש חוברת",
      mt: "טקסט גדול",
      mp: "דפי החוברת",
      toc: "בחוברת הזאת",
      chazak: "שבת חזק",
      sub1: "קבלו את החוברת מדי שבוע",
      sub2: "ללא עלות, במייל, בשפה שתבחרו.",
      sub3: "בקשה לקבלת החוברת",
      ded1: "הקדשת חוברת",
      ded2: "ליארצייט, לברית, לרפואה שלמה או לכל שמחה. ללא עלות, מוכנה להדפסה ולחלוקה.",
      ded3: "להקדשת חוברת",
      topics: [
        ["תפילה"],
        ["תשובה"],
        ["יוסף"],
        ["חנוכה"],
        ["לשון הרע"],
        ["חידות", "חיד"],
      ],
      lang: "שפה",
      title: "",
      verse: "״וַיַּשְׁכֵּם יַעֲקֹב בַּבֹּקֶר״ (בראשית כח, יח)",
      p1: "מרן החפץ חיים זצ״ל",
      p2: "מרן החזון איש זצ״ל",
      p3: "מרן הגרי״ז מבריסק זצ״ל",
      p4: "מרן רבי משה פיינשטיין זצ״ל",
      week: "פרשה",
      search: "חיפוש בחוברות",
      ph: "פרשה, נושא או כל מילה",
      allw: "כל השבועות",
      par: "פרשת",
      no: "מס׳",
      n1: "שבוע אחד",
      nn: "{n} שבועות",
      found: "נמצא בעמוד",
      none: "לא נמצאה חוברת מתאימה. נסו מילה אחרת, או בחרו את כל השבועות.",
      write: "הערות, תשובות וחידושים:",
      respect: "החוברת מכילה דברי תורה, נא לשמור על קדושתה.",
      back: "כל החוברות",
      pdf: "PDF",
      older: "השבוע הקודם",
      newer: "השבוע הבא",
      page: "עמוד",
      zin: "הגדלה",
      zout: "הקטנה",
      chanukah: "שבת חנוכה",
      zos: "שבת חנוכה · זאת חנוכה",
      kislev: "בכסלו",
      teves: "בטבת",
      bereishis: "ספר בראשית",
      err: "הארכיון לא נטען. נא לרענן את הדף.",
    },
    fr: {
      nav1: "Tous les numéros",
      nav2: "Le recevoir",
      desc: "Un recueil de Torah hebdomadaire : divré Torah sur la paracha, récits de tsaddikim, moussar, halakha, énigmes et Daf Yomi.",
      now: "Ce Chabbat",
      last: "Dernier numéro",
      read: "Lire le numéro",
      inside: "Dans ce numéro",
      avail: "Disponible en",
      past: "Trouver un numéro",
      mt: "Grand texte",
      mp: "Pages imprimées",
      toc: "Dans ce numéro",
      chazak: "Chabbat ’Hazak",
      sub1: "Recevez-le chaque semaine",
      sub2: "Gratuit, par e-mail, dans la langue de votre choix.",
      sub3: "Demander à le recevoir",
      ded1: "Dédier un numéro",
      ded2: "Pour une hazkara, une brit, une refoua chelema ou toute sim’ha. Gratuit, prêt à imprimer et à distribuer.",
      ded3: "Dédier un numéro",
      topics: [
        ["Prière"],
        ["Techouva"],
        ["Yossef"],
        ["’Hanouka", "hanouka"],
        ["Énigmes", "énigme"],
      ],
      lang: "Langue",
      title: "Vayachkem Yaakov",
      verse: "« Yaakov se leva de bon matin » (Béréchit 28, 18)",
      p1: "Le ’Hafets ’Haïm zatsal",
      p2: "Le ’Hazon Ich zatsal",
      p3: "Le Rav de Brisk zatsal",
      p4: "Rav Moché Feinstein zatsal",
      week: "Paracha",
      search: "Rechercher dans les numéros",
      ph: "Paracha, thème ou mot",
      allw: "Toutes les semaines",
      par: "Paracha",
      no: "N°",
      n1: "1 semaine",
      nn: "{n} semaines",
      found: "Trouvé page",
      none: "Aucun numéro ne correspond. Essayez un autre mot, ou choisissez toutes les semaines.",
      write: "Remarques, réponses et ’hidouchim :",
      respect: "Paroles de Torah : à traiter avec respect.",
      back: "Tous les numéros",
      pdf: "PDF",
      older: "Semaine précédente",
      newer: "Semaine suivante",
      page: "Page",
      zin: "Agrandir",
      zout: "Réduire",
      chanukah: "Chabbat ’Hanouka",
      zos: "Chabbat ’Hanouka · Zot ’Hanouka",
      kislev: "Kislev",
      teves: "Tévet",
      bereishis: "Séfer Béréchit",
      err: "Les archives n’ont pas pu être chargées. Actualisez la page.",
    },
    pt: {
      nav1: "Todas as edições",
      nav2: "Receber",
      desc: "Uma coletânea semanal de Torá: divrê Torá sobre a parashá, histórias de tsadikim, mussar, halachá, charadas e Daf Yomi.",
      now: "Este Shabat",
      last: "Última edição",
      read: "Ler a edição",
      inside: "Nesta edição",
      avail: "Disponível em",
      past: "Encontrar uma edição",
      mt: "Texto grande",
      mp: "Páginas impressas",
      toc: "Nesta edição",
      chazak: "Shabat Chazak",
      sub1: "Receba toda semana",
      sub2: "Grátis, por e-mail, no idioma que preferir.",
      sub3: "Pedir para receber",
      ded1: "Dedicar uma edição",
      ded2: "Para um yahrzeit, um brit, uma refuá shelemá ou qualquer simchá. Grátis, pronta para imprimir e distribuir.",
      ded3: "Dedicar uma edição",
      topics: [
        ["Oração"],
        ["Teshuvá"],
        ["Yossef"],
        ["Chanuká"],
        ["Charadas", "charada"],
      ],
      lang: "Idioma",
      title: "Vayashkem Yaacov",
      verse: "“E Yaacov levantou-se de madrugada” (Bereshit 28:18)",
      p1: "O Chafetz Chaim zt”l",
      p2: "O Chazon Ish zt”l",
      p3: "O Rav de Brisk zt”l",
      p4: "Rav Moshe Feinstein zt”l",
      week: "Parashá",
      search: "Buscar nas edições",
      ph: "Parashá, tema ou palavra",
      allw: "Todas as semanas",
      par: "Parashá",
      no: "N.º",
      n1: "1 semana",
      nn: "{n} semanas",
      found: "Encontrado na página",
      none: "Nenhuma edição corresponde. Tente outra palavra, ou escolha todas as semanas.",
      write: "Comentários, respostas e chidushim:",
      respect: "Contém palavras de Torá: trate com respeito.",
      back: "Todas as edições",
      pdf: "PDF",
      older: "Semana anterior",
      newer: "Próxima semana",
      page: "Página",
      zin: "Ampliar",
      zout: "Reduzir",
      chanukah: "Shabat Chanuká",
      zos: "Shabat Chanuká · Zot Chanuká",
      kislev: "de Kislev",
      teves: "de Tevet",
      bereishis: "Sefer Bereshit",
      err: "Não foi possível carregar o arquivo. Atualize a página.",
    },
    it: {
      nav1: "Tutti i numeri",
      nav2: "Ricevilo",
      desc: "Un foglio settimanale di Torà: divrè Torà sulla parashà, storie di tzaddikim, mussar, halachà, indovinelli e Daf Yomi.",
      now: "Questo Shabbat",
      last: "Ultimo numero",
      read: "Leggi il numero",
      inside: "In questo numero",
      avail: "Disponibile in",
      past: "Trova un numero",
      mt: "Testo grande",
      mp: "Pagine stampate",
      toc: "In questo numero",
      chazak: "Shabbat Chazak",
      sub1: "Ricevilo ogni settimana",
      sub2: "Gratis, per e-mail, nella lingua che preferisci.",
      sub3: "Chiedi di riceverlo",
      ded1: "Dedica un numero",
      ded2: "Per un anniversario, una milà, una refuà shelemà o ogni simchà. Gratis, pronto da stampare e distribuire.",
      ded3: "Dedica un numero",
      topics: [
        ["Preghiera"],
        ["Teshuvà"],
        ["Yosef"],
        ["Chanukkà"],
        ["Lashon harà"],
        ["Indovinelli", "indovinell"],
      ],
      lang: "Lingua",
      title: "Vayashkem Yaakov",
      verse: "«E Ya’akov si alzò di buon mattino» (Bereshìt 28, 18)",
      p1: "Il Chafetz Chaim zz”l",
      p2: "Il Chazon Ish zz”l",
      p3: "Il Rav di Brisk zz”l",
      p4: "Rav Moshe Feinstein zz”l",
      week: "Parashà",
      search: "Cerca nei numeri",
      ph: "Parashà, tema o parola",
      allw: "Tutte le settimane",
      par: "Parashà",
      no: "N.",
      n1: "1 settimana",
      nn: "{n} settimane",
      found: "Trovato a pagina",
      none: "Nessun numero corrisponde. Prova un’altra parola, o scegli tutte le settimane.",
      write: "Osservazioni, risposte e chiddushim:",
      respect: "Contiene parole di Torà: trattare con rispetto.",
      back: "Tutti i numeri",
      pdf: "PDF",
      older: "Settimana precedente",
      newer: "Settimana successiva",
      page: "Pagina",
      zin: "Ingrandisci",
      zout: "Riduci",
      chanukah: "Shabbat Chanukkà",
      zos: "Shabbat Chanukkà · Zot Chanukkà",
      kislev: "Kislev",
      teves: "Tevet",
      bereishis: "Sefer Bereshìt",
      err: "Impossibile caricare l’archivio. Aggiorna la pagina.",
    },
    es: {
      nav1: "Todos los números",
      nav2: "Recibirla",
      desc: "Una hoja semanal de Torá: divré Torá sobre la parashá, relatos de tzadikim, musar, halajá, adivinanzas y Daf Yomí.",
      now: "Este Shabat",
      last: "Último número",
      read: "Leer el número",
      inside: "En este número",
      avail: "Disponible en",
      past: "Buscar un número",
      mt: "Texto grande",
      mp: "Páginas impresas",
      toc: "En este número",
      chazak: "Shabat Jazak",
      sub1: "Recíbala cada semana",
      sub2: "Gratis, por correo electrónico, en el idioma que prefiera.",
      sub3: "Pedir recibirla",
      ded1: "Dedicar un número",
      ded2: "Por un aniversario, un brit, una refuá shelemá o cualquier simjá. Gratis, lista para imprimir y repartir.",
      ded3: "Dedicar un número",
      topics: [
        ["Plegaria"],
        ["Teshuvá"],
        ["Yosef"],
        ["Janucá"],
        ["Lashón hará"],
        ["Adivinanzas", "adivinanza"],
      ],
      lang: "Idioma",
      title: "Vayashkem Yaakov",
      verse: "«Y madrugó Yaakov por la mañana» (Bereshit 28:18)",
      p1: "El Jafetz Jaim zt”l",
      p2: "El Jazón Ish zt”l",
      p3: "El Rav de Brisk zt”l",
      p4: "Rav Moshe Feinstein zt”l",
      week: "Parashá",
      search: "Buscar en los números",
      ph: "Parashá, tema o palabra",
      allw: "Todas las semanas",
      par: "Parashá",
      no: "N.º",
      n1: "1 semana",
      nn: "{n} semanas",
      found: "Encontrado en la página",
      none: "Ningún número coincide. Pruebe otra palabra, o elija todas las semanas.",
      write: "Comentarios, respuestas y jidushim:",
      respect: "Contiene palabras de Torá: trátese con respeto.",
      back: "Todos los números",
      pdf: "PDF",
      older: "Semana anterior",
      newer: "Semana siguiente",
      page: "Página",
      zin: "Ampliar",
      zout: "Reducir",
      chanukah: "Shabat Janucá",
      zos: "Shabat Janucá · Zot Janucá",
      kislev: "de Kislev de",
      teves: "de Tevet de",
      bereishis: "Séfer Bereshit",
      err: "No se pudo cargar el archivo. Actualice la página.",
    },
  };
  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {}
    },
  };
  let W = [],
    TX = {};
  // the site speaks the language of the last edition opened, or else the browser's
  let ui =
    store.get("vy-ui") ||
    (navigator.language || "en").slice(0, 2).replace("iw", "he");
  if (!T[ui]) ui = "en";
  let cur = null,
    zoom = 1,
    homeY = 0,
    mode = "",
    rs = +store.get("vy-rs") || 1;
  const RD = {};
  const t = (k) => T[ui][k] ?? k;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  // must match norm() used when data/text.json is built
  const has = (s, x) =>
    /^\d+$/.test(x) ? ` ${s} `.includes(` ${x} `) : s.includes(x); // numbers match whole, words match inside prefixes
  const norm = (s) =>
    s
      .normalize("NFD")
      .replace(
        /[\u0300-\u036f\u0591-\u05bd\u05bf-\u05c7\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,
        "",
      )
      .toLowerCase()
      .replace(/(?<=[\p{L}\p{N}_])['"’‘ʼ״׳”“](?=[\p{L}\p{N}_])/gu, "")
      .replace(/[^\p{L}\p{N}_]+/gu, " ")
      .trim();
  const HN = (n) =>
    ({ 15: "ט״ו", 16: "ט״ז" })[n] ||
    (() => {
      const a = ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"],
        b = ["", "י", "כ", "ל"];
      const s = b[(n / 10) | 0] + a[n % 10];
      return s.length > 1 ? s.slice(0, -1) + "״" + s.slice(-1) : s + "׳";
    })();
  const YR = (y) => {
    const a = ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"],
      b = ["", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ"],
      r = y - 5700;
    const s = "תש" + b[(r / 10) | 0] + a[r % 10];
    return s.slice(0, -1) + "״" + s.slice(-1);
  };
  const hd = (w) =>
    ui === "he"
      ? `${HN(w.day)} ${t(w.month)} ${YR(w.year)}`
      : `${w.day} ${t(w.month)} ${w.year}`;
  const gd = (w) =>
    new Date(w.date + "T12:00:00").toLocaleDateString(
      {
        he: "he-IL",
        en: "en-US",
        fr: "fr-FR",
        pt: "pt-BR",
        it: "it-IT",
        es: "es-ES",
      }[ui],
      { day: "numeric", month: "long", year: "numeric" },
    );
  // everything a reader might type for a week, in every language
  const meta = (w) =>
    norm(
      [
        ...Object.values(w.name),
        ...Object.keys(T).flatMap((l) => [
          T[l].par,
          T[l][w.sefer],
          w.special ? T[l][w.special] : "",
          T[l][w.month],
        ]),
        w.id,
        w.no,
        w.day,
        w.year,
        YR(w.year),
        w.date,
      ].join(" "),
    );

  // the language button and its pop-up list, used on the archive page and in the viewer
  function menu(el, ls, on) {
    el.innerHTML = `<button aria-haspopup="menu" aria-expanded="false" aria-label="${esc(t("lang") + ": " + LN[on])}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 2.7 4.3 6 4.3 9.5S15 18.800 12 21.5c-3-2.700-4.300-6-4.300-9.500S9 5.200 12 2.500z"/></svg><span lang="${on}">${SHORT[on]}</span><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 3l4 4 4-4"/></svg></button>
<ul role="menu" hidden>${ls.map((l) => `<li role="none"><button role="menuitemradio" data-l="${l}" lang="${l}" aria-checked="${l === on}">${LN[l]}</button></li>`).join("")}</ul>`;
  }
  function openMenu(el, open, focus) {
    const b = el.firstElementChild,
      u = el.lastElementChild;
    u.hidden = !open;
    b.setAttribute("aria-expanded", open);
    if (open)
      u.querySelector("[aria-checked=true]").focus({ preventScroll: true });
    else if (focus) b.focus();
  }
  function chrome() {
    const h = document.documentElement;
    h.lang = ui;
    h.dir = ui === "he" ? "rtl" : "ltr";
    document
      .querySelectorAll("[data-t]")
      .forEach((e) => (e.textContent = t(e.dataset.t)));
    document.querySelectorAll("figcaption").forEach((e) => {
      const s = t(e.dataset.t),
        i = s.lastIndexOf(" ");
      e.innerHTML = `<b>${esc(s.slice(0, i))}</b>${esc(s.slice(i + 1))}`;
    });
    menu($("lh"), Object.keys(LN), ui);
    $("latin").textContent = t("title");
    $("latin").hidden = !t("title");
    $("msub").href =
      `mailto:${MAIL}?subject=${encodeURIComponent("Vayashkem Yaakov: " + t("sub1") + " (" + LN[ui] + ")")}`;
    $("mded").href =
      `mailto:${MAIL}?subject=${encodeURIComponent("Vayashkem Yaakov: " + t("ded1"))}`;
    $("topics").innerHTML = t("topics")
      .map(([a, q]) => `<button data-q="${esc(q || a)}">${esc(a)}</button>`)
      .join("");
    $("q").placeholder = t("ph");
    const v = $("week").value || "all",
      groups = [...new Set(W.map((w) => w.year + "|" + w.sefer))];
    $("week").innerHTML =
      `<option value="all">${esc(t("allw"))}</option>` +
      groups
        .map((g) => {
          const [y, s] = g.split("|");
          return (
            `<optgroup label="${esc(t(s) + " " + (ui === "he" ? YR(+y) : y))}">` +
            W.filter((w) => w.year + "|" + w.sefer === g)
              .map(
                (w) =>
                  `<option value="${w.id}-${w.year}">${esc(w.name[ui])}</option>`,
              )
              .join("") +
            "</optgroup>"
          );
        })
        .join("");
    $("week").value = v;
  }
  const best = (w) =>
    w.langs.includes(ui) ? ui : w.langs.includes("en") ? "en" : w.langs[0];
  const nm = (w) =>
    `${esc(w.name[ui])}${ui === "he" ? "" : ` <span class="he2" lang="he">${esc(w.name.he)}</span>`}`;
  const avail = (w) =>
    w.langs.includes(ui)
      ? ""
      : `<p class="av">${esc(t("avail"))}: ${w.langs.map((l) => `<span lang="${l}">${LN[l]}</span>`).join(" · ")}</p>`;
  const pdf = (w, l) =>
    `pdf/Vayashkem-Yaakov-${w.name.en}-${w.year}-${CODE[l]}.pdf`;
  const wa = (w, l) =>
    "https://wa.me/?text=" +
    encodeURIComponent(
      `${T[l].par} ${w.name[l]} · Vayashkem Yaakov\n${SITE}#${w.id}-${l}`,
    );
  // index of the page a link points to, so that it loads first
  const want = (w, l, m) =>
    (m[3] === "s"
      ? w.inside?.[l]?.find((i) => i[0] == m[4])?.[3]?.[0]
      : +m[4]) - 1;
  function hero() {
    const w = W[0];
    if (!w) return;
    const l = best(w),
      d = (new Date(w.date + "T23:59") - Date.now()) / 864e5,
      il = w.inside?.[ui] ? ui : l,
      ins = w.inside?.[il] || []; // topics in the reader's language; they open the edition shown
    $("now").innerHTML =
      `<div class="now"><button class="cov" data-go="${w.id}-${l}" aria-label="${esc(t("read") + ": " + w.name[ui])}"><img src="pages/${w.id}-${l}-cover.webp" alt="" width="520" height="735"></button><div>
<div class="hd"><p class="lab">${esc(t(d >= 0 && d < 7 ? "now" : "last"))}</p><h2>${nm(w)}</h2><p class="m">${esc(t("no"))} ${w.no} · ${esc(hd(w))}${w.special ? " · " + esc(t(w.special)) : ""}</p>${avail(w)}</div>
<div class="rest"><div class="act"><button class="btn p" data-go="${w.id}-${l}">${esc(t("read"))}</button>${/claude/.test(location.hostname) ? "" : `<a class="btn" href="${pdf(w, l)}" download>PDF</a>`}<a class="btn" href="${wa(w, l)}" target="_blank" rel="noopener">WhatsApp</a></div>
${ins.length ? `<h3>${esc(t("inside"))}</h3><ul lang="${il}" dir="${il === "he" ? "rtl" : "ltr"}">${ins.map(([n, a, b]) => `<li><button data-go="${w.id}-${l}-s${n}">${a}${b ? `<small>${b}</small>` : ""}</button></li>`).join("")}</ul>` : ""}</div></div></div>`;
  }
  function draw() {
    hero();
    document
      .querySelectorAll("#topics button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", b.dataset.q === $("q").value),
      );
    const wk = $("week").value,
      words = norm($("q").value).split(" ").filter(Boolean);
    let out = [];
    for (const w of W) {
      if (w === W[0] && wk === "all" && !words.length) continue; // already shown at the top
      if (wk !== "all" && wk !== `${w.id}-${w.year}`) continue;
      const ls = [...w.langs].sort((a, b) => (b === ui) - (a === ui)); // the reader's language first
      const m = meta(w),
        inMeta = words.every((x) => has(m, x));
      let hits = [];
      if (words.length && !inMeta) {
        for (const l of ls) {
          const ps = (TX[`${w.id}-${l}`] || []).flatMap((p, i) =>
            words.every((x) => has(p, x)) ? [i + 1] : [],
          );
          if (ps.length) hits.push([l, ps]);
        }
        if (!hits.length) continue;
      }
      out.push([w, ls, hits]);
    }
    $("count").textContent = out.length
      ? out.length === 1
        ? t("n1")
        : t("nn").replace("{n}", out.length)
      : "";
    $("none").hidden = !!out.length;
    $("none").textContent = t("none");
    $("list").innerHTML = out
      .map(([w, ls, hits]) => {
        const c = hits[0]?.[0] || best(w);
        return `<li class="wk" data-go="${w.id}-${c}"><button class="cov" data-go="${w.id}-${c}" aria-label="${esc(t("par") + " " + w.name[ui] + ", " + LN[c])}"><img src="pages/${w.id}-${c}-cover.webp" alt="" width="520" height="735" loading="lazy"></button>
<h3>${nm(w)}</h3>
<p>${esc(t("no"))} ${w.no} · ${esc(hd(w))}</p><p>${esc(gd(w))}</p>${avail(w)}${w.special ? `<p class="sp">${esc(t(w.special))}</p>` : ""}
${hits.length ? `<div class="hits">${esc(t("found"))}${hits.map(([l, ps]) => `<div><span lang="${l}">${LN[l]}</span>${ps.map((p) => `<button data-go="${w.id}-${l}-${p}" aria-label="${esc(LN[l] + ", " + t("page") + " " + p)}">${p}</button>`).join("")}</div>`).join("")}</div>` : ""}</li>`;
      })
      .join("");
  }
  const go = (h) => {
    if (location.hash === "#" + h) route();
    else location.hash = h;
  };
  function route() {
    const m = location.hash
        .slice(1)
        .match(/^([a-z-]+?)-(he|en|fr|pt|it|es)(?:-([as]?)(\d+))?$/),
      w = m && W.find((x) => x.id === m[1] && x.langs.includes(m[2]));
    if (!w) {
      const was = !$("view").hidden;
      $("view").hidden = true;
      $("home").hidden = false;
      cur = null;
      document.title = "Vayashkem Yaakov · וישכם יעקב";
      if (was) scrollTo(0, homeY);
      return;
    }
    if ($("view").hidden) homeY = scrollY;
    const l = m[2],
      k = `${w.id}-${l}`;
    cur = { w, l };
    if (l !== ui && w.langs.includes(ui)) {
      ui = l;
      store.set("vy-ui", ui);
      chrome();
      draw();
    } // a reader whose language is missing keeps their menus
    $("home").hidden = true;
    $("view").hidden = false;
    const name = `${T[ui].par} ${w.name[ui]}`;
    document.title = `${name} · Vayashkem Yaakov`;
    $("vt").textContent = name;
    $("back").lastElementChild.textContent = t("back");
    $("back").setAttribute("aria-label", t("back"));
    menu($("vl"), w.langs, l);
    $("zi").setAttribute("aria-label", t("zin"));
    $("zo").setAttribute("aria-label", t("zout"));
    $("mt").textContent = t("mt");
    $("mp").textContent = t("mp");
    $("pdf").textContent = t("pdf");
    $("pdf").href = pdf(w, l);
    $("pdf").hidden = /claude/.test(location.hostname);
    $("wa").href = wa(w, l);
    $("pages").innerHTML = Array.from(
      { length: w.pages[l] },
      (_, i) =>
        `<img id="pg${i + 1}" src="pages/${k}-${i + 1}.webp" alt="${esc(name + ", " + LN[l] + ", " + t("page") + " " + (i + 1))}" width="1737" height="2457"${m[4] && m[3] !== "a" && i !== want(w, l, m) ? ' loading="lazy"' : m[4] ? ' fetchpriority="high"' : i > 1 ? ' loading="lazy"' : ""}>`,
    ).join("");
    const i = W.indexOf(w),
      pick = (x) =>
        x &&
        `${x.id}-${x.langs.includes(ui) ? ui : x.langs.includes(l) ? l : x.langs[0]}`;
    for (const [id, x] of [
      ["older", W[i + 1]],
      ["newer", W[i - 1]],
    ]) {
      $(id).style.visibility = x ? "" : "hidden";
      if (x) {
        $(id).dataset.go = pick(x);
        $(id).textContent = `${t(id)}: ${x.name[ui]}`;
      }
    }
    zoom = 1;
    size();
    $("scroll").scrollLeft = 0;
    // always opens the printed pages; -s8 goes to article 8 on them, -a8 to article 8 in the large-text view
    const txt = w.text?.includes(l);
    $("seg").hidden = !txt;
    setMode(txt && m[3] === "a" ? "text" : "pages");
    if (txt) text(k, m[3] === "a" && m[4]);
    const at = m[3] === "s" && w.inside?.[l]?.find((i) => i[0] == m[4])?.[3];
    if (at) return jump(at);
    const p = m[4] && !m[3] && $("pg" + m[4]);
    p
      ? scrollTo(
          0,
          p.getBoundingClientRect().top +
            scrollY -
            document.querySelector(".bar").offsetHeight -
            8,
        )
      : scrollTo(0, 0);
  }
  function setMode(x) {
    mode = x;
    $("view").classList.toggle("text", x === "text");
    $("read").hidden = x !== "text";
    $("scroll").hidden = x === "text";
    $("mt").setAttribute("aria-pressed", x === "text");
    $("mp").setAttribute("aria-pressed", x !== "text");
    $("zo").textContent = x === "text" ? "A−" : "−";
    $("zi").textContent = x === "text" ? "A+" : "+";
    if (x !== "text") size();
  }
  // data/read/*.json is our own markup, built from the booklet's source
  async function text(k, art) {
    const el = $("read");
    el.dataset.k = k;
    el.innerHTML = "";
    el.lang = cur.l;
    el.dir = cur.l === "he" ? "rtl" : "ltr";
    el.style.setProperty("--rs", rs);
    let d;
    try {
      d = RD[k] || (RD[k] = await load(`data/read/${k}.json`));
    } catch {
      if (el.dataset.k === k) {
        $("seg").hidden = true;
        setMode("pages");
      }
      return;
    }
    if (el.dataset.k !== k) return;
    const all = d.secs.flatMap((x) => x.items),
      x = d.times;
    el.innerHTML =
      `<details class="toc"><summary>${esc(t("toc"))}</summary>${all.map((i) => `<button data-a="${i.n}">${i.sub || i.title}</button>`).join("")}</details>` +
      d.secs
        .map(
          (q) =>
            `<h2>${q.t}</h2>` +
            q.items
              .map(
                (i) =>
                  `<article id="a${i.n}">${i.tag ? `<p class="tag">${i.tag}</p>` : ""}<h3>${i.he ? `<span class="h" lang="he">${i.he}</span><span class="q">${i.title}</span>` : i.title}</h3>${i.sub ? `<p class="sub">${i.sub}</p>` : ""}${i.html}</article>`,
              )
              .join(""),
        )
        .join("") +
      `<h2>${x.h}</h2><div class="sc" tabindex="0"><table><thead><tr><th>${x.city}</th>${x.rows.map((r) => `<th>${r}</th>`).join("")}</tr></thead><tbody>${x.c
        .map(
          (c) =>
            `<tr><th>${c[0]}</th>${c
              .slice(1)
              .map((v) => `<td>${v}</td>`)
              .join("")}</tr>`,
        )
        .join(
          "",
        )}</tbody></table></div><p class="nt">${x.sub}</p><p class="nt">${x.nt}</p><p class="nt"><b>${d.ded[0]}</b> ${d.ded[1]}</p>`;
    const a = art && $("a" + art);
    if (a) a.scrollIntoView();
  }
  // go to one article on the printed pages: at = [page, x, y, width, height], as shares of the page
  function jump([n, x, y, w, h]) {
    const im = $("pg" + n);
    if (innerWidth < 600) {
      zoom = Math.min(4, (0.92 * $("scroll").clientWidth) / (w * fit()));
      size();
    }
    const W = im.offsetWidth,
      H = im.offsetHeight,
      bar = document.querySelector(".bar").offsetHeight;
    scrollTo(0, im.getBoundingClientRect().top + scrollY + y * H - bar - 16);
    $("scroll").scrollLeft =
      im.offsetLeft + (x + w / 2) * W - $("scroll").clientWidth / 2;
    const m = document.createElement("div");
    m.className = "mark";
    m.style.cssText = `left:${im.offsetLeft + x * W - 3}px;top:${im.offsetTop + y * H - 3}px;width:${w * W + 6}px;height:${h * H + 6}px`;
    $("pages").append(m);
    const bye = () => {
      m.style.animation = "mk 2.6s forwards";
      setTimeout(() => m.remove(), 2600);
    };
    im.complete ? bye() : (im.onload = im.onerror = bye); // stays until the page has loaded
  }
  const fit = () =>
    Math.min($("scroll").clientWidth - (innerWidth < 600 ? 0 : 36), 980);
  function size() {
    $("pages").style.width = fit() * zoom + "px";
    $("pages").classList.toggle("big", zoom > 1);
  }
  // zoom while keeping the point (cx,cy) of the screen in place
  function setZoom(z, cx = innerWidth / 2, cy = innerHeight / 2) {
    z = Math.max(1, Math.min(4, z));
    if (z === zoom) return;
    const ims = [...$("pages").querySelectorAll("img")],
      im = ims.find((e) => e.getBoundingClientRect().bottom > cy) || ims.at(-1),
      r = im.getBoundingClientRect(),
      fx = (cx - r.left) / r.width,
      fy = (cy - r.top) / r.height;
    zoom = z;
    size();
    const n = im.getBoundingClientRect();
    $("scroll").scrollLeft += n.left + fx * n.width - cx;
    scrollBy(0, n.top + fy * n.height - cy);
  }
  for (const el of [$("lh"), $("vl")]) {
    el.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const l = b.dataset.l;
      if (!l) return openMenu(el, el.lastElementChild.hidden, true);
      openMenu(el, false);
      if (cur) go(`${cur.w.id}-${l}`);
      else {
        ui = l;
        store.set("vy-ui", ui);
        chrome();
        draw();
      }
      el.firstElementChild.focus();
    };
    el.onkeydown = (e) => {
      const it = [...el.querySelectorAll("[data-l]")],
        i = it.indexOf(document.activeElement);
      if (e.key === "Escape") openMenu(el, false, true);
      else if (i >= 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        it[
          (i + (e.key === "ArrowDown" ? 1 : -1) + it.length) % it.length
        ].focus();
      }
    };
    el.addEventListener("focusout", (e) => {
      if (e.relatedTarget && !el.contains(e.relatedTarget)) openMenu(el, false);
    });
  }
  document.addEventListener("pointerdown", (e) => {
    for (const el of [$("lh"), $("vl")])
      if (el.lastElementChild && !el.contains(e.target)) openMenu(el, false);
  });
  $("week").onchange = draw;
  $("q").oninput = draw;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(b.dataset.go);
  });
  $("back").onclick = () => go("");
  const step = (u) => {
    if (mode === "text") {
      rs = Math.max(0.85, Math.min(1.6, rs + u * 0.1));
      store.set("vy-rs", rs);
      $("read").style.setProperty("--rs", rs);
    } else setZoom(u > 0 ? zoom * 1.35 : zoom / 1.35);
  };
  $("zi").onclick = () => step(1);
  $("zo").onclick = () => step(-1);
  for (const [id, x] of [
    ["mt", "text"],
    ["mp", "pages"],
  ])
    $(id).onclick = () => {
      setMode(x);
      scrollTo(0, 0);
    };
  $("read").onclick = (e) => {
    const b = e.target.closest("[data-a]");
    if (b) $("a" + b.dataset.a).scrollIntoView();
  };
  $("topics").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) {
      $("q").value = $("q").value === b.dataset.q ? "" : b.dataset.q;
      draw();
    }
  };
  document.querySelectorAll("[data-to]").forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        $(a.dataset.to).scrollIntoView();
      }),
  );
  $("pages").onclick = (e) => {
    if (e.target.tagName === "IMG")
      setZoom(
        zoom > 1 ? 1 : innerWidth < 600 ? 2.6 : 1.6,
        e.clientX,
        e.clientY,
      );
  };
  addEventListener("hashchange", route);
  addEventListener("resize", () => {
    if (cur && mode !== "text") size();
  });
  const load = (f) =>
    fetch(f).then((r) => {
      if (!r.ok) throw r.status;
      return r.json();
    });
  chrome();
  setMode("pages");
  load("data/issues.json")
    .then((d) => {
      W = d;
      chrome();
      draw();
      route();
      return load("data/text.json");
    })
    .then((d) => {
      TX = d;
      if ($("q").value) draw();
    })
    .catch(() => {
      if (!W.length) {
        $("none").hidden = false;
        $("none").textContent = t("err");
      }
    });
}
