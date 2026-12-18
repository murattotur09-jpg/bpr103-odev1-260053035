const TEMA_ANAHTARI = "anteiku_tema";
const SEPET_ANAHTARI = "anteiku_sepet";
const KATEGORI_ANAHTARI = "anteiku_kategori";
const TALEPLER_ANAHTARI = "anteiku_talepler";

export function temaOku() {
    return localStorage.getItem(TEMA_ANAHTARI) || "acik";
}

export function temaKaydet(tema) {
    localStorage.setItem(TEMA_ANAHTARI, tema);
}

export function sepetOku() {
    const kayit = localStorage.getItem(SEPET_ANAHTARI);
    if (!kayit) {
        return [];
    }
    return JSON.parse(kayit);
}

export function sepetKaydet(sepet) {
    localStorage.setItem(SEPET_ANAHTARI, JSON.stringify(sepet));
}

export function kategoriOku() {
    return localStorage.getItem(KATEGORI_ANAHTARI) || "tumu";
}

export function kategoriKaydet(kategori) {
    localStorage.setItem(KATEGORI_ANAHTARI, kategori);
}

export function talepleriOku() {
    const kayit = localStorage.getItem(TALEPLER_ANAHTARI);
    if (!kayit) {
        return [];
    }
    return JSON.parse(kayit);
}

export function talepleriKaydet(talepler) {
    localStorage.setItem(TALEPLER_ANAHTARI, JSON.stringify(talepler));
}
