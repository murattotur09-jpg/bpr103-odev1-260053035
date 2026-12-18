import { ortakIslemleriBaslat, sepetSayaciniGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar } from "./sepet.js";
import { sepetOku, sepetKaydet, kategoriOku, kategoriKaydet } from "./depolama.js";
import { urunKartlariniCiz, ozetSatiriniCiz, sepetiCiz } from "./menuEkrani.js";

ortakIslemleriBaslat();

const kategoriButonlariKapsayici = document.getElementById("kategori-butonlari");
const vejetaryenButonu = document.getElementById("vejetaryen-butonu");
const aramaGirdisi = document.getElementById("menu-arama");
const ozetSatiri = document.getElementById("ozet-satiri");
const urunListesiEl = document.getElementById("urun-listesi");
const sepetIcerikEl = document.getElementById("sepet-icerik");
const sepetOzetEl = document.getElementById("sepet-ozet");
const sepetUyariEl = document.getElementById("sepet-uyari");
const sepetiBosaltButonu = document.getElementById("sepeti-bosalt-butonu");

let seciliKategori = kategoriOku();
let sadeceVejetaryen = false;
let aramaMetni = "";
let sepet = sepetOku();

function filtreliUrunleriGetir() {
    const aranan = aramaMetni.trim().toLocaleLowerCase("tr");
    return menu.filter((urun) => {
        const kategoriUygun = seciliKategori === "tumu" || urun.kategori === seciliKategori;
        const vejetaryenUygun = !sadeceVejetaryen || urun.vejetaryen === true;
        const aramaUygun =
            aranan === "" ||
            urun.ad.toLocaleLowerCase("tr").includes(aranan) ||
            urun.aciklama.toLocaleLowerCase("tr").includes(aranan);
        return kategoriUygun && vejetaryenUygun && aramaUygun;
    });
}

function ekraniGuncelle() {
    const suzulen = filtreliUrunleriGetir();
    urunKartlariniCiz(urunListesiEl, suzulen);
    ozetSatiriniCiz(ozetSatiri, suzulen);
}

function sepetDurumunuGuncelle(yeniSepet, limitUyarisi = false) {
    sepet = yeniSepet;
    sepetKaydet(sepet);
    sepetiCiz(sepetIcerikEl, sepetOzetEl, sepet, menu);
    sepetSayaciniGuncelle();
    sepetUyariEl.textContent = limitUyarisi ? "Bir üründen en fazla 10 adet ekleyebilirsiniz." : "";
}

function kategoriButonSiniflariniGuncelle() {
    const butonlar = kategoriButonlariKapsayici.querySelectorAll(".filtre-butonu");
    for (const btn of butonlar) {
        if (btn.dataset.kategori === seciliKategori) {
            btn.classList.add("secili");
        } else {
            btn.classList.remove("secili");
        }
    }
}

kategoriButonlariKapsayici.addEventListener("click", (e) => {
    const buton = e.target.closest(".filtre-butonu");
    if (!buton) return;

    seciliKategori = buton.dataset.kategori;
    kategoriKaydet(seciliKategori);
    kategoriButonSiniflariniGuncelle();
    ekraniGuncelle();
});

vejetaryenButonu.addEventListener("click", () => {
    sadeceVejetaryen = !sadeceVejetaryen;
    vejetaryenButonu.classList.toggle("secili", sadeceVejetaryen);
    ekraniGuncelle();
});

aramaGirdisi.addEventListener("input", () => {
    aramaMetni = aramaGirdisi.value;
    ekraniGuncelle();
});

urunListesiEl.addEventListener("click", (e) => {
    const buton = e.target.closest("button[data-id]");
    if (!buton) return;

    const urunId = Number(buton.dataset.id);
    const yeniSepet = sepeteEkle(sepet, urunId);
    const limitAsildi = yeniSepet === sepet;
    sepetDurumunuGuncelle(yeniSepet, limitAsildi);
});

sepetIcerikEl.addEventListener("click", (e) => {
    const buton = e.target.closest("button[data-islem]");
    if (!buton) return;

    const urunId = Number(buton.dataset.id);
    const islem = buton.dataset.islem;

    if (islem === "artir") {
        const yeniSepet = adetArtir(sepet, urunId);
        const limitAsildi = yeniSepet === sepet;
        sepetDurumunuGuncelle(yeniSepet, limitAsildi);
    } else if (islem === "azalt") {
        const yeniSepet = adetAzalt(sepet, urunId);
        sepetDurumunuGuncelle(yeniSepet, false);
    } else if (islem === "cikar") {
        const yeniSepet = urunuCikar(sepet, urunId);
        sepetDurumunuGuncelle(yeniSepet, false);
    }
});

sepetiBosaltButonu.addEventListener("click", () => {
    sepetDurumunuGuncelle([], false);
});

// İlk açılış
kategoriButonSiniflariniGuncelle();
ekraniGuncelle();
sepetiCiz(sepetIcerikEl, sepetOzetEl, sepet, menu);
