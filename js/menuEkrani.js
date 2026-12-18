import { sepetToplami } from "./sepet.js";

export function urunKartlariniCiz(kapsayici, urunler) {
    kapsayici.textContent = "";

    if (urunler.length === 0) {
        const bosMesaj = document.createElement("p");
        bosMesaj.classList.add("bos-durum");
        bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
        kapsayici.append(bosMesaj);
        return;
    }

    for (const urun of urunler) {
        const kart = document.createElement("article");
        kart.classList.add("urun-karti");

        if (urun.yeni) {
            const yeniEtiket = document.createElement("span");
            yeniEtiket.classList.add("etiket-yeni");
            yeniEtiket.textContent = "Yeni";
            kart.append(yeniEtiket);
        }

        const img = document.createElement("img");
        img.src = urun.gorsel;
        img.alt = urun.ad;
        img.classList.add("urun-gorsel");

        const govde = document.createElement("div");
        govde.classList.add("urun-govde");

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const aciklama = document.createElement("p");
        aciklama.classList.add("urun-aciklama");
        aciklama.textContent = urun.aciklama;

        govde.append(baslik, aciklama);

        if (urun.vejetaryen) {
            const vejEtiket = document.createElement("span");
            vejEtiket.classList.add("etiket-vejetaryen");
            vejEtiket.textContent = "Vejetaryen";
            govde.append(vejEtiket);
        }

        const altSatir = document.createElement("div");
        altSatir.classList.add("urun-alt");

        const fiyat = document.createElement("span");
        fiyat.classList.add("urun-fiyat");
        fiyat.textContent = `${urun.fiyat} TL`;

        const ekleButon = document.createElement("button");
        ekleButon.type = "button";
        ekleButon.classList.add("buton", "birincil-buton");
        ekleButon.textContent = "Sepete ekle";
        ekleButon.dataset.id = String(urun.id);

        altSatir.append(fiyat, ekleButon);
        govde.append(altSatir);
        kart.append(img, govde);
        kapsayici.append(kart);
    }
}

export function ozetSatiriniCiz(ozetEl, urunler) {
    if (urunler.length === 0) {
        ozetEl.textContent = "0 ürün gösteriliyor";
        return;
    }

    let enUygun = urunler[0];
    for (let i = 1; i < urunler.length; i++) {
        if (urunler[i].fiyat < enUygun.fiyat) {
            enUygun = urunler[i];
        }
    }

    ozetEl.textContent = `${urunler.length} ürün gösteriliyor · En uygun: ${enUygun.ad} (${enUygun.fiyat} TL)`;
}

export function sepetiCiz(sepetIcerikEl, sepetOzetEl, sepet, menuListesi) {
    sepetIcerikEl.textContent = "";

    if (sepet.length === 0) {
        const bos = document.createElement("p");
        bos.textContent = "Sepetiniz boş.";
        sepetIcerikEl.append(bos);
        sepetOzetEl.textContent = "Toplam: 0 ürün · 0 TL";
        return;
    }

    for (const oge of sepet) {
        const urun = menuListesi.find((m) => m.id === oge.id);
        if (!urun) continue;

        const satir = document.createElement("div");
        satir.classList.add("sepet-satiri");

        const ust = document.createElement("div");
        ust.classList.add("sepet-satir-ust");

        const adSpan = document.createElement("span");
        adSpan.textContent = urun.ad;

        const satirToplam = document.createElement("span");
        satirToplam.textContent = `${urun.fiyat * oge.adet} TL`;

        ust.append(adSpan, satirToplam);

        const kontroller = document.createElement("div");
        kontroller.classList.add("sepet-satir-kontroller");

        const adetGrup = document.createElement("div");
        adetGrup.classList.add("adet-kontroller");

        const azaltBtn = document.createElement("button");
        azaltBtn.type = "button";
        azaltBtn.classList.add("kucuk-buton");
        azaltBtn.textContent = "−";
        azaltBtn.dataset.islem = "azalt";
        azaltBtn.dataset.id = String(urun.id);

        const adetSpan = document.createElement("span");
        adetSpan.textContent = String(oge.adet);

        const artirBtn = document.createElement("button");
        artirBtn.type = "button";
        artirBtn.classList.add("kucuk-buton");
        artirBtn.textContent = "+";
        artirBtn.dataset.islem = "artir";
        artirBtn.dataset.id = String(urun.id);

        adetGrup.append(azaltBtn, adetSpan, artirBtn);

        const cikarBtn = document.createElement("button");
        cikarBtn.type = "button";
        cikarBtn.classList.add("kucuk-buton");
        cikarBtn.textContent = "Çıkar";
        cikarBtn.dataset.islem = "cikar";
        cikarBtn.dataset.id = String(urun.id);

        kontroller.append(adetGrup, cikarBtn);
        satir.append(ust, kontroller);
        sepetIcerikEl.append(satir);
    }

    const toplam = sepetToplami(sepet, menuListesi);
    sepetOzetEl.textContent = `Toplam: ${toplam.adet} ürün · ${toplam.tutar} TL`;
}
