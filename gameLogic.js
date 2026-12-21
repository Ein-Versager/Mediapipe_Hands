import { pobierzOstatniGest } from "./connection.js";

const guzik = document.getElementById("guzik");
const info = document.getElementById("info");
const licznik = document.getElementById("licznik");
const tekst = document.getElementById("tekst");

const punktyEl = document.createElement("p");
document.getElementById("tekst").parentElement.prepend(punktyEl);

let wynikGracza = 0;
let wynikKomputera = 0;
const opcje = ["kamien", "papier", "nożyce"];

function renderWynik() {
  punktyEl.textContent = `Wynik: Ty ${wynikGracza} — ${wynikKomputera} Komputer`;
}

function ktoWygral(gracz, komp) {
  if (gracz === komp) return "remis";
  if (
    (gracz === "kamien" && komp === "nożyce") ||
    (gracz === "papier" && komp === "kamien") ||
    (gracz === "nożyce" && komp === "papier")
  ) {
    return "gracz";
  }
  return "komputer";
}

function czekaj(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function zagrajRunde() {
  guzik.disabled = true;
  info.textContent = "Gra zaczyna się za...";

  for (let i = 3; i >= 1; i--) {
    licznik.textContent = String(i);
    await czekaj(1000);
  }
  licznik.textContent = "0";

  const gestGracza = pobierzOstatniGest();
  const gestKomputera = opcje[Math.floor(Math.random() * opcje.length)];

  if (!gestGracza) {
    info.textContent = `Nie wykryto gestu (komputer: ${gestKomputera}).`;
  } else {
    const rezultat = ktoWygral(gestGracza, gestKomputera);
    if (rezultat === "gracz") wynikGracza++;
    if (rezultat === "komputer") wynikKomputera++;

    info.textContent = `Ty: ${gestGracza} | Komputer: ${gestKomputera} → ${rezultat}`;
  }

  renderWynik();
  tekst.innerHTML = `<button id="guzik-dalej">Następna runda</button><button id="guzik-reset">Reset</button>`;
  document.getElementById("guzik-dalej").onclick = zagrajRunde;
  document.getElementById("guzik-reset").onclick = () => {
    wynikGracza = 0;
    wynikKomputera = 0;
    renderWynik();
    info.textContent = "Pokaż kamień, papier lub nożyce ręką, zanim licznik się skończy :p";
    licznik.textContent = "";
    tekst.innerHTML = `<button id="guzik">Zacząć?</button>`;
    document.getElementById("guzik").onclick = zagrajRunde;
  };
}

renderWynik();
guzik.onclick = zagrajRunde;