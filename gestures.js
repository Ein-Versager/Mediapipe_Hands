export function rozpoznajGest(punkty) {
    const wymaganePunkty = [3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20];
    if (!Array.isArray(punkty) || punkty.length < 21
        || !wymaganePunkty.every((indeks) => punkty[indeks]
            && Number.isFinite(punkty[indeks].x)
            && Number.isFinite(punkty[indeks].y))) {
        throw new TypeError("Nieprawidlowe punkty dloni.");
    }

    const palceOtwarte = [
        punkty[8].y < punkty[6].y,
        punkty[12].y < punkty[10].y,
        punkty[16].y < punkty[14].y,
        punkty[20].y < punkty[18].y
    ];
    const kciukOtwarty = Math.hypot(punkty[4].x - punkty[5].x, punkty[4].y - punkty[5].y)
        > Math.hypot(punkty[3].x - punkty[5].x, punkty[3].y - punkty[5].y);

    if (kciukOtwarty && palceOtwarte.every(Boolean)) {
        return "papier";
    }

    if (!kciukOtwarty && palceOtwarte.every((otwarty) => !otwarty)) {
        return "kamien";
    }

    if (!kciukOtwarty && palceOtwarte[0] && palceOtwarte[1]
        && !palceOtwarte[2] && !palceOtwarte[3]) {
        return "nożyce";
    }

    return null;
}