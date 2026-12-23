// KATMANLAR
// Burada süs yok, her yönün bir anlamı var:
//   sağa doğru   = zaman, 1983'ten 2026'ya faciaların sırası
//   aşağı doğru  = konu
//   derine doğru = kim konuşuyor: önde işçi, ortada yönetim, arkada bilirkişi
// Her nokta birinin söylediği bir söz. Tuğla rengi: ifadeler uyuşmuyor.
// Küçük gri nokta: konu var ama o kişiden ifade bulamadım.
//
// Çevirince bir yön kapanıyor, katmanlar üst üste biniyor:
//   önden  = hangi konu ne zaman tekrar etmiş
//   yandan = kim ne hakkında konuşmuş
//   üstten = hangi faciada kim konuşmuş, kim susmuş
//
// Perspektif yok, aksonometri gibi. Yoksa katmanlar tam üst üste binmezdi.
// 3B işini three.js yapıyor. Bütün metinler veri.js içinde.


// ---------- 1. AYARLAR ----------

const SESLER = ["isci", "yonetim", "bilirkisi"];
const TUGLA = "#D9603F";
const ZEMIN = "#1E2120";
const FACIA_ARASI = 96;    // aralar eşit, sadece sıra doğru. Yılı altında yazıyor.
const KONU_ARASI = 50;
const SES_ARASI = 120;
const DONME = 900;         // bakış değişirken geçen süre, milisaniye

const MIKNATIS = 8;        // bir yüze kaç derece kala kendi otursun
const OTURMA = 350;        // otururken geçen süre, milisaniye

// Bakış yönleri, derece. yan: sağa sola, yukari: yukarı aşağı.
const BAKISLAR = {
  ucboyut: { yan: 25, yukari: 22 },
  onden: { yan: 0, yukari: 0 },
  yandan: { yan: 90, yukari: 0 },
  ustten: { yan: 0, yukari: 89.9 }
};

// Karşı yüzler. Katmanlaşma aynı, sadece öbür taraftan.
// Açık olan düğmeye bir daha basınca buraya geçiyor.
const KARSILAR = {
  ucboyut: { yan: -155, yukari: 22 },
  onden: { yan: 180, yukari: 0 },
  yandan: { yan: -90, yukari: 0 },
  ustten: { yan: 0, yukari: -89.9 }
};

const YAZILAR = {
  tr: {
    baslik: "Kaza mı, karar mı?",
    altbaslik: "Her nokta, bir maden faciasından sonra söylenmiş bir söz.",
    dipnot: "Bu sayfa hüküm vermez.",
    isci: "İşçi", yonetim: "Yönetim", bilirkisi: "Bilirkişi",
    uyusmuyor: "uyuşmuyor", olen: "ölen madenci", mahkeme: "Mahkeme:", dosya: "faciada geçiyor", kaynak: "kaynak", soz: "söz",
    geri: "Geri",
    dokun: "Bir noktanın üstüne gel, ne söylendiğini oku.",
    dokunmatik: "Bir noktaya dokun, ne söylendiğini oku.",
    dokunAlt: "Tamamını görmek için noktaya ya da bir ada bas. Kutuyu çevirince aynı sözler başka bir soruya cevap veriyor.",
    dokunFare: "Sol tuş çevirir, orta tuş taşır, tekerlek yaklaştırır. Kaybolursan boş yere çift tıkla.",
    yok: "ifade bulunamadı", karsiSoz: "uyuşmuyor",
    anahtarSoz: "Her nokta bir söz. Rengi, solda yazan konudan geliyor", anahtarKarsi: "Birbiriyle uyuşmayan sözler, konusu ne olursa olsun bu renk", anahtarTekrar: "Çizgi: aynı konu başka faciada da geçiyor", anahtarYok: "Bu kişiden ifade bulunamadı", hepsi: "Diğer facialarda bu konu",
    yeniVaka: "Yeni vaka", yeniAlt: "Liste büyümeye devam ettiği için bu sıra boş duruyor.",
    // Düğmelerde yön değil soru yazıyor. Her yüz başka bir soruya cevap veriyor.
    soru: { ucboyut: "Hepsi bir arada", onden: "Hangi konu, ne zaman?", yandan: "Kim, ne hakkında?", ustten: "Hangi faciada, kim?" },
    yon: { ucboyut: "3B", onden: "önden", yandan: "yandan", ustten: "üstten" },
    karsi: { ucboyut: "3B, arkadan", onden: "arkadan", yandan: "öbür yandan", ustten: "alttan" }, cevir: "Karşı yüze geç",
    acilmadi: "Bu tarayıcı üç boyutu açamadı. Başka bir tarayıcıda dene."
  },
  en: {
    baslik: "Accident or decision?",
    altbaslik: "Each point is something said after a mining disaster.",
    dipnot: "This page gives no verdict.",
    isci: "Worker", yonetim: "Management", bilirkisi: "Expert",
    uyusmuyor: "conflicting", olen: "miners killed", mahkeme: "Court:", dosya: "disasters have this topic", kaynak: "source", soz: "statements",
    geri: "Back",
    dokun: "Move over a point to read what was said.",
    dokunmatik: "Touch a point to read what was said.",
    dokunAlt: "Click a point or a name to see everything. Turn the box, and the same statements answer another question.",
    dokunFare: "Left button turns, middle button moves, wheel zooms. If you get lost, double-click an empty spot.",
    yok: "no statement found", karsiSoz: "conflicting",
    anahtarSoz: "Each point is a statement. Its colour is the topic on the left", anahtarKarsi: "Statements that conflict, always this colour, whatever the topic", anahtarTekrar: "A line: the same topic returns in another disaster", anahtarYok: "No statement found from this speaker", hepsi: "This topic in other disasters",
    yeniVaka: "New case", yeniAlt: "This column stays empty because the list keeps growing.",
    soru: { ucboyut: "All together", onden: "Which topic, when?", yandan: "Who, about what?", ustten: "Which disaster, who?" },
    yon: { ucboyut: "3D", onden: "front", yandan: "side", ustten: "top" },
    karsi: { ucboyut: "3D, from behind", onden: "back", yandan: "other side", ustten: "bottom" }, cevir: "Go to the opposite face",
    acilmadi: "This browser could not open 3D. Try another browser."
  }
};

// Faresi olmayan ekranlarda "üstüne gel" yazmıyorum.
const dokunmatik = matchMedia("(hover: none)").matches;

let dil = "tr";
let secili = "";           // "soma", "tema-denetim", "ses-isci" ya da "yeni"
let acikSatir = -1;

const tuval = document.getElementById("sahne");
const etiketler = document.getElementById("etiketler");
const panel = document.getElementById("yazi");
const FACIALAR = VAKALAR.filter(v => v.bos || DOSYALAR[v.id]);


// ---------- 2. YARDIMCILAR ----------

function cevir(nesne, ad) {
  if (dil === "en" && nesne[ad + "En"]) return nesne[ad + "En"];
  return nesne[ad];
}

function vakaBul(id) {
  return FACIALAR.find(v => v.id === id && !v.bos);
}

function satirBul(id, tema) {
  return DOSYALAR[id].satirlar.find(s => s.tema === tema);
}

function seciliTema() {
  return secili.startsWith("tema-") ? secili.replace("tema-", "") : "";
}

function seciliSes() {
  return secili.startsWith("ses-") ? secili.replace("ses-", "") : "";
}

function kattakiler(tema) {
  return FACIALAR.filter(v => !v.bos && satirBul(v.id, tema));
}

// Konular yukarıdan aşağı: en çok tekrar eden en üstte. "neden" her kazada var, o en altta.
const KONULAR = Object.keys(TEMALAR).filter(t => t !== "neden").sort((a, b) => kattakiler(b).length - kattakiler(a).length);
KONULAR.push("neden");

// Bir kişinin bütün sözleri.
function sozListesi(ses) {
  const liste = [];
  for (const vaka of FACIALAR) {
    if (vaka.bos) continue;
    for (const satir of DOSYALAR[vaka.id].satirlar) if (satir[ses]) liste.push({ vaka, satir });
  }
  return liste;
}

// Kutunun yarı ölçüleri. Ortası sıfır.
const EN = (FACIALAR.length - 1) * FACIA_ARASI / 2;
const BOY = (KONULAR.length - 1) * KONU_ARASI / 2;
const DERIN = SES_ARASI;

function yerX(vaka) {
  return FACIALAR.indexOf(vaka) * FACIA_ARASI - EN;
}
function yerY(tema) {
  return BOY - KONULAR.indexOf(tema) * KONU_ARASI;
}
function yerZ(ses) {
  return DERIN - SESLER.indexOf(ses) * SES_ARASI;
}


// ---------- 3. SAHNE ----------

let cizici;
try {
  cizici = new THREE.WebGLRenderer({ canvas: tuval, antialias: true });
} catch (hata) {
  panel.textContent = YAZILAR.tr.acilmadi;
  throw hata;
}
cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
cizici.setClearColor(ZEMIN);

const sahne = new THREE.Scene();
const kamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 8000);

const kontrol = new THREE.OrbitControls(kamera, tuval);
kontrol.enablePan = false;
// Orta ve sağ tuşu ben kullanıyorum (taşıma), kütüphane karışmasın.
kontrol.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: null, RIGHT: null };
kontrol.minZoom = 0.7;
kontrol.maxZoom = 8;

const kure = new THREE.SphereGeometry(1, 24, 18);
const grup = new THREE.Group();
sahne.add(grup);
let dokunulanlar = [];

function cizgi(a, b, renk, gorunur) {
  const sekil = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]);
  const nesne = new THREE.Line(sekil, new THREE.LineBasicMaterial({ color: renk, transparent: true, opacity: gorunur }));
  nesne.userData.sil = true;
  grup.add(nesne);
}

// Kalın çizgi. Üç yönden birine paralel olduğu için ince uzun bir kutu yetiyor.
function cubuk(a, b, renk, gorunur, kalinlik) {
  const sekil = new THREE.BoxGeometry(Math.abs(a[0] - b[0]) + kalinlik, Math.abs(a[1] - b[1]) + kalinlik, Math.abs(a[2] - b[2]) + kalinlik);
  const nesne = new THREE.Mesh(sekil, new THREE.MeshBasicMaterial({ color: renk, transparent: true, opacity: gorunur }));
  nesne.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  nesne.userData.sil = true;
  grup.add(nesne);
}

// Bu söz öne çıksın mı?
function acikMi(vaka, tema, ses) {
  if (!secili) return true;
  if (seciliTema()) return tema === seciliTema();
  if (seciliSes()) return ses === seciliSes();
  if (vaka.id !== secili) return false;
  return acikSatir < 0 || DOSYALAR[secili].satirlar[acikSatir].tema === tema;
}

// Seçili katmanın çerçevesi: facia dik, konu yatay, kişi karşıdan bir levha.
function katmanCiz() {
  let x = [-EN - 30, EN + 30];
  let y = [-BOY - 20, BOY + 20];
  let z = [-DERIN - 30, DERIN + 30];
  if (seciliTema()) y = [yerY(seciliTema()), yerY(seciliTema())];
  else if (seciliSes()) z = [yerZ(seciliSes()), yerZ(seciliSes())];
  else if (vakaBul(secili)) x = [yerX(vakaBul(secili)), yerX(vakaBul(secili))];
  else return;

  const sekil = new THREE.BoxGeometry(Math.max(x[1] - x[0], 0.5), Math.max(y[1] - y[0], 0.5), Math.max(z[1] - z[0], 0.5));
  const levha = new THREE.Mesh(sekil, new THREE.MeshBasicMaterial({ color: "#E9EAE7", transparent: true, opacity: 0.06, depthWrite: false }));
  levha.position.set((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2);
  levha.userData.sil = true;
  grup.add(levha);
}

// Bir adın üstüne gelince o katmanı seçmişim gibi çiziyorum, gidince geri dönüyor.
let uzerinde = "";

function sahneyiKur() {
  const asil = secili;
  if (!secili && uzerinde) secili = uzerinde;
  sahneyiCiz();
  secili = asil;
}

function sahneyiCiz() {
  for (const nesne of [...grup.children]) {
    grup.remove(nesne);
    nesne.material.dispose();
    if (nesne.userData.sil) nesne.geometry.dispose();
  }
  dokunulanlar = [];

  // Zemindeki ızgara: her facia bir sıra, her kişi bir sıra.
  const taban = -BOY - 34;
  for (const vaka of FACIALAR) cizgi([yerX(vaka), taban, -DERIN - 30], [yerX(vaka), taban, DERIN + 30], "#E9EAE7", vaka.bos ? 0.12 : 0.26);
  for (const ses of SESLER) cizgi([-EN - 30, taban, yerZ(ses)], [EN + 30, taban, yerZ(ses)], "#E9EAE7", 0.26);

  katmanCiz();

  // Zaman çizgileri: aynı kişi aynı konuyu ilk hangi faciada söylemiş, en son hangisinde.
  for (const tema of KONULAR) {
    for (const ses of SESLER) {
      const olanlar = kattakiler(tema).filter(v => satirBul(v.id, tema)[ses]);
      if (tema === "neden" || olanlar.length < 2) continue;
      const acik = !secili || seciliTema() === tema || seciliSes() === ses;
      const son = olanlar[olanlar.length - 1];
      cubuk([yerX(olanlar[0]), yerY(tema), yerZ(ses)], [yerX(son), yerY(tema), yerZ(ses)], TEMALAR[tema].renk, acik ? (secili ? 0.9 : 0.55) : 0.05, 1.8);
    }
  }

  for (const vaka of FACIALAR) {
    if (vaka.bos) continue;
    for (const satir of DOSYALAR[vaka.id].satirlar) {
      const uyusmayanlar = satir.celiski || [];
      const x = yerX(vaka);
      const y = yerY(satir.tema);

      // Uyuşmayan iki sözün arasındaki tuğla rengi bağ. Derine doğru gidiyor.
      if (uyusmayanlar.length > 1) {
        const acik = acikMi(vaka, satir.tema, uyusmayanlar[0]) || acikMi(vaka, satir.tema, uyusmayanlar[1]);
        cubuk([x, y, yerZ(uyusmayanlar[0])], [x, y, yerZ(uyusmayanlar[uyusmayanlar.length - 1])], TUGLA, acik ? 1 : 0.1, 3);
      }

      for (const ses of SESLER) {
        const acik = acikMi(vaka, satir.tema, ses);
        const uyusmuyor = uyusmayanlar.includes(ses);
        let renk = "#7B7E78";
        let r = 2.2;
        if (satir[ses]) {
          renk = uyusmuyor ? TUGLA : TEMALAR[satir.tema].renk;
          r = uyusmuyor ? 10 : 8.5;
        }
        const nesne = new THREE.Mesh(kure, new THREE.MeshBasicMaterial({ color: renk, transparent: true, opacity: acik ? 1 : 0.1 }));
        nesne.position.set(x, y, yerZ(ses));
        nesne.scale.setScalar(r);
        // Gri noktalar en altta kalsın, önde olsalar bile sözlerin üstüne çıkmasın.
        nesne.renderOrder = satir[ses] ? 1 : -1;
        if (!satir[ses]) nesne.material.depthWrite = false;
        grup.add(nesne);
        if (satir[ses]) {
          nesne.userData.git = vaka.id + "/" + satir.tema;
          nesne.userData.ses = ses;
          dokunulanlar.push(nesne);
        }
      }
    }
  }
}


// ---------- 4. KAMERA ----------

let hareket = null;
let kayma = { x: 0, y: 0 };   // orta tuşla ne kadar taşıdım

function kameraKoy(yan, yukari) {
  const a = yan * Math.PI / 180;
  const b = yukari * Math.PI / 180;
  kamera.position.set(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)).multiplyScalar(3000);
  kamera.lookAt(0, 0, 0);
}

// Şu an hangi açıdan bakıyorum? Elle çevirsem de buradan anlıyorum.
function aciBul() {
  const p = kamera.position.clone().normalize();
  return {
    yan: Math.atan2(p.x, p.z) * 180 / Math.PI,
    yukari: Math.asin(Math.max(-1, Math.min(1, p.y))) * 180 / Math.PI
  };
}

// Karşılıklı yüzler aynı bakış sayılıyor: ön ile arka, iki yan, üst ile alt.
function bakisBul() {
  const a = aciBul();
  const yan = Math.abs(a.yan);
  if (Math.abs(a.yukari) > 84) return "ustten";
  if (Math.abs(a.yukari) > 5) return "ucboyut";
  if (yan < 5 || yan > 175) return "onden";
  if (Math.abs(yan - 90) < 5) return "yandan";
  return "ucboyut";
}

// Karşı yüzde miyim?
function karsidaMi() {
  const a = aciBul();
  const bakis = bakisBul();
  if (bakis === "ustten") return a.yukari < 0;
  if (bakis === "yandan") return a.yan < 0;
  return Math.abs(a.yan) > 90;
}

// Kamerayı verilen açıya döndürüyor.
function acidanBak(hedef, sure, basaAl) {
  const simdi = aciBul();
  // Kısa yoldan dönsün: 170'ten -170'e giderken bütün turu atmasın.
  let fark = hedef.yan - simdi.yan;
  if (fark > 180) fark -= 360;
  if (fark < -180) fark += 360;
  hareket = { basla: performance.now(), sure, a0: simdi, a1: { yan: simdi.yan + fark, yukari: hedef.yukari } };
  if (basaAl) hareket.ilk = { zoom: kamera.zoom, x: kayma.x, y: kayma.y };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) hareket.basla -= sure;
  don(performance.now());
}

// Hazır bakışlar. Boy ve yer de ilk hâline dönüyor.
function bakisaGit(ad, karsi) {
  acidanBak((karsi ? KARSILAR : BAKISLAR)[ad], DONME, true);
}

// Zaten o yüzdeysem karşısına geçiyor.
function bakisSec(ad) {
  bakisaGit(ad, ad === bakisBul() && !karsidaMi());
}

// Mıknatıs: bir yüze yakın bırakınca kendi o yüze oturuyor.
// Uzaksa dokunmuyor, 3B bıraktığım gibi kalıyor.
function yakala() {
  const a = aciBul();
  if (Math.abs(a.yukari) > 90 - MIKNATIS) {
    // Üst ya da alt. Yazılar düz dursun diye en yakın düz yöne dönüyor.
    acidanBak({ yan: Math.abs(a.yan) > 90 ? 180 : 0, yukari: a.yukari > 0 ? 89.9 : -89.9 }, OTURMA);
    return;
  }
  const yuz = Math.round(a.yan / 90) * 90;
  if (Math.abs(a.yukari) < MIKNATIS && Math.abs(a.yan - yuz) < MIKNATIS) acidanBak({ yan: yuz, yukari: 0 }, OTURMA);
}

function don(simdi) {
  if (!hareket) return;
  const t = Math.min(1, Math.max(0, (simdi - hareket.basla) / hareket.sure));
  const y = t * t * (3 - 2 * t);
  kameraKoy(hareket.a0.yan + (hareket.a1.yan - hareket.a0.yan) * y, hareket.a0.yukari + (hareket.a1.yukari - hareket.a0.yukari) * y);
  if (hareket.ilk) {
    const i = hareket.ilk;
    kamera.zoom = i.zoom + (1 - i.zoom) * y;
    kayma = { x: i.x * (1 - y), y: i.y * (1 - y) };
  }
  if (t === 1) hareket = null;
  ciz();
  if (hareket) requestAnimationFrame(don);
}

// Ölçü tek: dört bakışın hepsine sığan en büyük boy. Çevirirken değişmiyor,
// yoksa kutu büyüyüp küçülüyormuş gibi oluyordu.
function olcekBul(yerEn, yerBoy) {
  let olcek = 1.35;
  for (const b of Object.values(BAKISLAR)) {
    const a = b.yan * Math.PI / 180;
    const c = b.yukari * Math.PI / 180;
    const yariEn = Math.cos(a) * EN + Math.sin(a) * DERIN;
    const yariBoy = Math.cos(c) * (BOY + 30) + Math.sin(c) * (Math.sin(a) * EN + Math.cos(a) * DERIN);
    olcek = Math.min(olcek, yerEn / (2 * yariEn), yerBoy / (2 * yariBoy));
  }
  return olcek;
}

function ciz() {
  const w = tuval.clientWidth;
  const h = tuval.clientHeight;
  cizici.setSize(w, h, false);

  // Kenarlarda adlar için, sağda yazı için, altta açıklama için yer bırakıyorum.
  const telefon = window.innerWidth < 821;
  // Yazı sütunu hep orada, açılıp kapanınca kutu yerinden oynamıyor.
  const yazi = telefon ? 0 : 400;
  const kenarSol = telefon ? 92 : 145;
  const kenarSag = telefon ? 40 : 80;
  const kenarUst = 80;
  const kenarAlt = telefon ? 60 : 185;
  const olcek = olcekBul(w - yazi - kenarSol - kenarSag, h - kenarUst - kenarAlt);
  const ortaX = kayma.x + kenarSol + (w - yazi - kenarSol - kenarSag) / 2;
  const ortaY = kayma.y + kenarUst + (h - kenarUst - kenarAlt) / 2;
  kamera.left = -ortaX / olcek;
  kamera.right = (w - ortaX) / olcek;
  kamera.top = ortaY / olcek;
  kamera.bottom = -(h - ortaY) / olcek;
  kamera.updateProjectionMatrix();

  cizici.render(sahne, kamera);
  adlariYerlestir();
  bakisYaz();
}

kontrol.addEventListener("change", ciz);
let cevirmeBasi = null;
kontrol.addEventListener("start", function () {
  hareket = null;
  cevirmeBasi = kamera.position.clone();
});
kontrol.addEventListener("end", function () {
  // Sadece çevirdiysem. Yakınlaşınca ya da dokununca oturtmuyorum.
  if (cevirmeBasi && cevirmeBasi.angleTo(kamera.position) > 0.001) yakala();
});
window.addEventListener("resize", function () {
  ipucuKapat();
  ciz();
});


// ---------- 5. ADLAR VE SAYILAR ----------

function ekranYeri(x, y, z) {
  const p = new THREE.Vector3(x, y, z).project(kamera);
  return { x: (p.x + 1) / 2 * tuval.clientWidth, y: (1 - p.y) / 2 * tuval.clientHeight };
}

function adlariKur() {
  const secim = id => id === secili ? "secili" : (secili ? "sonuk" : "");
  let html = "";
  for (const v of FACIALAR) html += `<button class="ad ${secim(v.id)}" data-tur="facia" data-git="${v.id}">${v.kisa || cevir(v, "ad")}<small>${v.yil}</small></button>`;
  for (const t of KONULAR) html += `<button class="ad ${secim("tema-" + t)}" data-tur="konu" data-git="tema-${t}" style="color: ${TEMALAR[t].renk}">${TEMALAR[t][dil]}</button>`;
  for (const s of SESLER) html += `<button class="ad ${secim("ses-" + s)}" data-tur="ses" data-git="ses-${s}">${YAZILAR[dil][s]}</button>`;

  // Yandan bakınca: bu kişi bu konuda kaç faciada konuşmuş?
  for (const t of KONULAR) {
    for (const s of SESLER) {
      const kac = kattakiler(t).filter(v => satirBul(v.id, t)[s]).length;
      html += `<span class="sayi ${kac ? "" : "sifir"}" data-bakis-sayi="yandan" data-yer="0,${yerY(t)},${yerZ(s)}">${kac}</span>`;
    }
  }
  // Üstten bakınca: bu kişi bu faciada kaç konuda konuşmuş?
  for (const v of FACIALAR) {
    if (v.bos) continue;
    for (const s of SESLER) {
      const kac = DOSYALAR[v.id].satirlar.filter(satir => satir[s]).length;
      html += `<span class="sayi ${kac ? "" : "sifir"}" data-bakis-sayi="ustten" data-yer="${yerX(v)},0,${yerZ(s)}">${kac}</span>`;
    }
  }
  etiketler.innerHTML = html;
}

function koy(dugme, yer, hiza) {
  const w = dugme.offsetWidth;
  let x = yer.x - w / 2;
  if (hiza === "sag") x = yer.x - w;
  if (hiza === "sol") x = yer.x;
  dugme.style.transform = `translate(${x}px, ${yer.y}px)`;
}

// İki karşılıklı kenardan hangisine yazayım? Ekranda altta kalana, ortalı.
// Kenarlar yan yana duruyorsa istediğim taraftakine: "sag" ya da "sol".
function kenaraKoy(dugme, p, q, taraf) {
  if (Math.abs(p.y - q.y) >= Math.abs(p.x - q.x) * 0.35) {
    const alttaki = p.y > q.y ? p : q;
    koy(dugme, { x: alttaki.x, y: alttaki.y + 6 });
    return;
  }
  const sagdaki = p.x > q.x ? p : q;
  const soldaki = p.x > q.x ? q : p;
  if (taraf === "sag") koy(dugme, { x: sagdaki.x + 8, y: sagdaki.y - 10 }, "sol");
  else koy(dugme, { x: soldaki.x - 8, y: soldaki.y - 10 }, "sag");
}

// Adlar baktığım yöne göre kutunun uygun kenarına geçiyor.
function adlariYerlestir() {
  const bakis = bakisBul();
  const taban = -BOY - 34;

  for (const dugme of etiketler.querySelectorAll(".ad")) {
    const id = dugme.dataset.git;
    if (dugme.dataset.tur === "facia") {
      const vaka = FACIALAR.find(v => v.id === id);
      dugme.hidden = bakis === "yandan";
      // Eğik bakınca yer dar, yılı yazmıyorum.
      dugme.querySelector("small").hidden = bakis === "ucboyut" && id !== secili;
      const y = bakis === "ustten" ? 0 : taban;
      // Yer darsa adları iki sıraya diziyorum: biri yukarıda, biri aşağıda.
      const ara = Math.abs(ekranYeri(FACIA_ARASI, 0, 0).x - ekranYeri(0, 0, 0).x);
      const kaydir = ara < 84 && FACIALAR.indexOf(vaka) % 2 ? (bakis === "ucboyut" ? 15 : 32) : 0;
      dugme.style.marginTop = kaydir + "px";
      if (bakis === "onden") {
        const p = ekranYeri(yerX(vaka), y, 0);
        koy(dugme, { x: p.x, y: p.y + 6 });
      } else {
        kenaraKoy(dugme, ekranYeri(yerX(vaka), y, DERIN + 38), ekranYeri(yerX(vaka), y, -DERIN - 38), "sag");
      }
    }
    if (dugme.dataset.tur === "konu") {
      dugme.hidden = bakis === "ustten";
      // Kutunun ekranda en solda kalan kenarı.
      const y = yerY(id.replace("tema-", ""));
      const koseler = [[-EN, DERIN], [-EN, -DERIN], [EN, DERIN], [EN, -DERIN]].map(k => ekranYeri(k[0], y, k[1]));
      const p = koseler.sort((k, m) => k.x - m.x)[0];
      p.x -= 26;
      p.y -= 10;
      koy(dugme, p, "sag");
    }
    if (dugme.dataset.tur === "ses") {
      const z = yerZ(id.replace("ses-", ""));
      dugme.hidden = bakis === "onden";
      if (bakis === "yandan") {
        const p = ekranYeri(EN, taban, z);
        p.y += 8;
        koy(dugme, p);
      } else {
        const y = bakis === "ustten" ? 0 : taban;
        kenaraKoy(dugme, ekranYeri(EN + 38, y, z), ekranYeri(-EN - 38, y, z), bakis === "ustten" ? "sol" : "sag");
      }
    }
  }
  for (const sayi of etiketler.querySelectorAll(".sayi")) {
    sayi.hidden = sayi.dataset.bakisSayi !== bakis;
    if (sayi.hidden) continue;
    const p = ekranYeri(...sayi.dataset.yer.split(",").map(Number));
    // Çizginin üstünde, noktanın sağında.
    p.x += 11;
    p.y -= bakis === "yandan" ? 20 : 25;
    koy(sayi, p, "sol");
  }
}

// ---------- ÜSTÜNE GELİNCE ÇIKAN KUTU ----------

const ipucu = document.getElementById("ipucu");
const halka = document.getElementById("halka");

// Fareye en yakın söz. Tam üstüne gelmek gerekmiyor.
function enYakinSoz(olay, mesafe) {
  const kutu = tuval.getBoundingClientRect();
  let bulunan = null;
  for (const n of dokunulanlar) {
    const p = ekranYeri(n.position.x, n.position.y, n.position.z);
    const uzaklik = Math.hypot(p.x - (olay.clientX - kutu.left), p.y - (olay.clientY - kutu.top));
    // Üst üsteyse önde duranı alıyorum.
    const onde = bulunan && Math.abs(uzaklik - bulunan.uzaklik) < 1 && kamera.position.dot(n.position) > kamera.position.dot(bulunan.nokta.position);
    if (uzaklik < mesafe && (!bulunan || uzaklik < bulunan.uzaklik - 1 || onde)) bulunan = { nokta: n, yer: p, uzaklik };
  }
  return bulunan;
}

function ipucuSatiri(ses, ifade, uyusmuyor) {
  const y = YAZILAR[dil];
  if (!ifade) return `<p class="yok"><b>${y[ses]}</b>${y.yok}</p>`;
  return `<p class="${uyusmuyor ? "karsi" : ""}"><b>${y[ses]}${uyusmuyor ? " · " + y.karsiSoz : ""}</b>${cevir(ifade, "metin")}</p>`;
}

// Kutunun içi baktığım yöne göre değişiyor, çünkü o noktada üst üste binen şey değişiyor.
function ipucuYaz(nokta) {
  const y = YAZILAR[dil];
  const [id, tema] = nokta.userData.git.split("/");
  const ses = nokta.userData.ses;
  const vaka = vakaBul(id);
  const satir = satirBul(id, tema);
  const konu = `<span style="color: ${TEMALAR[tema].renk}">${TEMALAR[tema][dil]}</span>`;
  const bakis = bakisBul();

  if (bakis === "yandan") {
    // Zaman kapandı: bu kişi bu konuyu hangi facialarda konuşmuş?
    const liste = kattakiler(tema).filter(v => satirBul(v.id, tema)[ses]);
    return `<h3>${y[ses]}, ${konu}: ${liste.length} ${y.soz}</h3><p>${liste.map(v => v.ad + " " + v.yil).join(", ")}</p>`;
  }
  if (bakis === "ustten") {
    // Konu kapandı: bu kişi bu faciada neleri konuşmuş?
    const liste = DOSYALAR[id].satirlar.filter(s => s[ses]);
    return `<h3>${y[ses]}, ${vaka.ad} ${vaka.yil}: ${liste.length} ${y.soz}</h3><p>${liste.map(s => TEMALAR[s.tema][dil]).join(", ")}</p>`;
  }
  const baslik = `<h3>${konu}, ${vaka.ad} ${vaka.yil}</h3>`;
  const karsi = satir.celiski || [];
  // Önden bakınca üç kişi üst üste, üçünü de yazıyorum. 3B'de sadece o söz.
  const kimler = bakis === "onden" ? SESLER : [ses];
  return baslik + kimler.map(k => ipucuSatiri(k, satir[k], karsi.includes(k))).join("");
}

function ipucuKapat() {
  ipucu.hidden = true;
  halka.hidden = true;
  tuval.style.cursor = "";
}

function ipucuAc(bulunan) {
  ipucu.innerHTML = ipucuYaz(bulunan.nokta);
  ipucu.hidden = false;
  halka.hidden = false;
  tuval.style.cursor = "pointer";
  halka.style.transform = `translate(${bulunan.yer.x - 13}px, ${bulunan.yer.y - 13}px)`;

  // Kutu ekrandan ve sağdaki yazının altına taşmasın.
  const sinir = tuval.clientWidth - (window.innerWidth < 821 ? 8 : 412);
  let x = bulunan.yer.x + 22;
  if (x + ipucu.offsetWidth > sinir) x = bulunan.yer.x - 22 - ipucu.offsetWidth;
  let y = bulunan.yer.y - ipucu.offsetHeight / 2;
  y = Math.max(8, Math.min(tuval.clientHeight - ipucu.offsetHeight - 8, y));
  ipucu.style.transform = `translate(${Math.max(8, x)}px, ${y}px)`;
}

// Adın üstüne gelince o katmanı öne çıkarıyorum.
function katmaniGoster(id) {
  if (secili || uzerinde === id) return;
  uzerinde = id;
  sahneyiKur();
  for (const ad of etiketler.querySelectorAll(".ad")) ad.classList.toggle("sonuk", Boolean(id) && ad.dataset.git !== id);
  cizici.render(sahne, kamera);
}


// Baktığım yön ne anlatıyor? Sayıları veri.js'den hesaplıyorum, elle yazmıyorum.
function aciklamaBul(bakis) {
  const y = YAZILAR[dil];
  const kac = SESLER.map(s => sozListesi(s).length);
  const enCok = KONULAR[0];
  const dolu = FACIALAR.filter(v => !v.bos);
  const iscisiz = dolu.filter(v => !DOSYALAR[v.id].satirlar.some(s => s.isci)).length;
  if (dil === "en") {
    if (bakis === "onden") return `Which topic came back, and when. Most repeated: ${TEMALAR[enCok].en}, in ${kattakiler(enCok).length} of ${dolu.length} disasters.`;
    if (bakis === "yandan") return `Who spoke about what. Worker ${kac[0]}, management ${kac[1]}, expert ${kac[2]} statements.`;
    if (bakis === "ustten") return `Who spoke in which disaster. In ${iscisiz} of ${dolu.length} no worker statement was found.`;
    if (karsidaMi()) return "From behind: time runs to the left, the expert is in front.";
    return "Time runs to the right, topics go down, speakers go into depth. Turn it to answer another question.";
  }
  if (bakis === "onden") return `Hangi konu ne zaman tekrar etmiş. En çok tekrar eden: ${TEMALAR[enCok].tr}, ${dolu.length} faciada ${kattakiler(enCok).length} kez.`;
  if (bakis === "yandan") return `Kim ne hakkında konuşmuş. ${y.isci} ${kac[0]}, ${y.yonetim.toLowerCase()} ${kac[1]}, ${y.bilirkisi.toLowerCase()} ${kac[2]} söz.`;
  if (bakis === "ustten") return `Hangi faciada kim konuşmuş. ${dolu.length} facianın ${iscisiz} tanesinde işçi sözü bulunamadı.`;
  if (!karsidaMi()) return "Sağa doğru zaman, aşağı doğru konu, derine doğru kim konuşuyor. Çevir, başka bir soru cevaplansın.";
  return "Arkadan: zaman sola doğru gidiyor, önde bilirkişi var.";
}

// Düğmedeki küçük küp. Bakacağım yüz boyalı.
function kupCiz(bakis) {
  const boya = yuz => bakis === yuz || bakis === "ucboyut" ? "#E9EAE7" : "none";
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M3 11L19 11L19 28L3 28Z" fill="${boya("onden")}"/>
    <path d="M19 11L29 4L29 21L19 28Z" fill="${boya("yandan")}"/>
    <path d="M3 11L13 4L29 4L19 11Z" fill="${boya("ustten")}"/>
  </svg>`;
}

function bakisYaz() {
  const bakis = bakisBul();
  document.getElementById("aciklama").textContent = aciklamaBul(bakis);
  const y = YAZILAR[dil];
  for (const d of document.querySelectorAll("[data-bakis]")) {
    const acik = d.dataset.bakis === bakis;
    d.setAttribute("aria-pressed", acik);
    // Küçük yazı yönü söylüyor. Yanındaki ok: bir daha basarsam karşı yüze geçiyor.
    d.querySelector("small").textContent = (acik && karsidaMi() ? y.karsi : y.yon)[d.dataset.bakis] + (acik ? " ⇄" : "");
    d.title = acik ? y.cevir : "";
  }
}


// ---------- 6. SAĞDAKİ YAZILAR ----------

function kaynaklar(liste) {
  return liste.map((ad, i) => `<a href="${KAYNAKLAR[ad].url}" title="${KAYNAKLAR[ad].ad.replace(/"/g, "&quot;")}" target="_blank" rel="noopener">${YAZILAR[dil].kaynak}${liste.length > 1 ? " " + (i + 1) : ""}</a>`).join("");
}

// İşçi, yönetim, bilirkişi. İfadesi olmayanı burada yazmıyorum, yer az.
function sesleriYaz(satir) {
  let sonuc = "";
  for (const ses of SESLER) {
    const ifade = satir[ses];
    if (!ifade) continue;
    let kim = YAZILAR[dil][ses];
    if (ifade.kim) kim += " · " + (dil === "en" ? KIM_EN[ifade.kim] || ifade.kim : ifade.kim);
    const alinti = ifade.alinti ? `<q>${cevir(ifade, "alinti")}</q>` : "";
    const sinif = (satir.celiski || []).includes(ses) ? "ses uyusmuyor" : "ses";
    sonuc += `<div class="${sinif}"><span>${kim}</span>${cevir(ifade, "metin")}${alinti} ${kaynaklar(ifade.kaynak)}</div>`;
  }
  return sonuc;
}

function satirYaz(ad, renk, satir, i) {
  const acik = i === acikSatir;
  const kare = renk ? `<i class="renk" style="background: ${renk}"></i>` : "";
  const isaret = (satir.celiski || []).length ? `<i class="isaret">${YAZILAR[dil].uyusmuyor}</i>` : "";
  // Kapalıyken ilk sözün başı görünüyor, altında bir şey olduğu belli olsun.
  const ilk = SESLER.map(ses => satir[ses]).find(Boolean);
  const onizleme = acik ? "" : `<small>${cevir(ilk, "metin")}</small>`;
  const hepsi = acik && vakaBul(secili) && satir.tema !== "neden" && kattakiler(satir.tema).length > 1
    ? `<button class="hepsi" data-git="tema-${satir.tema}">${YAZILAR[dil].hepsi}</button>` : "";
  return `
    <section class="satir ${acik ? "acik" : ""}">
      <button data-satir="${i}" aria-expanded="${acik}">
        <span class="satir-ust">${kare}${ad}${isaret}<b>${acik ? "−" : "+"}</b></span>${onizleme}
      </button>
      ${acik ? sesleriYaz(satir) : ""}
      ${hepsi}
    </section>`;
}

function yaziyiYaz() {
  const y = YAZILAR[dil];
  const vaka = vakaBul(secili);
  const tema = seciliTema();

  if (vaka) {
    const dosya = DOSYALAR[vaka.id];
    panel.innerHTML = `
      <h2>${vaka.ad}</h2>
      <p>${cevir(dosya, "tarih")}, ${dosya.yer}<br>${cevir(dosya, "olay")}<br><b>${vaka.olum} ${y.olen}.</b> ${dosya.olumNot ? cevir(dosya, "olumNot") : ""}</p>
      <p>${y.mahkeme} ${cevir(dosya.mahkeme, "metin")} ${kaynaklar(dosya.mahkeme.kaynak)}</p>
      ${dosya.satirlar.map((s, i) => satirYaz(TEMALAR[s.tema][dil], TEMALAR[s.tema].renk, s, i)).join("")}`;
  } else if (TEMALAR[tema]) {
    const olanlar = kattakiler(tema);
    panel.innerHTML = `
      <h2>${TEMALAR[tema][dil]}</h2>
      <p>${olanlar.length} ${y.dosya}</p>
      ${olanlar.map((v, i) => satirYaz(v.ad + " " + v.yil, "", satirBul(v.id, tema), i)).join("")}`;
  } else if (seciliSes()) {
    // Bir kişinin bütün sözleri, yıl sırasıyla.
    const liste = sozListesi(seciliSes());
    panel.innerHTML = `
      <h2>${y[seciliSes()]}</h2>
      <p>${liste.length} ${y.soz}</p>
      ${liste.map((s, i) => satirYaz(s.vaka.ad + " " + s.vaka.yil + ", " + TEMALAR[s.satir.tema][dil], TEMALAR[s.satir.tema].renk, s.satir, i)).join("")}`;
  } else if (secili === "yeni") {
    panel.innerHTML = `<h2>${y.yeniVaka}</h2><p>${y.yeniAlt}</p>`;
  } else {
    // Hiçbir şey açık değilken: nasıl okunuyor.
    // Anahtarda tek renk kullanmıyorum, yoksa o konunun rengi sanılıyor.
    const renkler = KONULAR.slice(0, 6).map(t => TEMALAR[t].renk);
    panel.innerHTML = `
      <p class="dokun">${dokunmatik ? y.dokunmatik : y.dokun}</p>
      <p class="dokun-alt">${y.dokunAlt}</p>
      ${dokunmatik ? "" : `<p class="dokun-alt">${y.dokunFare}</p>`}
      <ul class="anahtar">
        <li><svg viewBox="0 0 44 26">${renkler.map((r, i) => `<circle cx="${7 + (i % 3) * 15}" cy="${6 + Math.floor(i / 3) * 14}" r="5" fill="${r}"/>`).join("")}</svg>${y.anahtarSoz}</li>
        <li><svg viewBox="0 0 44 14"><path d="M7 7H37" stroke="${TUGLA}" stroke-width="2.5"/><circle cx="7" cy="7" r="6" fill="${TUGLA}"/><circle cx="37" cy="7" r="6" fill="${TUGLA}"/></svg>${y.anahtarKarsi}</li>
        <li><svg viewBox="0 0 44 26">${renkler.slice(0, 3).map((r, i) => `<path d="M5 ${5 + i * 8}H39" stroke="${r}" stroke-width="1.6"/><circle cx="5" cy="${5 + i * 8}" r="3" fill="${r}"/><circle cx="39" cy="${5 + i * 8}" r="3" fill="${r}"/>`).join("")}</svg>${y.anahtarTekrar}</li>
        <li><svg viewBox="0 0 44 14"><circle cx="22" cy="7" r="2" fill="#A9ABA6"/></svg>${y.anahtarYok}</li>
      </ul>`;
  }
}

function yenile() {
  uzerinde = "";
  ipucuKapat();
  const y = YAZILAR[dil];
  document.documentElement.lang = dil;
  document.title = y.baslik;
  for (const ad of ["baslik", "altbaslik", "dipnot"]) document.getElementById(ad).textContent = y[ad];
  document.getElementById("bakis").innerHTML = Object.keys(BAKISLAR).map(b =>
    `<button data-bakis="${b}">${kupCiz(b)}<span>${y.soru[b]}<small></small></span></button>`).join("");
  // Geri düğmesi yazının üstünde duruyor.
  const geri = document.getElementById("geri");
  geri.hidden = !secili;
  geri.textContent = "← " + y.geri;
  for (const d of document.querySelectorAll("[data-dil]")) d.setAttribute("aria-pressed", d.dataset.dil === dil);
  yaziyiYaz();
  sahneyiKur();
  adlariKur();
  ciz();
}


// ---------- 7. DOKUNMA ----------

// Açık faciada hangi konu açık?
function acikKonu() {
  return vakaBul(secili) && acikSatir >= 0 ? DOSYALAR[secili].satirlar[acikSatir].tema : "";
}

// Her şeyi kapatıp başa dönüyor. Baktığım açı değişmiyor.
function kapat() {
  if (!secili) return;
  secili = "";
  uzerinde = "";
  acikSatir = -1;
  history.replaceState(null, "", "#");
  yenile();
}

// id: "soma" facia, "tema-hava" konu, "ses-isci" kişi, "soma/hava" tek bir söz.
function ac(id) {
  const [ad, tema] = id.split("/");
  // Açık olan söze bir daha basınca kapanıyor.
  if (tema && ad === secili && acikKonu() === tema) {
    kapat();
    return;
  }
  if (tema) {
    secili = ad;
    acikSatir = DOSYALAR[ad].satirlar.findIndex(s => s.tema === tema);
  } else {
    secili = id === secili ? "" : id;
    acikSatir = seciliTema() || seciliSes() ? 0 : -1;
  }
  panel.scrollTop = 0;
  history.replaceState(null, "", "#" + secili);
  yenile();
}

document.addEventListener("click", function (olay) {
  const git = olay.target.closest("[data-git]");
  const satir = olay.target.closest("[data-satir]");
  const bak = olay.target.closest("[data-bakis]");
  const dugme = olay.target.closest("[data-dil]");
  if (git) ac(git.dataset.git);
  if (bak) bakisSec(bak.dataset.bakis);
  if (olay.target.closest("#geri")) kapat();
  if (satir) {
    const i = Number(satir.dataset.satir);
    acikSatir = i === acikSatir ? -1 : i;
    yenile();
  }
  if (dugme) {
    dil = dugme.dataset.dil;
    try { localStorage.setItem("dil", dil); } catch (hata) { /* kaydedemezse sorun değil */ }
    yenile();
  }
});

document.addEventListener("keydown", function (olay) {
  if (olay.key === "Escape") kapat();
  // 1, 2, 3, 4: 3B, önden, yandan, üstten. Aynısına bir daha basınca karşı yüz.
  const ad = Object.keys(BAKISLAR)[Number(olay.key) - 1];
  if (ad && !olay.ctrlKey && !olay.metaKey && !olay.altKey) bakisSec(ad);
});

// Boş yere çift basınca ilk açıya ve ilk boya dönüyor.
tuval.addEventListener("dblclick", function (olay) {
  if (!enYakinSoz(olay, 18)) bakisaGit("ucboyut");
});

// Az oynadıysa dokunma, çok oynadıysa çevirme.
let basla = null;
tuval.addEventListener("pointerdown", function (olay) {
  if (olay.button !== 0) return;
  basla = { x: olay.clientX, y: olay.clientY };
  ipucuKapat();
});
window.addEventListener("pointerup", () => setTimeout(() => basla = null));

// ---------- TAŞIMA VE YAKLAŞMA ----------

// Orta tuşla (ya da sağ tuşla, ya da Shift basılıyken) sürükleyince kutuyu taşıyorum.
let tasima = null;

function sahnedeMi(olay) {
  return tuval.contains(olay.target) || etiketler.contains(olay.target);
}

document.addEventListener("pointerdown", function (olay) {
  const tasi = olay.button === 1 || olay.button === 2 || (olay.button === 0 && olay.shiftKey);
  if (!tasi || olay.pointerType === "touch" || !sahnedeMi(olay)) return;
  // Kütüphane bunu çevirme sanmasın.
  olay.stopPropagation();
  hareket = null;
  tasima = { x: olay.clientX, y: olay.clientY };
  ipucuKapat();
  tuval.style.cursor = "move";
}, true);

window.addEventListener("pointermove", function (olay) {
  if (!tasima) return;
  kayma.x += (olay.clientX - tasima.x) / kamera.zoom;
  kayma.y += (olay.clientY - tasima.y) / kamera.zoom;
  tasima = { x: olay.clientX, y: olay.clientY };
  ciz();
});
for (const tur of ["pointerup", "pointercancel", "blur"]) {
  window.addEventListener(tur, function () {
    if (!tasima) return;
    tasima = null;
    tuval.style.cursor = "";
  });
}
// Tarayıcının orta tuş kaydırması ve sağ tuş menüsü araya girmesin.
document.addEventListener("mousedown", olay => { if (olay.button === 1 && sahnedeMi(olay)) olay.preventDefault(); });
document.addEventListener("contextmenu", olay => { if (sahnedeMi(olay)) olay.preventDefault(); });

// Tekerlek farenin durduğu yere yaklaşıyor, ekranın ortasına değil.
document.addEventListener("wheel", function (olay) {
  if (!sahnedeMi(olay)) return;
  olay.preventDefault();
  olay.stopPropagation();
  hareket = null;
  ipucuKapat();
  const kutu = tuval.getBoundingClientRect();
  const eski = kamera.zoom;
  // Satır satır sayan farelerde adım küçük geliyor, 16 ile büyütüyorum.
  const adim = olay.deltaY * (olay.deltaMode === 1 ? 16 : 1);
  const yeni = Math.max(kontrol.minZoom, Math.min(kontrol.maxZoom, eski * Math.exp(-adim * 0.0014)));
  kayma.x -= (olay.clientX - kutu.left - kutu.width / 2) * (1 / eski - 1 / yeni);
  kayma.y -= (olay.clientY - kutu.top - kutu.height / 2) * (1 / eski - 1 / yeni);
  kamera.zoom = yeni;
  ciz();
}, { capture: true, passive: false });

// Fareyle üstüne gelme. Dokunmatikte üstüne gelme yok, orada basınca açılıyor.
tuval.addEventListener("pointermove", function (olay) {
  if (olay.pointerType === "touch" || basla || tasima || hareket) return;
  const bulunan = enYakinSoz(olay, 14);
  if (bulunan) ipucuAc(bulunan);
  else ipucuKapat();
});
tuval.addEventListener("pointerleave", ipucuKapat);

// Adların üstüne gelme. Klavyeyle gezerken de çalışıyor.
for (const tur of ["pointerover", "focusin"]) {
  etiketler.addEventListener(tur, function (olay) {
    const ad = olay.target.closest(".ad");
    if (ad && olay.pointerType !== "touch") katmaniGoster(ad.dataset.git);
  });
}
for (const tur of ["pointerout", "focusout"]) {
  etiketler.addEventListener(tur, () => katmaniGoster(""));
}
tuval.addEventListener("pointerup", function (olay) {
  if (!basla || Math.hypot(olay.clientX - basla.x, olay.clientY - basla.y) > 7) return;
  const yakin = enYakinSoz(olay, 18);
  const bulunan = yakin ? yakin.nokta.userData.git : "";
  // Boş yere basınca kapanıyor.
  if (!bulunan) {
    kapat();
    return;
  }
  // Yandan ya da üstten bakınca noktalar üst üste. O zaman tek sözü değil, bütün katmanı açıyorum.
  const [id, tema] = bulunan.split("/");
  if (bakisBul() === "yandan") ac("tema-" + tema);
  else if (bakisBul() === "ustten") ac(id);
  else ac(bulunan);
});

// Sergide ?masa=1 yazınca 90 saniye dokunulmazsa başa dönüyor.
if (location.search.includes("masa=1")) {
  let sayac;
  const kur = function () {
    clearTimeout(sayac);
    sayac = setTimeout(function () {
      kapat();
      bakisaGit("ucboyut");
    }, 90000);
  };
  for (const ad of ["pointerdown", "wheel"]) document.addEventListener(ad, kur);
  kur();
}


// ---------- 8. BAŞLANGIÇ ----------

try { if (localStorage.getItem("dil") === "en") dil = "en"; } catch (hata) { /* Türkçe açılsın */ }
if (location.search.includes("dil=en")) dil = "en";
if (location.search.includes("dil=tr")) dil = "tr";
secili = location.hash.replace("#", "");
if (!vakaBul(secili) && !TEMALAR[seciliTema()] && !SESLER.includes(seciliSes()) && secili !== "yeni") secili = "";
if (seciliTema() || seciliSes()) acikSatir = 0;
kameraKoy(BAKISLAR.ucboyut.yan, BAKISLAR.ucboyut.yukari);
yenile();
