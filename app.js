{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const M = Object.fromEntries(MASZYNY.map(m => [m.id, m]));
const ruch = () => matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth";

// dane firmy
$$("[data-t]").forEach(e => e.textContent = DANE[e.dataset.t]);
$$("[data-tel]").forEach(e => { e.textContent = DANE.telefon; e.href = "tel:+48" + DANE.telefon.replace(/\D/g, ""); });
$("[data-email]").textContent = DANE.email; $("[data-email]").href = "mailto:" + DANE.email;
$$("[data-logo]").forEach(e => { if (DANE.logo) e.innerHTML = `<img src="${DANE.logo}" alt="${DANE.firma}">`; else e.textContent = DANE.firma; });

// Zapytanie. Sam odnośnik mailto nic nie robi na komputerze bez programu pocztowego,
// dlatego okno daje też Gmaila i kopiowanie.
const pyt = $("#pytanie"), tresc = $("#p-tekst");
let temat = "";
const adresy = () => {
  const t = encodeURIComponent(temat), b = encodeURIComponent(tresc.value.replace(/\r?\n/g, "\r\n"));
  $("#p-gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DANE.email)}&su=${t}&body=${b}`;
  $("#p-poczta").href = `mailto:${DANE.email}?subject=${t}&body=${b}`;
};
const zapytaj = o => {
  temat = "Zapytanie" + (o ? ": " + o : " ze strony " + DANE.firma);
  $("#p-n").textContent = temat; $("#p-stan").textContent = "";
  tresc.value = `Dzień dobry,\n\nproszę o ${o ? "informacje i ofertę: " + o : "kontakt w sprawie: "}.\n\nFirma:\nImię i nazwisko:\nTelefon:`;
  adresy(); pyt.showModal(); pyt.scrollTop = 0;
};
tresc.oninput = adresy;
$("#p-kopiuj").onclick = async () => {
  const tekst = `${DANE.email}\n${temat}\n\n${tresc.value}`;
  let ok = true;
  try { await navigator.clipboard.writeText(tekst); }
  catch {
    // starsza metoda, gdy przeglądarka blokuje schowek
    const moja = tresc.value;
    tresc.value = tekst; tresc.select(); ok = document.execCommand("copy");
    tresc.value = moja; if (!ok) tresc.select();
  }
  $("#p-stan").textContent = ok ? "Skopiowano. Wklej do swojej poczty." : "Nie udało się skopiować. Wiadomość jest zaznaczona, naciśnij Ctrl+C.";
};
$("#p-zamknij").onclick = () => pyt.close();
pyt.onclick = e => { if (e.target === pyt) pyt.close(); };
document.addEventListener("click", e => { const b = e.target.closest("[data-mail]"); if (b) { e.preventDefault(); zapytaj(b.dataset.mail); } });

// menuconst nav = $("#nav"), menu = $("#menu");
const otworz = x => { nav.classList.toggle("on", x); menu.setAttribute("aria-expanded", x); };
menu.onclick = () => otworz(!nav.classList.contains("on"));
nav.onclick = () => otworz(false);

// slajdy
const SLAJDY = [
  ["kng5p", "KNG 5P expert", "Nowa szlifierka kształtowa do uzębień"],
  ["knm2x", "KNM 2X", "Pomiar małych kół, wałków i narzędzi"],
  ["kng350", "KNG 350 flex", "Od prototypu po produkcję wielkoseryjną"],
  ["zp", "Seria ZP", "Szlifowanie kół do 8 metrów średnicy"]
];
const sl = $("#slides");
sl.innerHTML = SLAJDY.map(([id, n, o], i) => `<div class="slide"><div class="in"><div class="box"><h2>${n}</h2><p>${o}</p><button class="btn" data-k="${id}">Poznaj maszynę</button></div><img src="img/${id}.png" alt="${n}" ${i ? 'loading="lazy"' : ""}></div></div>`).join("");
$("#dots").innerHTML = SLAJDY.map((s, i) => `<button aria-label="Slajd ${i + 1}: ${s[1]}" aria-current="${!i}"></button>`).join("");
let nr = 0;
const slajd = i => sl.scrollTo({ left: ((i + SLAJDY.length) % SLAJDY.length) * sl.clientWidth, behavior: ruch() });
$("#prev").onclick = () => slajd(nr - 1); $("#next").onclick = () => slajd(nr + 1);
$$("#dots button").forEach((b, i) => b.onclick = () => slajd(i));
sl.onkeydown = e => { if (e.key === "ArrowRight") { e.preventDefault(); slajd(nr + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); slajd(nr - 1); } };
sl.addEventListener("scroll", () => { nr = Math.round(sl.scrollLeft / sl.clientWidth); $$("#dots button").forEach((b, i) => b.setAttribute("aria-current", i === nr)); }, { passive: true });

// dobór: detal -> maszyny
const parts = $("#parts");
parts.innerHTML = DETALE.map((d, i) => `<button data-i="${i}"><img src="img/detale/${d.img}.png" alt=""><b>${d.nazwa}</b><span>${d.uzycie}</span></button>`).join("");
const pokaz = (i, j = 0) => {
  const d = DETALE[i], m = M[d.m[j]];
  [...parts.children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  $("#wynik").innerHTML = `<div class="foto"><img src="img/${m.id}.png" alt="${m.nazwa}"></div>
    <div><h3>${m.nazwa}</h3><p>${m.opis}</p><ul><li>${m.zakres}</li>${m.cechy.map(c => `<li>${c}</li>`).join("")}</ul><button class="btn" data-k="${m.id}">Dane techniczne</button></div>
    ${d.m.length > 1 ? `<div class="inne" role="group" aria-label="Pasujące maszyny">${d.m.map((x, n) => `<button data-j="${n}" aria-pressed="${n === j}">${M[x].nazwa}</button>`).join("")}</div>` : ""}`;
  $$("#wynik [data-j]").forEach(b => b.onclick = () => { const n = +b.dataset.j; pokaz(i, n); $(`#wynik [data-j="${n}"]`).focus({ preventScroll: true }); });
};
parts.onclick = e => { const b = e.target.closest("button"); if (b) pokaz(+b.dataset.i); };
$("#pl").onclick = () => parts.scrollBy({ left: -parts.clientWidth * .8, behavior: ruch() });
$("#pr").onclick = () => parts.scrollBy({ left: parts.clientWidth * .8, behavior: ruch() });
pokaz(0);
const pokazDetal = img => {
  const i = DETALE.findIndex(d => d.img === img); pokaz(i);
  const p = parts.children[i]; parts.scrollTo({ left: p.offsetLeft - parts.offsetLeft - 60 });
  $("#dobor").scrollIntoView({ behavior: ruch() });
};
$("#branze").innerHTML = BRANZE.map(b => `<button data-k="${b.id}"><img src="img/${b.img}" alt="" loading="lazy"><b>${b.nazwa}</b></button>`).join("");
// katalog
const filtr = $("#filtr");
filtr.innerHTML = GRUPY.map(g => `<button data-g="${g.id}">${g.nazwa}</button>`).join("") + `<button data-g="">Wszystkie</button>`;
const lista = g => {
  $$("#filtr button").forEach(b => b.setAttribute("aria-pressed", b.dataset.g === g));
  $("#lista").innerHTML = GRUPY.filter(x => !g || x.id === g).flatMap(x => x.ids).map(id => M[id]).map(m => `<button data-k="${m.id}"><img src="img/${m.id}.png" alt="" loading="lazy"><div><b>${m.nazwa}</b><span class="z">${m.zakres}</span><span>${m.opis}</span></div></button>`).join("");
};
filtr.onclick = e => { const b = e.target.closest("button"); if (b) lista(b.dataset.g); };
lista("obwiedniowe");
window.pokazGrupe = g => { lista(g); $("#maszyny").scrollIntoView({ behavior: ruch() }); };
$$("[data-f]").forEach(b => b.onclick = () => pokazGrupe(b.dataset.f));

// narzędzia, technologia, rozwiązania cyfrowe
$("#tools").innerHTML = NARZEDZIA.map(n => `<button data-k="${n.id}"><img src="img/${n.img}" alt="" loading="lazy"><b>${n.nazwa}</b><span>${n.krotko}</span><i>Zobacz opis</i></button>`).join("");
$("#tech").innerHTML = TECHNOLOGIE.map(n => `<button data-k="${n.id}"><img src="img/${n.img}" alt="" loading="lazy"><b>${n.nazwa}</b><span>${n.krotko}</span></button>`).join("");
$("#cyf").innerHTML = CYFROWE.map(n => `<button data-k="${n.id}"><b>${n.nazwa}</b><span>${n.krotko}</span></button>`).join("");

// Karta produktu. Każda ma własny adres (#/id), więc działa przycisk Wstecz i można wysłać link.
const KARTY = {};
MASZYNY.forEach(m => KARTY[m.id] = { ...m, zdj: [`${m.id}.png`, ...m.foto.map(f => f + ".jpg")], sekcje: [["Cechy", m.cechy]], pytanie: "Zapytaj o tę maszynę" });
NARZEDZIA.forEach(n => KARTY[n.id] = { ...n, pytanie: "Zapytaj o to narzędzie" });
[...TECHNOLOGIE, ...CYFROWE, ...BRANZE].forEach(n => KARTY[n.id] = { ...n, pytanie: "Zapytaj o szczegóły" });

const dlg = $("#karta");
const otworzKarte = k => {
  const zd = (z, i) => `<button data-z="${z}" aria-label="Zdjęcie ${i + 1}" aria-pressed="${!i}"><img src="img/${z}" alt=""></button>`;
  $("#k-body").innerHTML = `<div class="k"><div class="foto"><img id="k-foto" src="img/${k.zdj[0]}" alt="${k.nazwa}">${k.zdj.length > 1 ? `<div class="min">${k.zdj.map(zd).join("")}</div>` : ""}</div>
    <div class="opis"><h2 id="k-n">${k.nazwa}</h2><p>${k.opis}</p>
    ${k.dane ? `<dl>${k.dane.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join("")}</dl>` : ""}
    ${k.sekcje.map(([n, p]) => `<h3>${n}</h3><ul>${p.map(c => `<li>${c}</li>`).join("")}</ul>`).join("")}
    ${k.maszyny ? `<h3>Maszyny</h3><div class="linki">${k.maszyny.map(x => `<button data-k="${x}">${M[x].nazwa}</button>`).join("")}</div>` : ""}
    ${k.grupy ? `<h3>Pasujące maszyny</h3><div class="linki">${k.grupy.map(x => `<button data-grupa="${x}">${GRUPY.find(g => g.id === x).nazwa}</button>`).join("")}</div>` : ""}
    ${k.detal ? `<div class="linki"><button data-detal="${k.detal}">Dobierz maszynę do detalu</button></div>` : ""}
    <button class="btn" data-mail="${k.nazwa}">${k.pytanie}</button><p class="adr">${DANE.email}, tel. ${DANE.telefon}</p></div></div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
};
const zAdresu = () => {
  const k = location.hash.startsWith("#/") && KARTY[location.hash.slice(2)];
  if (k) otworzKarte(k); else if (dlg.open) dlg.close();
};
const ile = () => (history.state && history.state.karta) || 0;
const zamknij = () => { if (ile()) history.go(-ile()); else { history.replaceState(null, "", location.pathname); dlg.close(); } };
// zamyka kartę i przechodzi do miejsca na stronie
const idz = f => { history.replaceState(null, "", location.pathname); dlg.close(); f(); };
addEventListener("popstate", () => { if (pyt.open) pyt.close(); zAdresu(); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-k],[data-z],[data-grupa],[data-detal]"); if (!b) return;
  const d = b.dataset;
  if (d.k) { history.pushState({ karta: ile() + 1 }, "", "#/" + d.k); zAdresu(); }
  else if (d.z) { $("#k-foto").src = "img/" + d.z; $$("[data-z]").forEach(x => x.setAttribute("aria-pressed", x === b)); }
  else if (d.grupa) idz(() => pokazGrupe(d.grupa));
  else idz(() => pokazDetal(d.detal));
});
$("#zamknij").onclick = zamknij;
dlg.onclick = e => { if (e.target === dlg) zamknij(); };
dlg.oncancel = e => { e.preventDefault(); zamknij(); };
zAdresu();
}