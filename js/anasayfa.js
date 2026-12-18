import { ortakIslemleriBaslat } from "./ortak.js";
import { menu } from "./menuVerisi.js";

ortakIslemleriBaslat();

// Açık mıyız? rozeti
const ACILIS_SAATI = 8;
const KAPANIS_SAATI = 23;
const rozetEl = document.getElementById("acik-rozet");

if (rozetEl) {
    const suAnkiSaat = new Date().getHours();
    if (suAnkiSaat >= ACILIS_SAATI && suAnkiSaat < KAPANIS_SAATI) {
        rozetEl.textContent = "Şu an açığız";
        rozetEl.classList.add("rozet-acik");
    } else {
        const acilisMetni = String(ACILIS_SAATI).padStart(2, "0");
        rozetEl.textContent = `Şu an kapalıyız · ${acilisMetni}.00'de açılıyoruz`;
        rozetEl.classList.add("rozet-kapali");
    }
}

// Günün önerisi
const oneriAlani = document.getElementById("gunun-onerisi-alani");
const baskaOnerButon = document.getElementById("baska-oner-buton");
let sonOneriId = null;

function rastgeleOneriSec() {
    let secilen;
    do {
        const rastgeleIndeks = Math.floor(Math.random() * menu.length);
        secilen = menu[rastgeleIndeks];
    } while (secilen.id === sonOneriId && menu.length > 1);

    sonOneriId = secilen.id;
    oneriAlani.textContent = "";

    const kart = document.createElement("article");
    kart.classList.add("urun-karti");

    const img = document.createElement("img");
    img.src = secilen.gorsel;
    img.alt = secilen.ad;
    img.classList.add("urun-gorsel");

    const govde = document.createElement("div");
    govde.classList.add("urun-govde");

    const baslik = document.createElement("h3");
    baslik.textContent = secilen.ad;

    const aciklama = document.createElement("p");
    aciklama.classList.add("urun-aciklama");
    aciklama.textContent = secilen.aciklama;

    const fiyat = document.createElement("span");
    fiyat.classList.add("urun-fiyat");
    fiyat.textContent = `${secilen.fiyat} TL`;

    govde.append(baslik, aciklama, fiyat);
    kart.append(img, govde);
    oneriAlani.append(kart);
}

if (oneriAlani) {
    rastgeleOneriSec();
}

if (baskaOnerButon) {
    baskaOnerButon.addEventListener("click", rastgeleOneriSec);
}

// Öne çıkanlar (yeni: true olanlar)
const oneCikanlarEl = document.getElementById("one-cikanlar-listesi");
if (oneCikanlarEl) {
    const yeniUrunler = menu.filter((urun) => urun.yeni === true);
    for (const urun of yeniUrunler) {
        const kart = document.createElement("article");
        kart.classList.add("urun-karti");

        const yeniEtiket = document.createElement("span");
        yeniEtiket.classList.add("etiket-yeni");
        yeniEtiket.textContent = "Yeni";

        const img = document.createElement("img");
        img.src = urun.gorsel;
        img.alt = urun.ad;
        img.classList.add("urun-gorsel");

        const govde = document.createElement("div");
        govde.classList.add("urun-govde");

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const fiyat = document.createElement("span");
        fiyat.classList.add("urun-fiyat");
        fiyat.textContent = `${urun.fiyat} TL`;

        govde.append(baslik, fiyat);
        kart.append(yeniEtiket, img, govde);
        oneCikanlarEl.append(kart);
    }
}
