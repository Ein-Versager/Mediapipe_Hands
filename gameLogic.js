import{
  pobierzOstatniGest
} from "./connection.js";

import{
  t, przetlumacz
} from "./i18n.js";

const guzik = document.getElementById("guzik");
const info = document.getElementById("info");
const licznik = document.getElementById("licznik");
const tekst = document.getElementById("tekst");

const punktyEl = document.createElement("p");
document.getElementById("tekst").parentElement.prepend(punktyEl);

let wynikGracza = 0;
let wynikKomputera = 0;
const opcje = ["kamien", "papier", "nożyce"];
let komunikat = () => t("intro");

function pokazTeksty() {
  info.textContent = komunikat();
  punktyEl.textContent = t("score")
    .replace("{ty}", wynikGracza)
    .replace("{komp}", wynikKomputera);
}

function ktoWygral(gracz, komp){
  if(gracz == komp){ 
    return "remis";
  }

  if((gracz == "kamien" && komp == "nożyce") || (gracz == "papier" && komp == "kamien") || (gracz == "nożyce" && komp == "papier")){
  return "gracz";
  }
  
  else{
  return "komputer";
  }
}

function czekaj(ms){
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function zagrajRunde() {
  guzik.disabled = true;
  komunikat = () => t("countdown");
  pokazTeksty();

  for (let i = 3; i >= 1; i--) {
    licznik.textContent = String(i);
    await czekaj(1000);
  }
  
  licznik.textContent = "0";
  const gestGracza = pobierzOstatniGest();
  const gestKomputera = opcje[Math.floor(Math.random() * opcje.length)];

  if(!gestGracza){
    komunikat = () => t("noGesture").replace("{komp}", t(gestKomputera));
  } else {
    const rezultat = ktoWygral(gestGracza, gestKomputera);
    if (rezultat == "gracz") wynikGracza++;
    if (rezultat == "komputer") wynikKomputera++;

    komunikat = () => t("round")
      .replace("{ty}", t(gestGracza))
      .replace("{komp}", t(gestKomputera))
      .replace("{wynik}", t(rezultat));
  }
  tekst.innerHTML = `<button id="guzik-dalej" data-i18n="next"></button><button id="guzik-reset" data-i18n="reset"></button>`;
  przetlumacz();
  pokazTeksty();
  document.getElementById("guzik-dalej").onclick = zagrajRunde;
  document.getElementById("guzik-reset").onclick = () => {
    wynikGracza = 0;
    wynikKomputera = 0;
    komunikat = () => t("intro");
    licznik.textContent = "";
    tekst.innerHTML = `<button id="guzik" data-i18n="start"></button>`;
    przetlumacz();
    pokazTeksty();
    document.getElementById("guzik").onclick = zagrajRunde;
  };
}

document.getElementById("jezyk").addEventListener("change", pokazTeksty);
pokazTeksty();
guzik.onclick = zagrajRunde;
