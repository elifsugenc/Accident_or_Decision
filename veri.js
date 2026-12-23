// BÜTÜN METİNLER BURADA. Yazı değiştirmek için sadece bu dosyaya bakıyorum.
//
// Sonu "En" ile biten satırlar İngilizcesi. Türkçeyi değiştirirsem onu da değiştirmeyi unutma.
//
// Yeni vaka eklerken:
//   1. VAKALAR listesine adını ekle.
//   2. KAYNAKLAR'a haberin ya da raporun linkini ekle.
//   3. DOSYALAR'a dosyasını ekle. Soma'yı kopyalayıp değiştirmek en kolayı.
//
// Kendime kurallar:
//   - Kaynağı olmayan cümle yazma. İfade yoksa boş bırak, ekranda küçük gri nokta kalıyor.
//   - Kişi adı yazma, görevini yaz.
//   - "celiski" kimlerin sözü uyuşmuyor demek. Onlar tuğla rengi oluyor.
//   - Bilirkişi raporu bulamadığım yerde kim konuşuyorsa adını yaz (mesela Maden Mühendisleri Odası).
//   - Yapılacak: hepsini asıl bilirkişi raporlarıyla karşılaştır.

// Konular ve renkleri. Tuğla rengini kullanmıyorum, o uyuşmayan sözler için.
const TEMALAR = {
  uyari: { tr: "Ön uyarı", en: "Early warning", renk: "#F2C230" },
  hava: { tr: "Havalandırma", en: "Ventilation", renk: "#5FB4EA" },
  sensor: { tr: "Sensörler", en: "Sensors", renk: "#F08CC0" },
  kayit: { tr: "Kayıt", en: "Records", renk: "#A98BEB" },
  uretim: { tr: "Üretim", en: "Production", renk: "#F08A3C" },
  harita: { tr: "Harita", en: "Map", renk: "#C8A06A" },
  su: { tr: "Su", en: "Water", renk: "#5C97E6" },
  sondaj: { tr: "Sondaj", en: "Drilling", renk: "#A0A59A" },
  kadro: { tr: "Kadro", en: "Staff", renk: "#7CCB5F" },
  hazirlik: { tr: "Hazırlık", en: "Readiness", renk: "#2FC0A8" },
  denetim: { tr: "Denetim", en: "Inspection", renk: "#F6F3E8" },
  neden: { tr: "Neden", en: "Cause", renk: "#A3A69F" }
};

// Facialar, yıl sırasıyla. "kisa" varsa kutuda o yazıyor, uzun ad sığmıyor.
const VAKALAR = [
  { id: "armutcuk", ad: "Armutçuk", yil: 1983, olum: 103 },
  { id: "yeniceltek", ad: "Yeni Çeltek", yil: 1990, olum: 68 },
  { id: "kozlu", ad: "Kozlu", yil: 1992, olum: 263 },
  { id: "sorgun", ad: "Sorgun", yil: 1995, olum: 37 },
  { id: "kure", ad: "Küre", yil: 2004, olum: 19 },
  { id: "gediz", ad: "Gediz", yil: 2005, olum: 18 },
  { id: "dursunbey", ad: "Dursunbey", yil: 2006, olum: 17 },
  { id: "mustafakemalpasa", ad: "Mustafakemalpaşa", kisa: "M.Kemalpaşa", yil: 2009, olum: 19 },
  { id: "karadon", ad: "Karadon", yil: 2010, olum: 30 },
  { id: "soma", ad: "Soma", yil: 2014, olum: 301 },
  { id: "ermenek", ad: "Ermenek", yil: 2014, olum: 18 },
  { id: "sirvan", ad: "Şirvan", yil: 2016, olum: 16 },
  { id: "amasra", ad: "Amasra", yil: 2022, olum: 43 },
  { id: "gelik", ad: "Gelik", yil: 2026, olum: 3 },
  { id: "yeni", ad: "Yeni vaka", adEn: "New case", yil: "", bos: true }
];

// Konuşanların İngilizcesi. Yeni birini eklersem buraya da yazmam lazım.
const KIM_EN = {
  "Maden işçisi": "Miner",
  "Tanık işçi": "Witness, worker",
  "Tanık işçiler": "Witnesses, workers",
  "Tanıklar": "Witnesses",
  "Kurtulan işçi": "Surviving worker",
  "Vardiya amiri": "Shift supervisor",
  "Yönetim kurulu başkanı": "Chairman of the board",
  "Ocak sahibi": "Mine owner",
  "Ocak yöneticisi": "Mine manager",
  "Kurum genel müdür yardımcısı": "Deputy general manager of the state company",
  "Vardiya şefi, işçinin anlatımıyla": "Shift chief, in the worker's account",
  "İlk açıklamalar": "First statements",
  "Basına yansıyan iddia": "Claim in the press",
  "Maden Mühendisleri Odası": "Chamber of Mining Engineers",
  "İşçi derneği": "Workers' association",
  "Maden yüksek mühendisi": "Senior mining engineer",
  "Kurum yetkilileri": "Officials of the state company",
  "Bakanlık müfettişleri, bakanın açıklamasıyla": "Ministry inspectors, in the minister's statement",
  "O dönem çalışan işçi": "Worker at the mine at the time",
  "Oğlunu kaybeden baba": "Father who lost his son",
  "İşletme müdürü": "Mine manager",
  "Çalışma bakanı, 2010'da": "Minister of labour, in 2010",
  "Şirketin avukatları": "Lawyers of the company",
  "Bir sanık ve başka bir sanığın avukatı": "One defendant and the lawyer of another",
  "Sanıklar": "Defendants",
  "Tanık işçi, ateşleyici": "Witness, shot-firer",
  "Yargıtay": "Court of Cassation",
  "Teftiş raporları, Yargıtay kararında": "Inspection reports, in the Court of Cassation ruling",
  "Taşeron ortağı ve eski müessese müdürü": "Contractor partner and former mine director",
  "İş müfettişleri ve bir bilirkişi raporu": "Labour inspectors and one expert report",
  "İş müfettişleri": "Labour inspectors",
  "Savcılık": "Prosecutor's office"
};

// Haberler ve raporlar. Kısa adı aşağıda kullanıyorum.
const KAYNAKLAR = {
  cum2015: {
    ad: "Cumhuriyet, 16.04.2015: Soma davasında üçüncü duruşma",
    url: "https://www.cumhuriyet.com.tr/haber/soma-davasinda-ucuncu-durusma-patron-topu-bilirkisiye-atti-256207"
  },
  bia2015: {
    ad: "bianet: Soma davasında 4. duruşma",
    url: "https://bianet.org/haber/soma-da-tek-sorumlu-olen-muhendis-mehmet-efe-ymis-163876"
  },
  bia2015b: {
    ad: "bianet: Soma davası, \"İnsan Nakil Bantlarında Kömür Taşınıyordu\"",
    url: "https://bianet.org/haber/insan-nakil-bantlarinda-komur-tasiniyordu-170223"
  },
  bir2015: {
    ad: "BirGün: Soma davası tanığı, \"Ocakta çökme vardı\"",
    url: "https://www.birgun.net/haber/soma-davasi-tanigi-isci-kemal-eren-ocakta-cokme-vardi-98247"
  },
  dik1: {
    ad: "Diken: Soma ön bilirkişi raporu",
    url: "https://www.diken.com.tr/?p=56456"
  },
  dik2: {
    ad: "Diken: Soma ikinci bilirkişi raporu",
    url: "https://www.diken.com.tr/?p=84978"
  },
  med2026: {
    ad: "Medyascope, 13.05.2026: Soma maden faciasının 12. yılı",
    url: "https://medyascope.tv/2026/05/13/soma-maden-faciasinin-12-yili-aileler-hala-adalet-bekliyor/"
  },
  halk2026: {
    ad: "Halk TV: İzmir Bölge Adliye Mahkemesi'nden Soma kararı",
    url: "https://halktv.com.tr/gundem/izmir-bolge-adliye-mahkemesinden-soma-karari-1037086h"
  },
  ntv2022: {
    ad: "NTV, 04.11.2022: Amasra'da tanık işçilerin ifadeleri",
    url: "https://www.ntv.com.tr/turkiye/amasradaki-maden-faciasinda-tanik-iscilerin-ifadeleri-ortaya-cikti,o4tZg0W6a0e0Hf8HWJNgjA"
  },
  cum2022: {
    ad: "Cumhuriyet: TTK Genel Müdür Yardımcısı bilirkişi raporuyla çelişti",
    url: "https://www.cumhuriyet.com.tr/turkiye/ttk-genel-mudur-yardimcisi-muharrem-kiraz-bilirkisi-raporuyla-celisti-ongorumuz-havalandirmadan-kaynakli-bir-kaza-1999036"
  },
  bia2022: {
    ad: "bianet: Amasra bilirkişi ön raporu",
    url: "https://bianet.org/haber/amasra-tas-komuru-ocagi-yetersiz-ve-etkisiz-havalandirma-nedeniyle-patladi-269292"
  },
  ntv2025: {
    ad: "NTV, 24.03.2025: Amasra davasında karar",
    url: "https://www.ntv.com.tr/turkiye/amasra-maden-faciasi-davasinda-karar,PbsWa6V78k2TXu7zfxKDlg"
  },
  bia2015e: {
    ad: "bianet: Ermenek bilirkişi raporu",
    url: "https://bianet.org/haber/ermenek-te-devlet-ve-sirket-asli-kusurlu-162527"
  },
  cnn1: {
    ad: "CNN Türk: Ermenek davasında sanık ifadeleri",
    url: "https://www.cnnturk.com/turkiye/ermenek-sanigi-oglum-bana-baba-sen-katil-misin-diye-soruyor-466243"
  },
  cnn2: {
    ad: "CNN Türk: Ermenek davasında karar",
    url: "https://www.cnnturk.com/turkiye/ermenek-davasinda-karar-aciklandi-554170"
  },
  cum2025: {
    ad: "Cumhuriyet: Amasra'da kamu görevlilerine 3 yıl sonra dava",
    url: "https://www.cumhuriyet.com.tr/turkiye/43-isci-hayatini-kaybetmisti-ttk-genel-muduru-ve-kamu-gorevlilerine-3-yil-sonra-dava-acildi-2421774"
  },
  ere: {
    ad: "Ereğli Bülteni: \"Ocağın patlayacağını 6-7 ay önceden biliyorduk\"",
    url: "https://ereglibulteni.com/haber-detay/8/3683/%E2%80%9Cocagin-patlayacagini-6-7-ay-onceden-biliyorduk%E2%80%9D.htm"
  },
  deg: {
    ad: "Değişim Medya: 33 yıllık acı unutulmadı",
    url: "https://www.degisimmedya.com/33-yillik-aci-unutulmadi-22002-haber/"
  },
  hur1990: {
    ad: "Hürriyet, 09.02.1990 (Teknolojik Kazalar arşivi)",
    url: "https://teknolojikkazalar.org/show/article/46548a79139b9"
  },
  tek1990: {
    ad: "Teknolojik Kazalar Bilgi Sistemi: Yeni Çeltek 1990",
    url: "https://teknolojikkazalar.org/show_mine_accident/465ea259cb4b5"
  },
  mmo7: {
    ad: "Maden Mühendisleri Odası, Madencilik Bülteni 7, 1990",
    url: "https://api2.maden.org.tr/uploads/portal/resimler/ekler/a5876b450b45371_ek.pdf"
  },
  mmo16: {
    ad: "Maden Mühendisleri Odası, Madencilik Bülteni 16, 1992",
    url: "https://api.maden.org.tr/uploads/portal/resimler/ekler/eefb05091133486_ek.pdf"
  },
  mmo17: {
    ad: "Maden Mühendisleri Odası, Madencilik Bülteni 17, 1992",
    url: "https://maden.org.tr/uploads/portal/resimler/ekler/be278a9e02bed92_ek.pdf"
  },
  kozluyeniden: {
    ad: "Maden Mühendisleri Odası: Kozlu ocağının yeniden kazanılması",
    url: "https://maden.org.tr/uploads/portal/resimler/ekler/fa45151ccad6bf1_ek.pdf"
  },
  uid: {
    ad: "UİD-DER: Kozlu maden faciasını unutma",
    url: "https://uidder.org/kozlu_maden_faciasini_unutma.htm"
  },
  ayin1995: {
    ad: "Ayın Tarihi, 30.07.1995 (Teknolojik Kazalar arşivi)",
    url: "https://teknolojikkazalar.org/show/yearbook_entry/460a1c3d7f99b"
  },
  tek1995: {
    ad: "Teknolojik Kazalar Bilgi Sistemi: Sorgun 1995",
    url: "https://teknolojikkazalar.org/show_mine_accident/465f090a9a3be"
  },
  mil2014: {
    ad: "Milliyet: Sorgun'da 1995'i anlatan işçi",
    url: "https://www.milliyet.com.tr/yerel-haberler/yozgat/sorgun-belediye-baskani-simsek-ermenek-teki-facianin-benzeri-sorgun-da-yasanmadi-10448282"
  },
  kur1: {
    ad: "bianet: Maden yangınında 19 işçi öldü",
    url: "https://bianet.org/haber/maden-yangininda-19-isci-oldu-42732"
  },
  kur2: {
    ad: "Maden Mühendisleri Odası: Küre'de maden kazası, 2004",
    url: "https://api.maden.org.tr/uploads/portal/resimler/ekler/2fdab6559cdfa4f_ek.pdf"
  },
  kur3: {
    ad: "Medyaport: Küre raporu, milletvekili heyeti",
    url: "https://medyaport.net/2022/10/kader/"
  },
  ged1: {
    ad: "Haber 7: Gediz'de 18 madenciden kurtulan olmadı",
    url: "https://www.haber7.com/guncel/haber/87788-18-madenciden-kurtulan-olmadi"
  },
  ged2: {
    ad: "Hürriyet: Gediz'de grizu patlamasının sanıklarına ceza",
    url: "https://www.hurriyet.com.tr/gundem/grizu-patlamasinin-saniklarina-ceza-10973814"
  },
  ged3: {
    ad: "Internet Haber: 18 kişi öldü, dava tartışılıyor",
    url: "https://www.internethaber.com/18-kisi-oldu-dava-tartisiliyor-178730h.htm"
  },
  dur1: {
    ad: "Hürriyet, 02.06.2006: Dursunbey, 17 ölü",
    url: "https://www.hurriyet.com.tr/gundem/madende-gocuk-17-olu-4514440"
  },
  dur2: {
    ad: "bianet: 17 işçinin öldüğü madenin mühendisi serbest",
    url: "https://bianet.org/haber/17-iscinin-oldugu-madenin-muhendisi-serbest-81100"
  },
  dur3: {
    ad: "Bold Medya: aynı madende art arda iki kaza",
    url: "https://www.boldmedya.com/2021/06/14/yeniden-yargilanan-somanin-patronu-rahat-patron-korkmaz-burasi-turkiye/"
  },
  dur4: {
    ad: "Gazete Rüzgarlı: Dursunbey'in 10. yılı",
    url: "https://www.gazeteruzgarli.com/dursunbey-maden-katliaminin-10uncu-yili-cezasizlik-patronlari-cesaretlendiriyor/"
  },
  dur5: {
    ad: "Yeni Şafak: Dursunbey 2010, aynı ocakta 2006'da da 17 ölü",
    url: "https://www.yenisafak.com/gundem/dursunbeyde-grizu-faciasi-17-olu-243226"
  },
  mkp1: {
    ad: "Yargıtay 12. Ceza Dairesi, E. 2012/21104, 14.11.2013",
    url: "https://kazanci.com.tr/gunluk/12cd-2012-21104.htm"
  },
  mkp2: {
    ad: "Tekgıda-İş: 19 işçinin bedeli bu mu?",
    url: "https://www.tekgida.org.tr/19-iscinin-bedeli-bu-mu-13703/"
  },
  mkp3: {
    ad: "bianet: Bükköy Madencilik haberleri",
    url: "https://bianet.org/etiket/bukkoy-madencilik-12064"
  },
  mkp4: {
    ad: "Anayurt: Maden işçileri için adalet geç kaldı",
    url: "https://anayurtgazetesi.com/haber/12331510/maden-iscileri-icin-adalet-gec-kaldi"
  },
  kar1: {
    ad: "Milliyet: 12 dakikalık ihmal bilirkişi raporunda",
    url: "https://www.milliyet.com.tr/gundem/30-cana-mal-olan-12-dakikalik-ihmal-bilirkisi-raporunda-1430257"
  },
  kar2: {
    ad: "Son Dakika: Karadon davasında bilirkişi raporu",
    url: "https://www.sondakika.com/guncel/haber-zonguldak-taki-grizu-faciasina-iliskin-dava-5660017/"
  },
  kar3: {
    ad: "soL: İş Teftiş Kurulu'nun Karadon raporu",
    url: "https://haber.sol.org.tr/sonuncu-kavga/kader-degil-ttk-ve-taseron-kusurlu-haberi-31497"
  },
  kar4: {
    ad: "Dünya: Karadon bilirkişi raporu",
    url: "https://www.dunya.com/gundem/karadon039daki-patlamanin-nedeni-belli-oldu-haberi-124355"
  },
  kar5: {
    ad: "Onedio: Karadon davasında karar",
    url: "https://onedio.com/haber/zonguldak-taki-grizu-davasinda-karar-394090"
  },
  kar6: {
    ad: "Madencilik Türkiye, sayı 26: tartışılan bilirkişi raporu",
    url: "https://www.mtmagaza.com/wp-content/uploads/2018/05/Madencilik-Turkiye-Dergisi-Sayi-26-weds84f.pdf"
  },
  kar7: {
    ad: "Diken: Karadon'da altıncı rapor",
    url: "https://www.diken.com.tr/karadon-grizu-faciasinda-ancak-altinci-raporda-yetkililer-kusurlu-bulundu/"
  },
  sir1: {
    ad: "İSİG Meclisi: Şirvan davasında ilk duruşma",
    url: "http://isigmeclisi.org/18677-sirvanda-16-isci-can-verdi-7-sanik-ilk-durusmada-tahliye-edildi"
  },
  sir2: {
    ad: "MLSA: Şirvan davasında karar",
    url: "https://www.mlsaturkey.com/tr/sirvan-maden-faciasi-davasi-iki-kisiye-ceza-cinerin-sirketine-suc-duyurusu"
  },
  gel1: {
    ad: "Tempo Gazetesi: Başsavcılığın Gelik açıklaması",
    url: "https://www.tempogazetesi.com/cumhuriyet-bassavciligindan-gelikteki-maden-faciasina-iliskin-aciklama"
  },
  gel2: {
    ad: "Takvim, 25.10.2026: Gelik'te tutuklu sayısı 4",
    url: "https://www.takvim.com.tr/guncel/2026/10/25/zonguldaktaki-maden-patlamasinda-isletme-muduru-de-tutuklandi"
  }
};

// Facia dosyaları.
// Gediz ve Gelik çok kısa, kaynak az. Rapor bulursam ilk oraya ekleyeceğim.
const DOSYALAR = {
  armutcuk: {
    tarih: "7 Mart 1983",
    tarihEn: "7 March 1983",
    yer: "Armutçuk, Zonguldak",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olumNot: "Bazı kaynaklarda 102.",
    olumNotEn: "102 in some sources.",
    mahkeme: {
      metin: "Karar metni bulunamadı. Kurtulan bir işçi kimsenin hapse girmediğini söylüyor.",
      metinEn: "No ruling was found. A surviving worker says nobody went to prison.",
      kaynak: ["ere"]
    },
    satirlar: [
      {
        tema: "uyari",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Kurtulan işçi",
          metin: "Aylardır sıcaklık ve gaz biriktiğini, bir çavuşun patlamadan 5-10 dakika önce işçileri çıkarmak istediğini anlatıyor.",
          metinEn: "Says heat and gas had been building up for months, and that a foreman wanted to take the workers out 5-10 minutes before the explosion.",
          kaynak: ["ere"]
        },
        yonetim: {
          kim: "Vardiya şefi, işçinin anlatımıyla",
          metin: "Çavuşun uyarısını küçümsediği anlatılıyor.",
          metinEn: "Is said to have dismissed the foreman's warning.",
          kaynak: ["ere"]
        }
      },
      {
        tema: "hava",
        bilirkisi: {
          metin: "Havalandırma sistemi tümüyle ters kurulmuştu. Kirli havayı bile dışarı atmıyordu.",
          metinEn: "The ventilation system was built completely the wrong way round. It did not even remove the used air.",
          kaynak: ["deg"]
        }
      },
      {
        tema: "denetim",
        isci: {
          kim: "Kurtulan işçi",
          metin: "Müfettişlerin misafirhanede ağırlandığını, rapor yazıp gittiklerini anlatıyor.",
          metinEn: "Says inspectors were hosted in the guest house, wrote a report and left.",
          kaynak: ["ere"]
        }
      },
      {
        tema: "neden",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "İlk açıklamalar",
          metin: "Kazanın kaçınılmaz olduğu öne sürüldü.",
          metinEn: "The accident was said to be unavoidable.",
          kaynak: ["deg"]
        },
        bilirkisi: {
          metin: "Bir ihmaller zinciri. Kusur tümüyle işletmeye ait.",
          metinEn: "A chain of negligence. The fault lies entirely with the operator.",
          kaynak: ["deg"]
        }
      }
    ]
  },

  yeniceltek: {
    tarih: "7 Şubat 1990",
    tarihEn: "7 February 1990",
    yer: "Merzifon, Amasya",
    olay: "Grizu patlaması ve yangın",
    olayEn: "Firedamp explosion and fire",
    mahkeme: {
      metin: "Üç yönetici tutuklandı, sanıklar bir ay sonra serbest kaldı. İş mahkemesi şirketi yaklaşık 7 milyar lira manevi tazminata mahkûm etti.",
      metinEn: "Three managers were arrested, and the defendants were released a month later. A labour court ordered the company to pay about 7 billion lira in damages.",
      kaynak: ["tek1990"]
    },
    satirlar: [
      {
        tema: "uyari",
        isci: {
          kim: "Basına yansıyan iddia",
          metin: "O gün gazın tehlikeli düzeyde ölçüldüğü, işçilerin yine de galerilere gönderildiği öne sürüldü. Kimin söylediği yazmıyor.",
          metinEn: "It was claimed that gas was measured at a dangerous level that day and workers were still sent in. The source does not say who claimed it.",
          kaynak: ["hur1990"]
        }
      },
      {
        tema: "kadro",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Yönetim kurulunda madenle ilgisi olmayan kişiler vardı. Ocaktaki beş mühendisin en kıdemlisi üç aylıktı.",
          metinEn: "The board included people with no link to mining. Of the five engineers at the mine, the longest serving had been there three months.",
          kaynak: ["mmo7"]
        }
      },
      {
        tema: "denetim",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Yaklaşık 2.500 işletmeyi denetleyecek yalnızca 15 maden mühendisi vardı.",
          metinEn: "There were only 15 mining engineers to inspect about 2,500 sites.",
          kaynak: ["mmo7"]
        }
      },
      {
        tema: "neden",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Grizu patlaması, ardından büyük olasılıkla kömür tozu patlaması. Kömür kendiliğinden yanmaya yatkındı.",
          metinEn: "A firedamp explosion, probably followed by a coal dust explosion. The coal was prone to igniting by itself.",
          kaynak: ["mmo7"]
        }
      }
    ]
  },

  kozlu: {
    tarih: "3 Mart 1992",
    tarihEn: "3 March 1992",
    yer: "Kozlu, Zonguldak",
    olay: "Grizu ve kömür tozu patlaması. Son iki madenciye 1997'de ulaşıldı.",
    olayEn: "Firedamp and coal dust explosion. The last two miners were reached in 1997.",
    olayKaynak: ["kozluyeniden"],
    mahkeme: {
      metin: "Taranan kaynaklarda bir mahkeme kararı bulunamadı.",
      metinEn: "No court ruling was found in the sources checked.",
      kaynak: []
    },
    satirlar: [
      {
        tema: "sensor",
        celiski: ["isci", "bilirkisi"],
        isci: {
          kim: "İşçi derneği",
          metin: "Metan kritik seviyeyi aştığı halde ocağın saatlerce boşaltılmadığını, işçilere haber verilmediğini öne sürüyor.",
          metinEn: "Claims that methane passed the critical level, but the mine was not evacuated for hours and workers were not told.",
          kaynak: ["uid"]
        },
        bilirkisi: {
          kim: "Maden yüksek mühendisi",
          metin: "Ocakta 28 otomatik metan istasyonu olduğunu, hiçbirinin önceden alarm vermediğini yazıyor.",
          metinEn: "Writes that there were 28 automatic methane stations and none of them gave an alarm beforehand.",
          kaynak: ["mmo17"]
        }
      },
      {
        tema: "uyari",
        isci: {
          kim: "İşçi derneği",
          metin: "Yaklaşık 10 gün önce sıcaklığın yükseldiğini, bunun tutanağa geçtiğini ama önlem alınmadığını öne sürüyor.",
          metinEn: "Claims the temperature rose about 10 days earlier, that this was put on record, and that nothing was done.",
          kaynak: ["uid"]
        }
      },
      {
        tema: "hava",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Ocağın tasarımı, bölümlerin birbirinden bağımsız havalandırılması ilkesine uymuyordu.",
          metinEn: "The design of the mine did not follow the principle of ventilating its sections separately.",
          kaynak: ["mmo17"]
        }
      },
      {
        tema: "uretim",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Kök neden yıllarca ertelenen yatırımlar ve aşırı üretim baskısı.",
          metinEn: "The root cause was investment put off for years and heavy pressure to produce.",
          kaynak: ["mmo16"]
        }
      },
      {
        tema: "hazirlik",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Toz patlamasına karşı önlem yoktu. Kişisel maske yoktu, tahliyeden kimin sorumlu olduğu belirsizdi.",
          metinEn: "There were no measures against dust explosions and no personal masks. It was unclear who was responsible for evacuation.",
          kaynak: ["mmo17"]
        }
      },
      {
        tema: "neden",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Maden işçisi",
          metin: "Yeni denenen delme-patlatma yönteminin patlamayı tetiklediğini öne sürüyor.",
          metinEn: "Claims that a new drill-and-blast method being tried out set off the explosion.",
          kaynak: ["uid"]
        },
        yonetim: {
          kim: "Kurum yetkilileri",
          metin: "Bu iddiayı yalanladı.",
          metinEn: "Denied this claim.",
          kaynak: ["uid"]
        },
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Biriken gaz bilinmeyen bir nedenle tutuştu, gaz ve toz bulutları zincirleme yandı.",
          metinEn: "Gas that had built up was ignited by an unknown cause, and clouds of gas and dust burned in a chain.",
          kaynak: ["mmo17"]
        }
      }
    ]
  },

  sorgun: {
    tarih: "26 Mart 1995",
    tarihEn: "26 March 1995",
    yer: "Sorgun, Yozgat",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["tek1995"],
    olumNot: "Kaynaklara göre 37 ile 40 arasında.",
    olumNotEn: "Between 37 and 40, depending on the source.",
    mahkeme: {
      metin: "Taranan kaynaklarda bir mahkeme kararı bulunamadı.",
      metinEn: "No court ruling was found in the sources checked.",
      kaynak: []
    },
    satirlar: [
      {
        tema: "denetim",
        bilirkisi: {
          kim: "Bakanlık müfettişleri, bakanın açıklamasıyla",
          metin: "Ocak 19 kez denetlendi, 22 ay kapatma cezası aldı, önlem yine alınmadı. İşveren kusurlu bulundu.",
          metinEn: "The mine was inspected 19 times and given a 22-month closure penalty, and still no measures were taken. The employer was found at fault.",
          kaynak: ["ayin1995"]
        }
      },
      {
        tema: "neden",
        isci: {
          kim: "O dönem çalışan işçi",
          metin: "Olayın toz patlaması olduğunu söylüyor.",
          metinEn: "Says it was a dust explosion.",
          kaynak: ["mil2014"]
        }
      }
    ]
  },

  kure: {
    tarih: "8 Eylül 2004",
    tarihEn: "8 September 2004",
    yer: "Küre, Kastamonu",
    olay: "Bakır ocağında yangın",
    olayEn: "Fire in a copper mine",
    olayKaynak: ["kur1"],
    mahkeme: {
      metin: "Taranan kaynaklarda karar bulunamadı.",
      metinEn: "No ruling was found in the sources checked.",
      kaynak: []
    },
    satirlar: [
      {
        tema: "hazirlik",
        isci: {
          kim: "Kurtulan işçi",
          metin: "Yerin altında üç saat mahsur kaldığını anlatıyor.",
          metinEn: "Says he was trapped underground for three hours.",
          kaynak: ["kur1"]
        },
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Acil kurtarma planı ve ekipleri yetersizdi. Kişisel gaz maskesi bulundurulmalıydı.",
          metinEn: "Rescue plans and teams were inadequate. Personal gas masks should have been available.",
          kaynak: ["kur2"]
        }
      },
      {
        tema: "sensor",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Haberleşme, izleme ve kontrol sistemleri yetersizdi.",
          metinEn: "Communication, monitoring and control systems were inadequate.",
          kaynak: ["kur2"]
        }
      },
      {
        tema: "denetim",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Yaklaşık 150 kişilik kadro 24.000'den fazla ruhsatı takip edemez.",
          metinEn: "About 150 staff cannot follow more than 24,000 licences.",
          kaynak: ["kur2"]
        }
      },
      {
        tema: "neden",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "Yangın 150 metrelik dikey bantta başladı, 900 metrelik bant sistemine yayıldı. Bir milletvekili heyeti ise ocakta olmaması gereken yanıcı bir maddeden söz ediyor.",
          metinEn: "The fire began on a 150 m vertical belt and spread along 900 m of belts. A group of MPs instead points to a flammable material that should not have been in the mine.",
          kaynak: ["kur2", "kur3"]
        }
      }
    ]
  },

  gediz: {
    tarih: "21 Nisan 2005",
    tarihEn: "21 April 2005",
    yer: "Gediz, Kütahya",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["ged2"],
    mahkeme: {
      metin: "Altı şirket görevlisine 6 ay ile 2 yıl 1 ay arasında hapis.",
      metinEn: "Six company staff were sentenced to between 6 months and 2 years 1 month.",
      kaynak: ["ged2", "ged3"]
    },
    satirlar: [
      {
        tema: "neden",
        isci: {
          kim: "Kurtulan işçi",
          metin: "Yemek vaktinde önünden bir ateş topu geçtiğini, ardından patlama olduğunu anlatıyor.",
          metinEn: "Says a fireball passed in front of him at mealtime, then came the explosion.",
          kaynak: ["ged1"]
        },
        yonetim: {
          kim: "Bir sanık ve başka bir sanığın avukatı",
          metin: "Kusur oranlarının unvana göre dağıtıldığını, raporun yetersiz olduğunu söylediler. Mahkeme yeni rapor istemedi.",
          metinEn: "Said fault was shared out by job title and that the report was inadequate. The court did not order a new one.",
          kaynak: ["ged3"]
        }
      }
    ]
  },

  dursunbey: {
    tarih: "1 Haziran 2006",
    tarihEn: "1 June 2006",
    yer: "Odaköy, Dursunbey, Balıkesir",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["dur1", "dur5"],
    olumNot: "İkisinin ilk iş günüydü.",
    olumNotEn: "It was the first working day of two of them.",
    mahkeme: {
      metin: "Başmühendis tutuksuz yargılandı. Taranan kaynaklarda sonuç bulunamadı.",
      metinEn: "The chief engineer was tried without detention. No outcome was found in the sources checked.",
      kaynak: ["dur2"]
    },
    satirlar: [
      {
        tema: "hava",
        bilirkisi: {
          metin: "Ocağın havalandırması yetersizdi.",
          metinEn: "Ventilation in the mine was inadequate.",
          kaynak: ["dur3"]
        }
      },
      {
        tema: "neden",
        yonetim: {
          kim: "Şirketin avukatları",
          metin: "Tutuklanan başmühendisin suçsuz olduğunu savundular.",
          metinEn: "Argued that the arrested chief engineer was not guilty.",
          kaynak: ["dur2"]
        },
        bilirkisi: {
          metin: "Elektrik kabloları grizuya karşı korumalı değildi. Patlama bundan çıkmış olabilir.",
          metinEn: "The electric cables were not firedamp-proof. This may have caused the explosion.",
          kaynak: ["dur3"]
        }
      },
      {
        tema: "kayit",
        yonetim: {
          kim: "Çalışma bakanı, 2010'da",
          metin: "Aynı ocak 2010'da yeniden patladı. 2006 raporu sorulunca o raporu bilmediğini söyledi.",
          metinEn: "The same mine exploded again in 2010. Asked about the 2006 report, he said he did not know it.",
          kaynak: ["dur4"]
        }
      }
    ]
  },

  mustafakemalpasa: {
    tarih: "10 Aralık 2009",
    tarihEn: "10 December 2009",
    yer: "Bükköy, Mustafakemalpaşa, Bursa",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["mkp1"],
    mahkeme: {
      metin: "2011'de 5 yıl ile 6 yıl 8 ay arası hapis. Yargıtay 2013'te bozdu: taksir değil, olası kast. Yeni davada ceza 16 yıl 8 ay oldu, üç sanığınki daha düşük kaldı.",
      metinEn: "Prison terms of 5 years to 6 years 8 months in 2011. Overturned in 2013: not negligence but probable intent. The new sentence was 16 years 8 months, lower for three defendants.",
      kaynak: ["mkp2", "mkp1", "mkp4"]
    },
    satirlar: [
      {
        tema: "sensor",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Tanık işçi",
          metin: "Ölçüm cihazının şarjı çoğu zaman bitikti, ölçmeden patlatma yapılıyordu.",
          metinEn: "The gas meter was usually out of charge, so they blasted without measuring.",
          kaynak: ["mkp1"]
        },
        yonetim: {
          kim: "Sanıklar",
          metin: "Ölen ateşçinin cihazı yanına almadığını, ölçüm yapmadığını söylediler.",
          metinEn: "Said the shot-firer who died had not taken the meter with him and had not measured.",
          kaynak: ["mkp2"]
        },
        bilirkisi: {
          metin: "Ocakta gaz dedektörü ve erken uyarı sistemi yoktu.",
          metinEn: "The mine had no gas detector or early warning system.",
          kaynak: ["mkp1"]
        }
      },
      {
        tema: "uyari",
        isci: {
          kim: "Tanık işçi",
          metin: "Metan olduğunu yukarıya bildirdiklerini ama bir şey yapılmadığını anlatıyor.",
          metinEn: "Says they reported methane to their superior, but nothing was done.",
          kaynak: ["mkp1"]
        }
      },
      {
        tema: "hava",
        bilirkisi: {
          metin: "Hava boruları 15-20 cm idi, en az 40 cm olmalıydı.",
          metinEn: "The air pipes were 15-20 cm wide and should have been at least 40 cm.",
          kaynak: ["mkp1"]
        }
      },
      {
        tema: "kayit",
        bilirkisi: {
          kim: "Yargıtay",
          metin: "Metan 2006'dan beri biliniyordu ama defterlere yazılmadı.",
          metinEn: "Methane had been known since 2006 but was not written in the logbooks.",
          kaynak: ["mkp4"]
        }
      },
      {
        tema: "denetim",
        bilirkisi: {
          kim: "Teftiş raporları, Yargıtay kararında",
          metin: "Aynı eksikler 1990'dan beri defalarca yazıldı, bazıları giderilmedi.",
          metinEn: "The same faults had been reported again and again since 1990. Some were never fixed.",
          kaynak: ["mkp1"]
        }
      },
      {
        tema: "kadro",
        bilirkisi: {
          kim: "Maden Mühendisleri Odası",
          metin: "O vardiyada maden mühendisi yoktu.",
          metinEn: "There was no mining engineer on that shift.",
          kaynak: ["mkp3"]
        }
      },
      {
        tema: "neden",
        bilirkisi: {
          kim: "İş müfettişleri",
          metin: "Kusurun yüzde 70'i işverende, yüzde 30'u vardiya çavuşunda.",
          metinEn: "70 percent of the fault lies with the employer, 30 percent with the shift foreman.",
          kaynak: ["mkp1"]
        }
      }
    ]
  },

  karadon: {
    tarih: "17 Mayıs 2010",
    tarihEn: "17 May 2010",
    yer: "Karadon, Zonguldak",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["kar2"],
    mahkeme: {
      metin: "Beş kişiye 5 ile 10 yıl arası hapis, 23 kişiye beraat.",
      metinEn: "Five people were sentenced to 5 to 10 years, 23 were acquitted.",
      kaynak: ["kar5"]
    },
    satirlar: [
      {
        tema: "uyari",
        bilirkisi: {
          metin: "Metan 12 dakikada yüzde 4'e çıktı. İkinci rapor, izleme merkezinin aşağıya neden haber vermediğini soruyor.",
          metinEn: "Methane rose to 4 percent in 12 minutes. The second report asks why the monitoring centre did not warn those below.",
          kaynak: ["kar2", "kar1"]
        }
      },
      {
        tema: "sensor",
        bilirkisi: {
          metin: "Gaz yükseldiğinde ocakta hiçbir alarm çalmadı. Uyarı için yeterli zaman vardı.",
          metinEn: "No alarm sounded in the mine when the gas rose. There was enough time for a warning.",
          kaynak: ["kar4"]
        }
      },
      {
        tema: "hava",
        bilirkisi: {
          kim: "İş müfettişleri",
          metin: "Hava hızı yetersizdi, hava kapıları güvenli değildi.",
          metinEn: "Air speed was too low and the air doors were not safe.",
          kaynak: ["kar3"]
        }
      },
      {
        tema: "hazirlik",
        bilirkisi: {
          kim: "İş müfettişleri ve bir bilirkişi raporu",
          metin: "Müfettişlere göre işçilere maske verilmemişti. Bir bilirkişi raporuna göre ise işçiler maske almayarak ihmalkâr davrandı.",
          metinEn: "Inspectors say the workers were not given masks. An expert report says they were careless not to take one.",
          kaynak: ["kar3", "kar2"]
        }
      },
      {
        tema: "neden",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "Taşeron ortağı ve eski müessese müdürü",
          metin: "Taşeron, ocağı devlet kurumunun denetlediğini söylüyor. Müdür, sorumluluğun taşeronda olduğunu söylüyor.",
          metinEn: "The contractor says the state company controlled the mine. The director says the contractor was responsible.",
          kaynak: ["kar5"]
        },
        bilirkisi: {
          metin: "Altı rapor yazıldı. Biri ölen iki mühendisi kusurlu, 28 sanığı kusursuz buldu. Altıncısı taşeronu ve müdürü kusurlu buldu.",
          metinEn: "Six reports were written. One blamed two engineers who died and cleared all 28 defendants. The sixth blamed the contractor and the director.",
          kaynak: ["kar6", "kar7"]
        }
      }
    ]
  },

  soma: {
    tarih: "13 Mayıs 2014",
    tarihEn: "13 May 2014",
    yer: "Soma, Manisa",
    olay: "Yer altında yangın ve karbonmonoksit zehirlenmesi",
    olayEn: "Underground fire and carbon monoxide poisoning",
    mahkeme: {
      metin: "Şirket davası 2022'de kesinleşti: yönetim kurulu başkanına bilinçli taksirden 20 yıl. Kamu görevlilerinin dosyası 2026'da yeniden istinafa gönderildi.",
      kaynak: ["med2026", "halk2026"],
      metinEn: "The company case became final in 2022: 20 years for the chairman of the board, for conscious negligence. The case of the public officials was sent back to the appeal court in 2026."
    },
    satirlar: [
      {
        tema: "hava",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Maden işçisi",
          metin: "Panonun aşırı sıcak olduğunu emniyetçilere söylediklerini, oksijenin yeterli olduğu yanıtını aldıklarını anlatıyor.",
          alinti: "Havalandırma yok derecede azdı.",
          kaynak: ["cum2015"],
          metinEn: "Says they told the safety staff that the panel was extremely hot, and were told there was enough oxygen.",
          alintiEn: "There was next to no ventilation."
        },
        yonetim: {
          kim: "Vardiya amiri",
          metin: "Havalandırmayla ilgili bir şikâyet olmadığını söylüyor.",
          kaynak: ["bia2015"],
          metinEn: "Says there were no complaints about ventilation."
        },
        bilirkisi: {
          metin: "Ocak büyürken havalandırma yeniden düzenlenmedi. 428 numaralı sensörde sıcaklık 6-13 Mayıs arasında 46 dereceye çıktı.",
          kaynak: ["dik2", "dik1"],
          metinEn: "The mine grew but its ventilation was not redesigned. Sensor 428 rose to 46 degrees between 6 and 13 May."
        }
      },
      {
        tema: "sensor",
        celiski: ["yonetim", "bilirkisi"],
        isci: {
          kim: "Tanık işçi",
          metin: "Tabandan gaz sızdığı için kül basan iki kişi gördüğünü anlatıyor.",
          kaynak: ["bir2015"],
          metinEn: "Says he saw two people spreading ash because gas was leaking from the floor."
        },
        yonetim: {
          kim: "Vardiya amiri",
          metin: "Sıcaklık sensörünün yerini bilmediğini, sensörlerin neye göre eksik sayıldığını da bilmediğini söylüyor.",
          kaynak: ["bia2015"],
          metinEn: "Says he did not know where the temperature sensor was, or on what basis sensors were called missing."
        },
        bilirkisi: {
          metin: "Gaz sensörlerinin büyük bölümü arızalıydı. Karbonmonoksit marttan itibaren 50 ppm sınırını defalarca aştı.",
          kaynak: ["dik2", "dik1"],
          metinEn: "Most of the gas sensors were faulty. From March on, carbon monoxide passed the 50 ppm limit many times."
        }
      },
      {
        tema: "kayit",
        yonetim: {
          kim: "Vardiya amiri",
          metin: "Elle ölçtüğünü, sonuçları deftere geçirmediğini söylüyor.",
          alinti: "Yazmaya kalksam defter yetişmezdi",
          kaynak: ["bia2015"],
          metinEn: "Says he measured by hand and did not write the results in the logbook.",
          alintiEn: "If I tried to write it all down, the book would not be enough"
        },
        bilirkisi: {
          metin: "15 günde bir yazılması gereken deftere en son 24 Şubat ve 9 Nisan'da yazılmış. Karbonmonoksit artışı tek bir notta geçiyor.",
          kaynak: ["dik1"],
          metinEn: "The logbook had to be filled in every 15 days. The last entries were on 24 February and 9 April. Only one note mentions a rise in carbon monoxide."
        }
      },
      {
        tema: "uretim",
        isci: {
          kim: "Tanık işçi",
          metin: "Daha fazla kömür için acele edildiğini, eksik malzemeyi bildirdikleri halde tamamlanmadığını anlatıyor.",
          kaynak: ["bir2015"],
          metinEn: "Says they were rushed to dig more coal, and that missing materials were reported but never supplied."
        },
        bilirkisi: {
          metin: "Üretim, programın yaklaşık 2,5 katına kadar çıktı. 2017'ye kadar çıkarılacak kömür üç yıl erken çıkarıldı.",
          kaynak: ["dik2"],
          metinEn: "Production reached about 2.5 times the plan. Coal due by 2017 was taken out three years early."
        }
      },
      {
        tema: "hazirlik",
        bilirkisi: {
          metin: "Tahliye planı yoktu. Gaz maskeleri kurallara uygun aralıklarla kontrol edilmedi.",
          kaynak: ["dik2"],
          metinEn: "There was no evacuation plan. Gas masks were not checked at the required intervals."
        }
      },
      {
        tema: "denetim",
        isci: {
          kim: "Kurtulan işçi",
          metin: "Müfettişin geleceğinin önceden bilindiğini, ocağın toplandığını, normalde olmayan yemek masalarının kurulduğunu anlatıyor.",
          kaynak: ["bia2015b"],
          metinEn: "Says they knew in advance when inspectors would come: the mine was tidied and dining tables that were never there were set up."
        },
        bilirkisi: {
          metin: "Bakanlık müfettişleri ve maden idaresi yetkilileri de asli kusurlu bulundu.",
          kaynak: ["dik2"],
          metinEn: "Ministry inspectors and officials of the mining authority were also found primarily at fault."
        }
      },
      {
        tema: "neden",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "Yönetim kurulu başkanı",
          metin: "Kazanın neden olduğunu hâlâ bilmediklerini, raporun ocağa girilmeden yazıldığını söylüyor.",
          kaynak: ["cum2015"],
          metinEn: "Says they still do not know why the accident happened, and that the report was written without entering the mine."
        },
        bilirkisi: {
          metin: "Kaza önlenebilirdi. Kömür kendiliğinden yandı, açığa çıkan ısı uzaklaştırılmadı.",
          kaynak: ["dik2", "dik1"],
          metinEn: "The accident was preventable. The coal ignited by itself and the heat was not removed."
        }
      }
    ]
  },

  ermenek: {
    tarih: "28 Ekim 2014",
    tarihEn: "28 October 2014",
    yer: "Ermenek, Karaman",
    olay: "Eski ocakta biriken suyun galerileri basması",
    olayEn: "Water from an old mine flooded the galleries",
    mahkeme: {
      metin: "İlk derece mahkemesi ocak sahibine 13 yıl 9 ay hapis verdi.",
      kaynak: ["cnn2"],
      metinEn: "The court of first instance gave the mine owner 13 years and 9 months in prison."
    },
    satirlar: [
      {
        tema: "harita",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "Ocak sahibi",
          metin: "Eski ocağın haritasını ruhsat sahibi firmadan istediğini, verilmediğini söylüyor.",
          kaynak: ["cnn1"],
          metinEn: "Says he asked the licence holder for the map of the old mine and never got it."
        },
        bilirkisi: {
          metin: "Ocak sahibi sözleşme sırasında eski haritaları istemedi. Ruhsat sahibi de haritaları saklamadı ve vermedi.",
          kaynak: ["bia2015e"],
          metinEn: "The mine owner did not ask for the old maps when signing. The licence holder did not keep them or hand them over."
        }
      },
      {
        tema: "su",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "Ocak yöneticisi",
          metin: "Birçok noktadan su damladığını, bunu doğal bulduğunu, suyu tattığını ama analize göndermediğini söylüyor.",
          kaynak: ["cnn1"],
          metinEn: "Says water was dripping from many points, that he found this natural, tasted it, and did not send it for analysis."
        },
        bilirkisi: {
          metin: "Su, eski göçükte uzun süre birikmiş suydu. Eski ocakla arada güvenli mesafe bırakılmadı.",
          kaynak: ["bia2015e"],
          metinEn: "The water had been collecting in the old workings for a long time. No safe distance was left."
        }
      },
      {
        tema: "sondaj",
        celiski: ["yonetim", "bilirkisi"],
        isci: {
          kim: "Tanıklar",
          metin: "Yalnızca kısa delikler açıldığını, bunların en çok 3 metre olduğunu anlatıyorlar.",
          kaynak: ["bia2015e"],
          metinEn: "Say that only short holes were drilled, 3 metres at most."
        },
        yonetim: {
          kim: "Ocak yöneticisi",
          metin: "Makine olsa da sonucun değişmeyeceğini savunuyor.",
          alinti: "Sondaj makinası olsa bile bu olay olacaktı",
          kaynak: ["cnn1"],
          metinEn: "Argues that a machine would not have changed the result.",
          alintiEn: "Even with a drilling machine this would have happened"
        },
        bilirkisi: {
          metin: "25 metre ve üzeri bir sondaj suyu gösterir, önlem alınabilirdi.",
          kaynak: ["bia2015e"],
          metinEn: "Drilling 25 metres or more would have shown the water, and precautions could have been taken."
        }
      },
      {
        tema: "hazirlik",
        bilirkisi: {
          metin: "Yılda en az bir tatbikat yapıldığına dair kayıt bulunamadı. Çıkışı bilen işçiler çalışılmadığı için panikledi.",
          kaynak: ["bia2015e"],
          metinEn: "No record was found of even one drill a year. Workers knew the exits but panicked because they had never practised."
        }
      },
      {
        tema: "denetim",
        bilirkisi: {
          metin: "2009'dan kazaya kadar gelen heyetler haritadaki eksiği görmedi ya da üstüne gitmedi. Ocağın yeniden açılması 5 Eylül 2014'te onaylandı.",
          kaynak: ["bia2015e"],
          metinEn: "From 2009 until the accident, inspection teams did not notice the gap in the map or did not follow it up. Reopening was approved on 5 September 2014."
        }
      }
    ]
  },

  sirvan: {
    tarih: "17 Kasım 2016",
    tarihEn: "17 November 2016",
    yer: "Madenköy, Şirvan, Siirt",
    olay: "Açık bakır ocağında toprak kayması",
    olayEn: "Landslide in an open-pit copper mine",
    olayKaynak: ["sir2"],
    mahkeme: {
      metin: "2023'te iki yetkiliye 11 yıl 1 ay ve 8 yıl 4 ay hapis, dokuz kişiye beraat. Mahkeme şirketin eski yetkilileri için suç duyurusunda bulundu.",
      metinEn: "In 2023 two officials got 11 years 1 month and 8 years 4 months, nine people were acquitted. The court filed a complaint against former company officials.",
      kaynak: ["sir2"]
    },
    satirlar: [
      {
        tema: "uyari",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Oğlunu kaybeden baba",
          metin: "İki ay önce sahaya gittiklerini, çatlağın orada olduğunu söylüyor.",
          metinEn: "Says they went to the site two months earlier and the crack was already there.",
          kaynak: ["sir1"]
        },
        yonetim: {
          kim: "İşletme müdürü",
          metin: "Olaydan önce hiç çatlak olmadığını söylüyor.",
          metinEn: "Says there was no crack before the event.",
          kaynak: ["sir1"]
        },
        bilirkisi: {
          metin: "Önceki raporlara göre çatlak vardı. Taşeronlar ana firmayı uyarmıştı.",
          metinEn: "Earlier reports say there was a crack. The subcontractors had warned the main company.",
          kaynak: ["sir1"]
        }
      },
      {
        tema: "neden",
        celiski: ["yonetim", "bilirkisi"],
        yonetim: {
          kim: "İşletme müdürü",
          metin: "Yağmurun yol açtığı bir doğal afet olduğunu savunuyor.",
          metinEn: "Argues it was a natural disaster caused by rain.",
          kaynak: ["sir1"]
        },
        bilirkisi: {
          metin: "Ocak planı eksikti. Yamaçtaki toprağın riski hiç hesaplanmamıştı.",
          metinEn: "The mine plan was incomplete. The risk of the soil on the slope had never been calculated.",
          kaynak: ["sir2"]
        }
      }
    ]
  },

  amasra: {
    tarih: "14 Ekim 2022",
    tarihEn: "14 October 2022",
    yer: "Amasra, Bartın",
    olay: "Metan ve kömür tozu patlaması",
    olayEn: "Methane and coal dust explosion",
    mahkeme: {
      metin: "24 Mart 2025'te 20 sanığa 17 yıla kadar hapis verildi, 3 sanık beraat etti. Olaydan üç yıl sonra 10 kamu görevlisine de dava açıldı.",
      kaynak: ["ntv2025", "cum2025"],
      metinEn: "On 24 March 2025, 20 defendants got prison sentences of up to 17 years and 3 were acquitted. Ten public officials were also put on trial three years after the explosion."
    },
    satirlar: [
      {
        tema: "hava",
        celiski: ["isci", "yonetim", "bilirkisi"],
        isci: {
          kim: "Tanık işçiler",
          metin: "Yeterli hava olmadığını, vantilatörlerin etkisini yitirdiğini, izin döneminde değişeceğinin söylendiğini anlatıyorlar.",
          kaynak: ["ntv2022"],
          metinEn: "Say there was not enough air, the fans had lost their power, and they were told the fans would be replaced during the holiday break."
        },
        yonetim: {
          kim: "Kurum genel müdür yardımcısı",
          metin: "Kapasitenin 11.500 m³, ihtiyacın 3.750 m³ olduğunu, kazanın havalandırmadan kaynaklanmadığını söylüyor.",
          kaynak: ["cum2022"],
          metinEn: "Says the capacity was 11,500 m³ against a need of 3,750 m³, and that ventilation did not cause the accident."
        },
        bilirkisi: {
          metin: "En temel etken yetersiz ve etkisiz havalandırma. Planlanan iyileştirmeler yapılmadı.",
          kaynak: ["cum2022", "bia2022"],
          metinEn: "The most basic factor was poor and ineffective ventilation. Planned improvements were not made."
        }
      },
      {
        tema: "sensor",
        celiski: ["isci", "yonetim"],
        isci: {
          kim: "Tanık işçiler",
          metin: "Sensörlerin kömür alınan yere uzak olduğunu, bu yüzden düşük değer gösterdiğini anlatıyorlar.",
          kaynak: ["ntv2022"],
          metinEn: "Say the sensors were far from where the coal was cut, so they showed low values."
        },
        yonetim: {
          kim: "Kurum genel müdür yardımcısı",
          metin: "182 sensör olduğunu, 42'sinin metan ölçtüğünü, düzenli kalibre edildiklerini söylüyor.",
          kaynak: ["cum2022"],
          metinEn: "Says there were 182 sensors, 42 of them for methane, and that they were calibrated regularly."
        },
        bilirkisi: {
          metin: "Metan uzun süreler %2'nin üstünde kaldı, zaman zaman patlama sınırı olan %5'i geçti.",
          kaynak: ["bia2022"],
          metinEn: "Methane stayed above 2% for long periods and at times passed 5%, the explosion limit."
        }
      },
      {
        tema: "kayit",
        bilirkisi: {
          metin: "Uyarı ve alarm seviyelerinde tahliye ya da üretimi azaltma gibi bir adım defterlerde görünmüyor.",
          kaynak: ["bia2022"],
          metinEn: "The logbooks show no step such as evacuation or lower production at warning and alarm levels."
        }
      },
      {
        tema: "hazirlik",
        isci: {
          kim: "Tanık işçiler",
          metin: "Eğitimin uygulamalı değil teorik olduğunu, daha iyi bir eğitimle ölümlerin azalabileceğini anlatıyorlar.",
          alinti: "Yılda 2 gün iş güvenliği kursu veriliyor",
          kaynak: ["ntv2022"],
          metinEn: "Say the training was theory, not practice, and that better training could have meant fewer deaths.",
          alintiEn: "They give a safety course 2 days a year"
        },
        bilirkisi: {
          metin: "Eğitim ve acil durum tatbikatları yetersizdi.",
          kaynak: ["bia2022"],
          metinEn: "Training and emergency drills were inadequate."
        }
      },
      {
        tema: "denetim",
        bilirkisi: {
          metin: "Bakanlık denetimleri yapıldı ama havalandırma, metan drenajı ve toz için ne tespit ne yaptırım çıktı.",
          kaynak: ["bia2022"],
          metinEn: "Ministry inspections took place, but led to no findings or penalties on ventilation, methane drainage or dust."
        }
      }
    ]
  },

  gelik: {
    tarih: "23 Ekim 2026",
    tarihEn: "23 October 2026",
    yer: "Gelik, Kilimli, Zonguldak",
    olay: "Grizu patlaması",
    olayEn: "Firedamp explosion",
    olayKaynak: ["gel1"],
    mahkeme: {
      metin: "Dava henüz yok, soruşturma sürüyor. Ekim sonunda dört kişi tutukluydu.",
      metinEn: "No trial yet, the investigation continues. Four people were in custody at the end of October.",
      kaynak: ["gel2"]
    },
    satirlar: [
      {
        tema: "neden",
        bilirkisi: {
          kim: "Savcılık",
          metin: "Metan gazı birikmesi. Bilirkişi heyeti kuruldu, raporu taranan kaynaklarda yok.",
          metinEn: "Methane had built up. An expert panel was formed; its report is not in the sources checked.",
          kaynak: ["gel1"]
        }
      }
    ]
  }
};
