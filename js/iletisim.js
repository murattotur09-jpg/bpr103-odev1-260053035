import { ortakIslemleriBaslat } from "./ortak.js";
import { talepleriOku, talepleriKaydet } from "./depolama.js";

ortakIslemleriBaslat();

const form = document.getElementById("rezervasyon-formu");
const adSoyadEl = document.getElementById("ad-soyad");
const epostaEl = document.getElementById("eposta");
const tarihEl = document.getElementById("tarih");
const kisiSayisiEl = document.getElementById("kisi-sayisi");
const notEl = document.getElementById("not-alani");
const onayKutusuEl = document.getElementById("onay-kutusu");

const hataListesiEl = document.getElementById("hata-listesi");
const karakterSayaciEl = document.getElementById("karakter-sayaci");
const onayMesajiEl = document.getElementById("onay-mesaji");
const taleplerListesiEl = document.getElementById("son-talepler-listesi");

let talepler = talepleriOku();

function talepleriCiz() {
    taleplerListesiEl.textContent = "";

    if (talepler.length === 0) {
        const bos = document.createElement("p");
        bos.textContent = "Henüz bir masa talebiniz bulunmuyor.";
        taleplerListesiEl.append(bos);
        return;
    }

    const gosterilecekAdet = Math.min(talepler.length, 5);
    for (let i = 0; i < gosterilecekAdet; i++) {
        const talep = talepler[i];

        const kart = document.createElement("article");
        kart.classList.add("talep-karti");

        const bilgi = document.createElement("div");
        bilgi.classList.add("talep-bilgi");

        const ustSatir = document.createElement("p");
        ustSatir.textContent = `${talep.tarih} · ${talep.kisiSayisi} kişi · ${talep.adSoyad}`;
        bilgi.append(ustSatir);

        if (talep.not) {
            const notSatiri = document.createElement("p");
            notSatiri.textContent = `Not: ${talep.not}`;
            bilgi.append(notSatiri);
        }

        const iptalButon = document.createElement("button");
        iptalButon.type = "button";
        iptalButon.classList.add("buton", "ikincil-buton");
        iptalButon.textContent = "İptal et";
        iptalButon.dataset.id = String(talep.id);

        kart.append(bilgi, iptalButon);
        taleplerListesiEl.append(kart);
    }
}

notEl.addEventListener("input", () => {
    const uzunluk = notEl.value.length;
    karakterSayaciEl.textContent = `${uzunluk} / 200`;
    if (uzunluk > 200) {
        karakterSayaciEl.classList.add("hatali");
    } else {
        karakterSayaciEl.classList.remove("hatali");
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    hataListesiEl.textContent = "";
    onayMesajiEl.textContent = "";

    const adSoyad = adSoyadEl.value.trim();
    const eposta = epostaEl.value.trim();
    const tarih = tarihEl.value.trim();
    const kisiSayisiMetin = kisiSayisiEl.value.trim();
    const kisiSayisi = Number(kisiSayisiMetin);
    const notMetni = notEl.value.trim();

    const hatalar = [];

    // Önce önceki hatali sınıflarını temizle
    const alanlar = [adSoyadEl, epostaEl, tarihEl, kisiSayisiEl, notEl, onayKutusuEl];
    for (const alan of alanlar) {
        alan.classList.remove("hatali");
    }

    // 1. Ad Soyad
    if (adSoyad.length < 5 || !adSoyad.includes(" ")) {
        hatalar.push("Ad Soyad en az 5 karakter olmalı ve içinde boşluk bulunmalıdır.");
        adSoyadEl.classList.add("hatali");
    }

    // 2. E-posta
    if (!eposta.includes("@") || !eposta.includes(".")) {
        hatalar.push("Geçerli bir e-posta adresi giriniz (@ ve . içermelidir).");
        epostaEl.classList.add("hatali");
    }

    // 3. Tarih
    const bugun = new Date().toLocaleDateString("en-CA");
    if (tarih === "" || tarih < bugun) {
        hatalar.push("Tarih boş bırakılamaz ve bugünden önce olamaz.");
        tarihEl.classList.add("hatali");
    }

    // 4. Kişi sayısı
    if (kisiSayisiMetin === "" || !Number.isInteger(kisiSayisi) || kisiSayisi < 1 || kisiSayisi > 12) {
        hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır.");
        kisiSayisiEl.classList.add("hatali");
    }

    // 5. Not
    if (notEl.value.length > 200) {
        hatalar.push("Not alanı en fazla 200 karakter olabilir.");
        notEl.classList.add("hatali");
    }

    // 6. Onay
    if (!onayKutusuEl.checked) {
        hatalar.push("Rezervasyon onay kutusunu işaretlemelisiniz.");
        onayKutusuEl.classList.add("hatali");
    }

    if (hatalar.length > 0) {
        for (const hata of hatalar) {
            const li = document.createElement("li");
            li.textContent = hata;
            hataListesiEl.append(li);
        }
        return;
    }

    // Başarılı gönderim
    const yeniTalep = {
        id: Date.now(),
        adSoyad,
        eposta,
        tarih,
        kisiSayisi,
        not: notMetni
    };

    talepler = [yeniTalep, ...talepler];
    talepleriKaydet(talepler);
    talepleriCiz();

    onayMesajiEl.textContent = `Sayın ${adSoyad}, ${tarih} tarihi için ${kisiSayisi} kişilik masa talebiniz alındı.`;

    form.reset();
    onayKutusuEl.checked = false;
    karakterSayaciEl.textContent = "0 / 200";
    karakterSayaciEl.classList.remove("hatali");
});

taleplerListesiEl.addEventListener("click", (e) => {
    const buton = e.target.closest("button[data-id]");
    if (!buton) return;

    const silinecekId = Number(buton.dataset.id);
    talepler = talepler.filter((t) => t.id !== silinecekId);
    talepleriKaydet(talepler);
    talepleriCiz();
});

talepleriCiz();
