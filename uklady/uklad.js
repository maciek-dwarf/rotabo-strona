// Cztery układy strony ROTABO na tych samych treściach (dane.js i opisy.js).
// body data-u = układ (a, b, c, d), data-s = podstrona.
{
const U = document.body.dataset.u, S = document.body.dataset.s, P = new URLSearchParams(location.search);
const $ = s => document.querySelector(s), I = "../../img/";
const M = Object.fromEntries(MASZYNY.map(m => [m.id, m]));
const TEL = `<a href="tel:+48${DANE.telefon.replace(/\D/g, "")}">${DANE.telefon}</a>`;
const ROLA = "Wyłączny przedstawiciel KAPP NILES w Polsce";
const OGRUPIE = {
  obwiedniowe: ["kng350", "Szlifują kilka zębów naraz. Szybka metoda do małych i średnich uzębień, zwykle w seriach."],
  ksztaltowe: ["kngmaster", "Szlifują wręby jeden po drugim. Wysoka dokładność, małe serie i największe koła."],
  specjalne: ["zpi", "Uzębienia wewnętrzne o dużym module, gwinty i rowki wirników."],
  pomiar: ["knm4x", "Sprawdzają uzębienia, narzędzia i detale obrotowe zaraz po szlifowaniu."]
};
const ile = n => n + (n === 1 ? " maszyna" : n % 10 > 1 && n % 10 < 5 && (n < 12 || n > 14) ? " maszyny" : " maszyn");
const doGrupy = g => `maszyny.html?g=${g}`, doKarty = id => `karta.html?id=${id}`, pytanie = t => `kontakt.html?temat=${encodeURIComponent(t)}`;
const img = (src, alt = "") => `<img src="${I}${src}" alt="${alt}" loading="lazy">`;

// wspólne klocki
const kafle = (lista, klasa = "") => `<div class="kafle ${klasa}">${lista.map(([href, src, nazwa, opis, dod]) => `<a href="${href}">${img(src)}<div><b>${nazwa}</b>${dod ? `<span class="z">${dod}</span>` : ""}<span>${opis || ""}</span></div></a>`).join("")}</div>`;
const maszynyKafle = ids => kafle(ids.map(i => M[i]).map(m => [doKarty(m.id), m.id + ".png", m.nazwa, m.opis, m.zakres]));
const grupyKafle = () => GRUPY.map(g => [doGrupy(g.id), OGRUPIE[g.id][0] + ".png", g.nazwa, OGRUPIE[g.id][1], ile(g.ids.length)]);
const detale = (akt) => `<div class="detale">${DETALE.map(d => `<a href="dobor.html?d=${d.img}" ${d.img === akt ? 'aria-current="true"' : ""}>${img(`detale/${d.img}.png`)}<b>${d.nazwa}</b><span>${d.uzycie}</span></a>`).join("")}</div>`;
const branze = () => `<div class="branze">${BRANZE.map(b => `<a href="${doKarty(b.id)}">${img(b.img)}<b>${b.nazwa}</b></a>`).join("")}</div>`;
const osoba = (t = "") => `<div class="osoba"><div><b>${DANE.osoba}</b><span>${ROLA}</span></div><div class="nr">${TEL}<a href="mailto:${DANE.email}">${DANE.email}</a></div><a class="btn" href="${t ? pytanie(t) : "kontakt.html"}">Napisz zapytanie</a></div>`;
const lista = (n, p) => `<h2>${n}</h2><ul>${p.map(c => `<li>${c}</li>`).join("")}</ul>`;

// podstrony
const STRONY = {
  maszyny() {
    const g = GRUPY.find(x => x.id === P.get("g"));
    if (!g) return { h: "Maszyny", p: "Cztery rodzaje maszyn. Wybierz rodzaj albo od razu konkretny model.", b:
      GRUPY.map(x => `<section class="rodzaj"><a href="${doGrupy(x.id)}">${img(OGRUPIE[x.id][0] + ".png")}</a><div><h2><a href="${doGrupy(x.id)}">${x.nazwa}</a></h2><p>${OGRUPIE[x.id][1]}</p><div class="linki">${x.ids.map(i => `<a href="${doKarty(i)}">${M[i].nazwa}</a>`).join("")}</div></div></section>`).join("") };
    const inne = `<nav class="zakl" aria-label="Rodzaje maszyn">${GRUPY.map(x => `<a href="${doGrupy(x.id)}" ${x === g ? 'aria-current="page"' : ""}>${x.nazwa}</a>`).join("")}</nav>`;
    const pom = g.id === "pomiar" ? `<section class="obok">${img("helical.jpg", "Sonda mierzy koło o zębach skośnych")}<div><h2>Dlaczego KNM</h2><ul><li><b>Granit i łożyska powietrzne.</b> Stabilna geometria mimo zmian temperatury.</li><li><b>Bez fundamentu.</b> Izolacja drgań pozwala ustawić maszynę na hali.</li><li><b>KN inspect.</b> Program prowadzi operatora i ocenia wynik według norm.</li></ul><p>Masz już starszą maszynę? <a href="modernizacja.html">Zobacz modernizację</a></p></div></section>` : "";
    return { t: g.nazwa, sciezka: [["maszyny.html", "Maszyny"]], h: g.nazwa, p: OGRUPIE[g.id][1], b: inne + maszynyKafle(g.ids) + pom };
  },
  karta() {
    const id = P.get("id"), m = M[id];
    const dzial = [[NARZEDZIA, "narzedzia.html", "Narzędzia"], [TECHNOLOGIE, "technologia.html", "Technologia"], [CYFROWE, "technologia.html", "Technologia"], [BRANZE, "branze.html", "Branże"]].find(d => d[0].some(x => x.id === id));
    const k = m || (dzial && dzial[0].find(x => x.id === id));
    if (!k) return { h: "Nie ma takiej strony", p: "Ten adres nie prowadzi do żadnego produktu.", b: `<a class="btn" href="maszyny.html">Zobacz maszyny</a>` };
    const g = m && GRUPY.find(x => x.ids.includes(id));
    const sciezka = m ? [["maszyny.html", "Maszyny"], [doGrupy(g.id), g.nazwa]] : [[dzial[1], dzial[2]]];
    const zdj = m ? [id + ".png", ...m.foto.map(f => f + ".jpg")] : k.zdj;
    const cechy = m ? [["Cechy", m.cechy]] : k.sekcje;
    const pasuje = k.maszyny ? `<h2>Pasujące maszyny</h2>${maszynyKafle(k.maszyny)}` : k.grupy ? `<h2>Pasujące maszyny</h2><div class="linki duze">${k.grupy.map(x => `<a href="${doGrupy(x)}">${GRUPY.find(y => y.id === x).nazwa}</a>`).join("")}</div>` : "";
    const det = m ? DETALE.filter(d => d.m.includes(id)) : [];
    const sasiedzi = m ? g.ids.filter(x => x !== id).slice(0, 4).map(x => [doKarty(x), x + ".png", M[x].nazwa, M[x].opis, M[x].zakres])
      : dzial[0].filter(x => x.id !== id).slice(0, 4).map(x => [doKarty(x.id), x.img, x.nazwa, x.krotko || ""]);
    return { t: k.nazwa, sciezka, bezH: true, b: `<div class="prod"><div class="galeria"><img id="duze" src="${I}${zdj[0]}" alt="${k.nazwa}">${zdj.length > 1 ? `<div>${zdj.map((z, i) => `<button data-z="${z}" aria-label="Zdjęcie ${i + 1}" aria-pressed="${!i}">${img(z)}</button>`).join("")}</div>` : ""}</div>
      <div class="opis"><h1>${k.nazwa}</h1>${k.zakres ? `<p class="zakres">${k.zakres}</p>` : ""}<p>${k.opis}</p><a class="btn pelny" href="${pytanie(k.nazwa)}">Zapytaj o ofertę</a><p class="lub">lub zadzwoń: ${TEL}</p></div></div>
      <div class="dwa">${k.dane ? `<div><h2>Dane techniczne</h2><dl>${k.dane.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join("")}</dl></div>` : ""}<div>${cechy.map(([n, p]) => lista(n, p)).join("")}</div></div>
      ${det.length ? `<h2>Co można na niej szlifować</h2><div class="linki duze">${det.map(d => `<a href="dobor.html?d=${d.img}">${d.nazwa}</a>`).join("")}</div>` : ""}
      ${k.detal ? `<p><a class="btn" href="dobor.html?d=${k.detal}">Dobierz maszynę do detalu</a></p>` : ""}${pasuje}
      <h2>${m ? "Podobne maszyny" : "Zobacz też"}</h2>${kafle(sasiedzi, m || dzial[0] === NARZEDZIA ? "" : "foto")}` };
  },
  narzedzia: () => ({ h: "Narzędzia", p: "Ściernice i obciągacze. Pasują do maszyn KAPP NILES oraz do maszyn innych znanych producentów.", b:
    ["Ściernice", "Obciągacze"].map(r => `<h2>${r}</h2>${kafle(NARZEDZIA.filter(n => n.rodzaj === r).map(n => [doKarty(n.id), n.img, n.nazwa, n.krotko]))}`).join("") }),
  technologia: () => ({ h: "Technologia", p: "Metody szlifowania i rozwiązania cyfrowe, które działają na maszynach KAPP NILES.", b:
    `<h2>Metody szlifowania</h2>${kafle(TECHNOLOGIE.map(n => [doKarty(n.id), n.img, n.nazwa, n.krotko]), "foto")}<h2>Rozwiązania cyfrowe</h2><div class="wiersze">${CYFROWE.map(n => `<a href="${doKarty(n.id)}"><b>${n.nazwa}</b><span>${n.krotko}</span></a>`).join("")}</div>` }),
  branze: () => ({ h: "Branże", p: "Zobacz, jakie maszyny pasują do Twojej produkcji.", b: BRANZE.map(b => `<section class="rodzaj zdj"><a href="${doKarty(b.id)}">${img(b.img)}</a><div><h2><a href="${doKarty(b.id)}">${b.nazwa}</a></h2><p>${b.opis}</p><a class="btn" href="${doKarty(b.id)}">Maszyny i rozwiązania</a></div></section>`).join("") }),
  dobor() {
    const d = DETALE.find(x => x.img === P.get("d"));
    if (!d) return { h: "Dobierz maszynę do detalu", p: "Wybierz, co szlifujesz. Pokażemy maszyny, które się do tego nadają.", b: detale() };
    return { t: d.nazwa, sciezka: [["dobor.html", "Dobór maszyny"]], bezH: true, b: `<div class="wybrany">${img(`detale/${d.img}.png`)}<div><h1>${d.nazwa}</h1><p>Zastosowanie: ${d.uzycie}. Pasuje ${ile(d.m.length)}.</p><a href="dobor.html">Wybierz inny detal</a></div></div>${maszynyKafle(d.m)}${osoba(d.nazwa)}` };
  },
  modernizacja: () => ({ h: "Modernizacja maszyn pomiarowych", p: "Masz starszą maszynę pomiarową? Nie musisz od razu kupować nowej.", b:
    `<section class="obok">${img("repower.jpg", "Zmodernizowana maszyna pomiarowa")}<div><h2>Repowered, czyli remont generalny</h2><ul><li>Wymiana zespołów wszystkich osi liniowych i elektroniki</li><li>Odnowiony stół obrotowy</li><li>Nowe oprogramowanie</li></ul><p>Według producenta kosztuje to około połowy ceny nowej maszyny.</p><a class="btn pelny" href="${pytanie("Modernizacja maszyny pomiarowej")}">Zapytaj o modernizację</a></div></section><p>Wolisz nową? <a href="${doGrupy("pomiar")}">Zobacz maszyny pomiarowe</a></p>` }),
  "o-firmie": () => ({ h: "O firmie", p: `ROTABO jest wyłącznym przedstawicielem KAPP NILES w Polsce.`, b:
    `<div class="dwa"><div><h2>Czym się zajmujemy</h2><p>Dostarczamy polskim zakładom maszyny i narzędzia do precyzyjnej obróbki uzębień:</p><ul><li><a href="maszyny.html">szlifierki do uzębień i profili</a></li><li><a href="${doGrupy("pomiar")}">maszyny pomiarowe</a></li><li><a href="narzedzia.html">ściernice i obciągacze</a></li><li><a href="modernizacja.html">modernizację maszyn pomiarowych</a></li></ul></div>
    <div><h2>Czyje maszyny sprzedajemy</h2><p>KAPP NILES to niemiecki producent szlifierek do uzębień i profili, maszyn pomiarowych oraz narzędzi do nich.</p><h2>Dane firmy</h2><dl><div><dt>Nazwa</dt><dd>${DANE.firma}</dd></div><div><dt>NIP</dt><dd>${DANE.nip}</dd></div><div><dt>Osoba kontaktowa</dt><dd>${DANE.osoba}</dd></div></dl></div></div><h2>Dla kogo</h2>${branze()}` }),
  kontakt() {
    const t = P.get("temat") || "";
    return { h: "Kontakt", p: `Odpowiada ${DANE.osoba}, ${ROLA.toLowerCase().replace("kapp niles", "KAPP NILES").replace("polsce", "Polsce")}.`, b: `<div class="dwa kont"><div><dl class="wielkie"><div><dt>Telefon</dt><dd>${TEL}</dd></div><div><dt>E-mail</dt><dd><a href="mailto:${DANE.email}">${DANE.email}</a></dd></div><div><dt>NIP</dt><dd>${DANE.nip}</dd></div></dl></div>
      <div class="pisz"><h2>Napisz zapytanie</h2><label for="tm">Temat</label><input id="tm"><label for="tr">Wiadomość</label><textarea id="tr" rows="8"></textarea><div class="linki"><a class="btn pelny" id="gm" target="_blank" rel="noopener">Wyślij przez Gmaila</a><a class="btn" id="pp">Wyślij z programu pocztowego</a><button class="btn" id="kp">Kopiuj wiadomość</button></div><p id="st" role="status"></p></div></div>`,
      po() {
        const tm = $("#tm"), tr = $("#tr");
        tm.value = t ? "Zapytanie: " + t : "Zapytanie ze strony ROTABO";
        tr.value = `Dzień dobry,\n\nproszę o ${t ? "informacje i ofertę: " + t : "kontakt w sprawie: "}.\n\nFirma:\nImię i nazwisko:\nTelefon:`;
        const adr = () => { const a = encodeURIComponent(tm.value), b = encodeURIComponent(tr.value.replace(/\r?\n/g, "\r\n"));
          $("#gm").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DANE.email)}&su=${a}&body=${b}`; $("#pp").href = `mailto:${DANE.email}?subject=${a}&body=${b}`; };
        tm.oninput = tr.oninput = adr; adr();
        $("#kp").onclick = async () => { const x = `${DANE.email}\n${tm.value}\n\n${tr.value}`; let ok = true;
          try { await navigator.clipboard.writeText(x); } catch { const v = tr.value; tr.value = x; tr.select(); ok = document.execCommand("copy"); tr.value = v; if (!ok) tr.select(); }
          $("#st").textContent = ok ? "Skopiowano. Wklej do swojej poczty." : "Nie udało się skopiować. Zaznacz tekst i naciśnij Ctrl+C."; };
      } };
  }
};

// strony startowe, każda w innej kolejności
const oferta = () => [...grupyKafle(), ["narzedzia.html", "narzedzia/cbnschnecke.png", "Narzędzia", "Ściernice i obciągacze, także do maszyn innych producentów.", "7 rodzajów"], ["modernizacja.html", "repower.jpg", "Modernizacja", "Remont generalny starszych maszyn pomiarowych.", "Repowered"]];
const START = {
  a: () => `<section class="a-top"><div class="in"><div><h1>Szlifierki i maszyny pomiarowe KAPP NILES</h1><p>ROTABO jest wyłącznym przedstawicielem KAPP NILES w Polsce. Dostarczamy zakładom maszyny do szlifowania i pomiaru uzębień oraz narzędzia do nich.</p><div class="linki"><a class="btn pelny" href="maszyny.html">Zobacz maszyny</a><a class="btn" href="o-firmie.html">Poznaj firmę</a></div></div><img src="${I}kng5p.png" alt="Szlifierka KNG 5P expert"></div></section>
    <div class="in">${osoba()}<h2>Co oferujemy</h2>${kafle(oferta(), "trzy")}</div>
    <section class="pas"><div class="in"><div><h2>Nie wiesz, która maszyna pasuje?</h2><p>Wybierz detal, który szlifujesz, a pokażemy odpowiednie modele.</p></div><a class="btn" href="dobor.html">Dobierz maszynę</a></div></section>
    <div class="in"><h2>Dla jakich branż</h2>${branze()}</div>`,
  b: () => `<section class="b-top"><div class="in"><div><p class="kto">${ROLA}</p><h1>Co chcesz zrobić?</h1><p>ROTABO dostarcza polskim zakładom maszyny i narzędzia do obróbki uzębień. Wybierz zadanie, a pokażemy, co do niego pasuje.</p><p>Wolisz porozmawiać? <br><b>${DANE.osoba}</b>, ${TEL}</p></div><div class="zadania">${[
      [doGrupy("obwiedniowe"), "kng350.png", "Szlifować małe i średnie koła w seriach", "Szlifierki obwiedniowe"], [doGrupy("ksztaltowe"), "kngmaster.png", "Szlifować małe serie albo bardzo duże koła", "Szlifierki kształtowe"],
      [doGrupy("specjalne"), "zpi.png", "Szlifować uzębienia wewnętrzne lub gwinty", "Maszyny specjalne"], [doGrupy("pomiar"), "knm4x.png", "Zmierzyć uzębienie", "Maszyny pomiarowe"],
      ["narzedzia.html", "narzedzia/cbnschnecke.png", "Kupić ściernice lub obciągacze", "Narzędzia"], ["modernizacja.html", "repower.jpg", "Odnowić starszą maszynę pomiarową", "Modernizacja"]
    ].map(([h, s, n, o]) => `<a href="${h}">${img(s)}<div><b>${n}</b><span>${o}</span></div></a>`).join("")}</div></div></section>
    <div class="in"><h2>Albo wybierz detal, który szlifujesz</h2>${detale()}<h2>Albo swoją branżę</h2>${branze()}</div>`,
  c: () => `<section class="c-top"><h1>Katalog maszyn i narzędzi KAPP NILES</h1><p>ROTABO, wyłączny przedstawiciel KAPP NILES w Polsce. ${DANE.osoba}, ${TEL}</p><label for="szukaj">Szukaj modelu, narzędzia lub detalu</label><input id="szukaj" type="search" placeholder="np. KNG 350, wirnik, ściernica"></section><p id="brak" hidden>Nic nie pasuje. <a href="kontakt.html">Zapytaj nas</a>, pomożemy dobrać maszynę.</p>
    ${[...GRUPY.map(g => [g.nazwa, doGrupy(g.id), g.ids.map(i => [doKarty(i), i + ".png", M[i].nazwa, M[i].opis, M[i].zakres, DETALE.filter(d => d.m.includes(i)).map(d => d.nazwa).join(" ")])]), ["Narzędzia", "narzedzia.html", NARZEDZIA.map(n => [doKarty(n.id), n.img, n.nazwa, n.krotko, n.rodzaj, ""])]]
      .map(([n, h, w]) => `<section class="tab"><h2><a href="${h}">${n}</a></h2>${w.map(([a, s, b, o, z, d]) => `<a href="${a}" data-s="${(b + " " + o + " " + z + " " + d + " " + n).toLowerCase()}">${img(s)}<b>${b}</b><span class="z">${z}</span><span>${o}</span></a>`).join("")}</section>`).join("")}`,
  d: () => `<section class="d-top"><h1>ROTABO, ${ROLA.toLowerCase().replace("kapp niles", "KAPP NILES").replace("polsce", "Polsce")}</h1><p>Maszyny i narzędzia do precyzyjnej obróbki uzębień. <a href="o-firmie.html">Więcej o firmie</a></p></section>
    <div class="drzwi">${[["maszyny.html", "kng350.png", "Szlifierki", "Do uzębień, profili i gwintów"], [doGrupy("pomiar"), "knm4x.png", "Maszyny pomiarowe", "Kontrola uzębień do 6000 mm średnicy"], ["narzedzia.html", "narzedzia/cbnschnecke.png", "Narzędzia", "Ściernice i obciągacze"], ["modernizacja.html", "repower.jpg", "Modernizacja", "Remont starszych maszyn pomiarowych"]].map(([h, s, n, o]) => `<a href="${h}">${img(s)}<div><b>${n}</b><span>${o}</span></div></a>`).join("")}</div>`
};

// menu: każdy układ ma swoje
const MENU = {
  a: [["maszyny", "Maszyny"], ["narzedzia", "Narzędzia"], ["technologia", "Technologia"], ["branze", "Branże"], ["o-firmie", "O firmie"], ["kontakt", "Kontakt"]],
  b: [["dobor", "Dobór maszyny"], ["maszyny", "Wszystkie maszyny"], ["narzedzia", "Narzędzia"], ["technologia", "Technologia"], ["o-firmie", "O firmie"], ["kontakt", "Kontakt"]],
  c: [["dobor", "Dobór maszyny"], ["technologia", "Technologia"], ["branze", "Branże"], ["o-firmie", "O firmie"], ["kontakt", "Kontakt"]],
  d: [["maszyny", "Maszyny"], ["narzedzia", "Narzędzia"], ["dobor", "Dobór maszyny"], ["technologia", "Technologia"], ["branze", "Branże"], ["o-firmie", "O firmie"], ["kontakt", "Kontakt"]]
};
const w = S === "index" ? null : STRONY[S]();
const dzialAkt = S === "karta" && w.sciezka ? w.sciezka[0][0] : S + ".html";
const akt = h => h === dzialAkt ? 'aria-current="page"' : "";
const menu = MENU[U].map(([s, n]) => `<a href="${s}.html" ${akt(s + ".html")}>${n}</a>`).join("");
const gAkt = P.get("g") || (S === "karta" && M[P.get("id")] ? GRUPY.find(g => g.ids.includes(P.get("id"))).id : "");
const drzewo = U !== "c" ? "" : `<aside id="bok"><nav aria-label="Katalog"><b>Maszyny</b>${GRUPY.map(g => `<a href="${doGrupy(g.id)}" ${g.id === gAkt ? 'aria-current="page"' : ""}>${g.nazwa}<i>${g.ids.length}</i></a>${g.id === gAkt ? `<div>${g.ids.map(i => `<a href="${doKarty(i)}" ${i === P.get("id") ? 'aria-current="page"' : ""}>${M[i].nazwa}</a>`).join("")}</div>` : ""}`).join("")}<b>Pozostałe</b><a href="narzedzia.html" ${akt("narzedzia.html")}>Narzędzia<i>${NARZEDZIA.length}</i></a><a href="modernizacja.html" ${akt("modernizacja.html")}>Modernizacja</a><div class="tylko-tel">${menu}</div></nav></aside>`;
const tresc = !w ? START[U]() : `<div class="in pod"><nav class="sciezka" aria-label="Ścieżka"><a href="index.html">Start</a>${(w.sciezka || []).map(([h, n]) => `<a href="${h}">${n}</a>`).join("")}<span>${w.t || w.h}</span></nav>${w.bezH ? "" : `<h1>${w.h}</h1><p class="wstep">${w.p}</p>`}${w.b}</div>`;
const inneUklady = ["a", "b", "c", "d"].map(x => `<a href="../${x}/${S}.html${location.search}" ${x === U ? 'aria-current="true"' : ""}>${x.toUpperCase()}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#tresc">Przejdź do treści</a>
  <header><div class="in"><a class="logo" href="index.html"><img src="${I}logo.png" alt="ROTABO, strona główna" width="763" height="185"></a><p class="rep">${ROLA}</p><button id="menu" aria-expanded="false" aria-controls="${U === "c" ? "bok" : "nav"}">Menu</button><nav id="nav" aria-label="Główna">${menu}</nav><span class="tel">${TEL}</span></div></header>
  <div class="rama">${drzewo}<main id="tresc">${tresc}</main></div>
  <footer><div class="in"><div><b>${DANE.firma}</b><span>${ROLA}</span><span>NIP ${DANE.nip}</span></div><div><b>${DANE.osoba}</b>${TEL}<a href="mailto:${DANE.email}">${DANE.email}</a></div><nav aria-label="Stopka">${[["maszyny", "Maszyny"], ["narzedzia", "Narzędzia"], ["modernizacja", "Modernizacja"], ["dobor", "Dobór maszyny"], ["technologia", "Technologia"], ["branze", "Branże"], ["o-firmie", "O firmie"], ["kontakt", "Kontakt"]].map(([s, n]) => `<a href="${s}.html">${n}</a>`).join("")}</nav><p>Zdjęcia i dane techniczne: KAPP NILES. Dane mogą się zmienić, aktualne podamy w ofercie.</p></div></footer>
  <div class="wybor"><span>Układ</span>${inneUklady}<a href="../index.html">Porównaj</a></div>`);
if (w && w.t) document.title = w.t + " – ROTABO";
if (w && w.po) w.po();
$("#menu").onclick = e => { const x = $(U === "c" ? "#bok" : "#nav").classList.toggle("on"); e.target.setAttribute("aria-expanded", x); };
document.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { $("#duze").src = I + b.dataset.z; document.querySelectorAll("[data-z]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
const sz = $("#szukaj");
if (sz) sz.oninput = () => { const q = sz.value.trim().toLowerCase().split(/\s+/); let n = 0;
  document.querySelectorAll(".tab").forEach(t => { let k = 0; t.querySelectorAll("[data-s]").forEach(a => { const ok = q.every(x => a.dataset.s.includes(x)); a.hidden = !ok; k += ok; }); t.hidden = !k; n += k; });
  $("#brak").hidden = n > 0; };
}
