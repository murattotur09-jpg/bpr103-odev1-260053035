import { temaOku, temaKaydet, sepetOku } from "./depolama.js";

export function sepetSayaciniGuncelle() {
    const sayacEl = document.getElementById("sepet-sayac");
    if (!sayacEl) return;

    const sepet = sepetOku();
    let toplamAdet = 0;
    for (const urun of sepet) {
        toplamAdet += urun.adet;
    }
    sayacEl.textContent = toplamAdet;
}

export function ortakIslemleriBaslat() {
    console.log("BPR103 Ödev 1 | Murat Totur | 260053035");

    const temaButonu = document.getElementById("tema-butonu");
    const menuButonu = document.getElementById("menu-butonu");
    const gezinme = document.getElementById("ana-gezinme");

    const kayitliTema = temaOku();
    if (kayitliTema === "koyu") {
        document.body.classList.add("koyu");
        if (temaButonu) temaButonu.textContent = "Açık tema";
    } else {
        if (temaButonu) temaButonu.textContent = "Koyu tema";
    }

    if (temaButonu) {
        temaButonu.addEventListener("click", () => {
            document.body.classList.toggle("koyu");
            const koyuMu = document.body.classList.contains("koyu");
            temaButonu.textContent = koyuMu ? "Açık tema" : "Koyu tema";
            temaKaydet(koyuMu ? "koyu" : "acik");
        });
    }

    if (menuButonu && gezinme) {
        menuButonu.addEventListener("click", () => {
            gezinme.classList.toggle("acik");
            const acikMi = gezinme.classList.contains("acik");
            menuButonu.setAttribute("aria-expanded", String(acikMi));
        });
    }

    sepetSayaciniGuncelle();
}
