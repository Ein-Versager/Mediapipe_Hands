const teksty = {
    pl: {
    title: "Kamień papier nożyce",
    intro: "Pokaż kamień, papier lub nożyce ręką, zanim licznik się skończy :p",
    start: "Zacząć?", next: "Następna runda", reset: "Reset",
    countdown: "Gra zaczyna się za...",
    score: "Wynik: Ty {ty} - {komp} Komputer",
    round: "Ty: {ty} | Komputer: {komp} | wygrana: {wynik}",
    noGesture: "Nie wykryto gestu (komputer: {komp}).",
    kamien: "kamień", papier: "papier", "nożyce": "nożyce",
    remis: "remis", gracz: "ty", komputer: "komputer",
    "pokaż gest!": "pokaż gest!",
  },

  en:{
    title: "Rock paper scissors",
    intro: "Show rock, paper or scissors with your hand before the countdown ends :p",
    start: "Start?", next: "Next round", reset: "Reset",
    countdown: "The game starts in...",
    score: "Score: You {ty} - {komp} Computer",
    round: "You: {ty} | Computer: {komp} | winner: {wynik}",
    noGesture: "No gesture detected (computer: {komp}).",
    kamien: "rock", papier: "paper", "nożyce": "scissors",
    remis: "draw", gracz: "you", komputer: "computer",
    "pokaż gest!": "show a gesture!",
  },

  ru: {
    title: "Камень, ножницы, бумага",
    intro: "Покажи камень, ножницы или бумагу, пока не вышел таймер :p",
    start: "Начать?", next: "Следующий раунд", reset: "Сброс",
    countdown: "Игра начнётся через...",
    score: "Счёт: ты {ty} - {komp} компьютер",
    round: "Ты: {ty} | компьютер: {komp} | победитель: {wynik}",
    noGesture: "Жест не распознан (компьютер: {komp}).",
    kamien: "камень", papier: "бумага", "nożyce": "ножницы",
    remis: "ничья", gracz: "ты", komputer: "компьютер",
    "pokaż gest!": "покажи жест!",
  },

  de: {
    title: "Schere, Stein, Papier",
    intro: "Zeig Stein, Papier oder Schere, bevor der Countdown abläuft :p",
    start: "Starten?", next: "Nächste Runde", reset: "Zurücksetzen",
    countdown: "Das Spiel beginnt in...",
    score: "Punktestand: Du {ty} - {komp} Computer",
    round: "Du: {ty} | Computer: {komp} | Gewinner: {wynik}",
    noGesture: "Keine Geste erkannt (Computer: {komp}).",
    kamien: "Stein", papier: "Papier", "nożyce": "Schere",
    remis: "Unentschieden", gracz: "Du", komputer: "Computer",
    "pokaż gest!": "Zeig eine Geste!",
  },

};

const wybor = document.getElementById("jezyk");

export function t(nazwa) {
  return teksty[wybor.value][nazwa];
}

export function przetlumacz(){
    for(const element of document.querySelectorAll("[data-i18n]")){
        element.textContent = t(element.dataset.i18n);
    }
}

wybor.addEventListener("change", przetlumacz);
przetlumacz();