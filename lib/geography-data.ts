export type RegionName =
  | "Marmara"
  | "Ege"
  | "Akdeniz"
  | "İç Anadolu"
  | "Karadeniz"
  | "Doğu Anadolu"
  | "Güneydoğu Anadolu";

export type StopType =
  | "göl"
  | "dağ"
  | "akarsu"
  | "geçit"
  | "ova"
  | "delta"
  | "körfez"
  | "dağsırası"
  | "plato"
  | "fay"
  | "karst"
  | "buzul"
  | "kıyı"
  | "aşınım"
  | "birikim"
  | "havza"
  | "toprak";

export type Importance = "critical" | "high" | "medium";

export type Question = {
  stem: string;
  options: string[];
  correct: number;
  explanation: string;
  source?: string;
};

export type MapStop = {
  id: string;
  name: string;
  type: StopType;
  region: RegionName;
  subregion: string;
  coordinates: [number, number];
  elevation?: number;
  area?: number;
  length?: number;
  keyFacts: string[];
  memoryHook: string;
  importance: Importance;
  examQuestions: Question[];
};

export const regionColors: Record<RegionName, string> = {
  Marmara: "#4A90D9",
  Ege: "#7ED321",
  Akdeniz: "#F5A623",
  "İç Anadolu": "#D4A843",
  Karadeniz: "#417505",
  "Doğu Anadolu": "#9B59B6",
  "Güneydoğu Anadolu": "#E74C3C",
};

export const regions: Array<{
  name: RegionName;
  area: string;
  center: [number, number];
  hook: string;
  core: string[];
  enler: string[];
  tarim: string[];
  hayvancilik: string[];
  maden: string[];
  gecit: string[];
  yerlesme: string[];
}> = [
  {
    name: "Marmara",
    area: "%8,5",
    center: [40.3, 28.7],
    hook: "Marmara = sade yüzey + yoğun insan",
    core: ["Ortalama yükseltisi en düşük bölgedir.", "Yıldız, Samanlı ve Uludağ öne çıkar.", "Ergene havzası ile Bursa-Adapazarı ovaları önemlidir."],
    enler: ["Nüfus ve sanayi en fazla", "Enerji tüketimi en fazla", "Ulaşım ağı en yoğun"],
    tarim: ["Ayçiçeği", "Pirinç", "Şeftali", "Zeytin"],
    hayvancilik: ["Kümes", "İpek böcekçiliği", "Mandıracılık"],
    maden: ["Bor-Balıkesir", "Mermer-Marmara Adası", "Doğalgaz-Trakya"],
    gecit: ["Boğazlar", "Geyve Boğazı"],
    yerlesme: ["Çatalca-Kocaeli yoğun", "Yıldız-Ergene seyrek", "Kentleşme yüksek"],
  },
  {
    name: "Ege",
    area: "%10",
    center: [38.4, 28.5],
    hook: "Ege = dağlar dik, deniz içeri girer",
    core: ["Horst-graben sistemi belirgindir.", "Kaz-Madra-Yunt-Boz-Aydın-Menteşe sırası.", "Enine kıyıda koy, körfez ve doğal liman fazladır."],
    enler: ["Kıyı girinti-çıkıntısı fazla", "Tarım ürünü çeşidi fazla", "Jeotermal kaynaklar yaygın"],
    tarim: ["Zeytin", "Üzüm", "İncir", "Tütün", "Pamuk"],
    hayvancilik: ["Arıcılık", "Kıl keçisi", "Kümes"],
    maden: ["Linyit-Soma/Yatağan", "Bor-Kütahya", "Mermer-Afyon"],
    gecit: ["Sabuncubeli", "Belen değil: Akdeniz"],
    yerlesme: ["Kıyı Ege yoğun", "Menteşe seyrek", "Vadilerde doğu-batı ulaşımı"],
  },
  {
    name: "Akdeniz",
    area: "%15",
    center: [36.7, 32.6],
    hook: "Akdeniz = Toros duvarı + karst merdiveni",
    core: ["Toroslar kıyıya paralel uzanır.", "Teke-Taşeli ve Göller Yöresi karst merkezidir.", "Çukurova ve Silifke delta ovalarıdır."],
    enler: ["Karstik şekiller en yaygın", "Kışları en ılık", "Falezlerin belirgin olduğu kıyılar"],
    tarim: ["Turunçgil", "Muz", "Pamuk", "Sera ürünleri", "Gül"],
    hayvancilik: ["Kıl keçisi", "Arıcılık", "Yaylacılık"],
    maden: ["Krom-Fethiye", "Boksit-Seydişehir/Akseki", "Demir-Divriği değil"],
    gecit: ["Gülek", "Sertavul", "Belen", "Çubuk"],
    yerlesme: ["Çukurova yoğun", "Taşeli seyrek", "Turizm kıyıda yoğun"],
  },
  {
    name: "İç Anadolu",
    area: "%20",
    center: [39.0, 33.8],
    hook: "İç Anadolu = yüksek düzlük + kapalı havza",
    core: ["Haymana-Cihanbeyli-Obruk-Bozok-Uzunyayla platoları.", "Erciyes-Hasan-Melendiz volkanları.", "Konya-Tuz Gölü Türkiye'nin en geniş kapalı havzasıdır."],
    enler: ["En geniş tarım alanları", "Step alanı çok geniş", "Nadas yaygın"],
    tarim: ["Buğday", "Arpa", "Şeker pancarı", "Nohut"],
    hayvancilik: ["Koyun", "Tiftik keçisi", "Bozkır hayvancılığı"],
    maden: ["Tuz-Tuz Gölü", "Bor-Eskişehir/Kırka", "Linyit"],
    gecit: ["Sertavul bağlantısı", "Gülek bağlantısı"],
    yerlesme: ["Toplu köy", "Ankara-Konya-Kayseri yoğun", "Kurak sahalar seyrek"],
  },
  {
    name: "Karadeniz",
    area: "%18",
    center: [41.0, 35.6],
    hook: "Karadeniz = paralel dağ + dar kıyı + güçlü akarsu",
    core: ["Küre-Canik-Giresun-Kaçkar kuşağı.", "Dağlar kıyıya paraleldir; boyuna kıyı görülür.", "Bafra-Kızılırmak, Çarşamba-Yeşilırmak deltaları."],
    enler: ["Yağış ve orman alanı fazla", "Heyelan en yaygın", "Kırsal nüfus dağınık"],
    tarim: ["Çay", "Fındık", "Mısır", "Kivi"],
    hayvancilik: ["Büyükbaş", "Arıcılık", "Balıkçılık"],
    maden: ["Taş kömürü-Zonguldak", "Bakır-Artvin/Kastamonu", "Linyit"],
    gecit: ["Zigana", "Kop", "Eğribel"],
    yerlesme: ["Dağınık kır yerleşmesi", "Orta Karadeniz kıyısı daha yoğun", "İç kesim bağlantısı zor"],
  },
  {
    name: "Doğu Anadolu",
    area: "%21",
    center: [39.4, 42.0],
    hook: "Doğu = yükselti, volkan, ova ve HES",
    core: ["Ortalama yükseltisi en fazla bölgedir.", "Ağrı-Tendürek-Süphan-Nemrut volkanları.", "Erzurum-Kars yüksek platosu ile tektonik ovalar."],
    enler: ["En büyük bölge", "En soğuk ve yüksek", "Nüfus yoğunluğu en düşük"],
    tarim: ["Arpa", "Şeker pancarı", "Kayısı-Malatya", "Buğday"],
    hayvancilik: ["Büyükbaş", "Çayır-mera", "Arıcılık"],
    maden: ["Demir-Divriği", "Krom-Guleman", "Bakır-Maden", "Linyit-Afşin/Elbistan"],
    gecit: ["Kop", "Zigana", "Palandöken", "Sakaltutan"],
    yerlesme: ["Ovalarda toplu", "Yükseklerde seyrek", "Yukarı Fırat görece yoğun"],
  },
  {
    name: "Güneydoğu Anadolu",
    area: "%7,5",
    center: [37.3, 39.4],
    hook: "Güneydoğu = sade plato + bazalt + geniş ova",
    core: ["Gaziantep-Şanlıurfa platoları.", "Karacadağ geniş bazalt örtülü kalkan volkandır.", "Harran-Suruç-Ceylanpınar geniş ovaları."],
    enler: ["Yüz ölçümü en küçük", "Yaz sıcaklığı çok yüksek", "GAP ile sulama hızla artar"],
    tarim: ["Antep fıstığı", "Pamuk", "Mercimek", "Buğday"],
    hayvancilik: ["Koyun", "Keçi", "Göçer hayvancılık"],
    maden: ["Petrol-Batman/Şırnak", "Fosfat-Mardin/Mazıdağı", "Bazalt-Karacadağ"],
    gecit: ["Güneydoğu Toros geçitleri", "Habur koridoru"],
    yerlesme: ["Toplu kır yerleşmesi", "Gaziantep-Diyarbakır-Şanlıurfa yoğun", "Kurak güney seyrek"],
  },
];

export const provinceRegion: Record<string, RegionName> = {
  Adana: "Akdeniz", Adıyaman: "Güneydoğu Anadolu", Afyonkarahisar: "Ege", Ağrı: "Doğu Anadolu",
  Aksaray: "İç Anadolu", Amasya: "Karadeniz", Ankara: "İç Anadolu", Antalya: "Akdeniz",
  Ardahan: "Doğu Anadolu", Artvin: "Karadeniz", Aydın: "Ege", Balıkesir: "Marmara",
  Bartın: "Karadeniz", Batman: "Güneydoğu Anadolu", Bayburt: "Karadeniz", Bilecik: "Marmara",
  Bingöl: "Doğu Anadolu", Bitlis: "Doğu Anadolu", Bolu: "Karadeniz", Burdur: "Akdeniz",
  Bursa: "Marmara", Çanakkale: "Marmara", Çankırı: "İç Anadolu", Çorum: "Karadeniz",
  Denizli: "Ege", Diyarbakır: "Güneydoğu Anadolu", Düzce: "Karadeniz", Edirne: "Marmara",
  Elazığ: "Doğu Anadolu", Erzincan: "Doğu Anadolu", Erzurum: "Doğu Anadolu", Eskişehir: "İç Anadolu",
  Gaziantep: "Güneydoğu Anadolu", Giresun: "Karadeniz", Gümüşhane: "Karadeniz", Hakkari: "Doğu Anadolu",
  Hatay: "Akdeniz", Iğdır: "Doğu Anadolu", Isparta: "Akdeniz", İstanbul: "Marmara",
  İzmir: "Ege", Kahramanmaraş: "Akdeniz", Karabük: "Karadeniz", Karaman: "İç Anadolu",
  Kars: "Doğu Anadolu", Kastamonu: "Karadeniz", Kayseri: "İç Anadolu", Kırıkkale: "İç Anadolu",
  Kırklareli: "Marmara", Kırşehir: "İç Anadolu", Kilis: "Güneydoğu Anadolu", Kocaeli: "Marmara",
  Konya: "İç Anadolu", Kütahya: "Ege", Malatya: "Doğu Anadolu", Manisa: "Ege",
  Mardin: "Güneydoğu Anadolu", Mersin: "Akdeniz", Muğla: "Ege", Muş: "Doğu Anadolu",
  Nevşehir: "İç Anadolu", Niğde: "İç Anadolu", Ordu: "Karadeniz", Osmaniye: "Akdeniz",
  Rize: "Karadeniz", Sakarya: "Marmara", Samsun: "Karadeniz", Siirt: "Güneydoğu Anadolu",
  Sinop: "Karadeniz", Sivas: "İç Anadolu", Şanlıurfa: "Güneydoğu Anadolu", Şırnak: "Güneydoğu Anadolu",
  Tekirdağ: "Marmara", Tokat: "Karadeniz", Trabzon: "Karadeniz", Tunceli: "Doğu Anadolu",
  Uşak: "Ege", Van: "Doğu Anadolu", Yalova: "Marmara", Yozgat: "İç Anadolu", Zonguldak: "Karadeniz",
};

const allRegions: RegionName[] = ["Marmara", "Ege", "Akdeniz", "İç Anadolu", "Karadeniz", "Doğu Anadolu", "Güneydoğu Anadolu"];
const allTypes: StopType[] = ["göl", "dağ", "akarsu", "geçit", "ova", "delta", "körfez", "dağsırası", "plato", "fay", "karst", "buzul", "kıyı", "aşınım", "birikim", "havza", "toprak"];

const regionDistractors = (region: RegionName) => {
  const values = allRegions.filter((item) => item !== region).slice(0, 3);
  return [region, ...values].sort((a, z) => (a.length + region.length) % 3 - (z.length + region.length) % 3);
};

const typeLabel: Record<StopType, string> = {
  göl: "Göl", dağ: "Dağ", akarsu: "Akarsu", geçit: "Geçit", ova: "Ova", delta: "Delta", körfez: "Körfez", dağsırası: "Dağ sırası", plato: "Plato",
  fay: "Fay kuşağı", karst: "Karstik şekil", buzul: "Buzul şekli", kıyı: "Kıyı şekli", aşınım: "Aşınım şekli", birikim: "Birikim şekli", havza: "Havza", toprak: "Toprak",
};

function buildQuestions(stop: Omit<MapStop, "examQuestions">): Question[] {
  const regions = regionDistractors(stop.region);
  const correctRegion = regions.indexOf(stop.region);
  const typeOptions = [stop.type, ...allTypes.filter((item) => item !== stop.type).slice(0, 3)];
  const correctFact = stop.keyFacts[0];
  const factOptions = [
    correctFact,
    "Türkiye'de deniz seviyesinin altındaki tek sahada yer alır.",
    "Oluşumunda gelgit genliğinin çok yüksek olması temel etkendir.",
    "Dağılışında yer şekilleri, kayaç ve iklim koşullarının hiçbir etkisi yoktur.",
  ];
  return [
    {
      stem: `${stop.name} hangi coğrafi bölgemizdedir?`,
      options: regions,
      correct: correctRegion,
      explanation: `${stop.name}, ${stop.region} Bölgesi içindedir.`,
    },
    {
      stem: `${stop.name} hangi fiziki unsur grubunda değerlendirilir?`,
      options: typeOptions.map((item) => typeLabel[item]),
      correct: 0,
      explanation: `${stop.name} bir ${typeLabel[stop.type].toLocaleLowerCase("tr-TR")} örneğidir.`,
    },
    {
      stem: `${stop.name} ile ilgili aşağıdakilerden hangisi doğrudur?`,
      options: factOptions,
      correct: 0,
      explanation: correctFact,
    },
  ];
}

function stop(data: Omit<MapStop, "examQuestions">): MapStop {
  return { ...data, examQuestions: buildQuestions(data) };
}

export const stops: MapStop[] = [
  stop({ id: "van", name: "Van Gölü", type: "göl", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [38.64, 42.82], area: 3713, elevation: 1646, keyFacts: ["Türkiye'nin yüz ölçümü en büyük gölüdür.", "Sodalı ve tuzlu sulara sahiptir.", "Nemrut volkanizması çıkışını kapatmıştır."], memoryHook: "Van = en büyük, sodalı, volkan setli", importance: "critical" }),
  stop({ id: "tuz", name: "Tuz Gölü", type: "göl", region: "İç Anadolu", subregion: "Konya", coordinates: [38.75, 33.38], area: 1665, elevation: 905, keyFacts: ["Kapalı havzada ve sığ bir çanakta bulunur.", "Yazın buharlaşmayla alanı çok küçülür.", "Türkiye tuz üretiminde önemli paya sahiptir."], memoryHook: "Tuz = kapalı, sığ, yazın çekilen", importance: "critical" }),
  stop({ id: "beysehir", name: "Beyşehir Gölü", type: "göl", region: "Akdeniz", subregion: "Göller Yöresi", coordinates: [37.73, 31.52], area: 656, elevation: 1121, keyFacts: ["Türkiye'nin en büyük tatlı su gölüdür.", "Tektonik-karstik oluşumludur.", "Göller Yöresi'nde bulunur."], memoryHook: "Beyşehir = en büyük tatlı", importance: "critical" }),
  stop({ id: "egirdir", name: "Eğirdir Gölü", type: "göl", region: "Akdeniz", subregion: "Göller Yöresi", coordinates: [38.05, 30.86], area: 482, keyFacts: ["Göller Yöresi'nin tatlı su göllerindendir.", "Tektonik-karstik kökenlidir.", "Isparta sınırları içindedir."], memoryHook: "Eğirdir = Isparta'nın tatlı gölü", importance: "high" }),

  stop({ id: "agri", name: "Ağrı Dağı", type: "dağ", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.7, 44.3], elevation: 5137, keyFacts: ["Türkiye'nin en yüksek dağıdır.", "Volkanik kökenlidir.", "Kalıcı kar ve buzul şekilleri görülür."], memoryHook: "Ağrı = 5137, en yüksek volkan", importance: "critical" }),
  stop({ id: "kackar", name: "Kaçkar Dağları", type: "dağ", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.84, 41.16], elevation: 3937, keyFacts: ["Doğu Karadeniz dağ kuşağındadır.", "Buzul şekilleri belirgindir.", "Kıyı ile iç kesim ulaşımını zorlaştırır."], memoryHook: "Kaçkar = Karadeniz'in buzullu duvarı", importance: "critical" }),
  stop({ id: "uludag", name: "Uludağ", type: "dağ", region: "Marmara", subregion: "Güney Marmara", coordinates: [40.07, 29.22], elevation: 2543, keyFacts: ["Marmara Bölgesi'nin en yüksek dağıdır.", "Volkanik değil, tektonik kökenli bir kütledir.", "Geçmiş buzul izleri bulunur."], memoryHook: "Uludağ = yüksek ama volkan değil", importance: "critical" }),
  stop({ id: "erciyes", name: "Erciyes", type: "dağ", region: "İç Anadolu", subregion: "Orta Kızılırmak", coordinates: [38.53, 35.45], elevation: 3917, keyFacts: ["İç Anadolu'nun en yüksek volkanik dağıdır.", "Kayseri'nin güneyindedir.", "Volkanik tüfler Kapadokya oluşumlarına katkı verir."], memoryHook: "E-H-M: Erciyes-Hasan-Melendiz", importance: "critical" }),
  stop({ id: "hasan", name: "Hasan Dağı", type: "dağ", region: "İç Anadolu", subregion: "Konya", coordinates: [38.13, 34.17], elevation: 3268, keyFacts: ["İç Anadolu'nun volkanik dağlarındandır.", "Aksaray-Niğde çevresindedir.", "Kapadokya tüflerinin kaynak alanlarındandır."], memoryHook: "E-H-M'nin H'si", importance: "high" }),
  stop({ id: "nemrut", name: "Nemrut Dağı", type: "dağ", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [38.62, 42.23], elevation: 2948, keyFacts: ["Van Gölü'nün batısında volkanik dağdır.", "Kaldera ve krater gölüyle bilinir.", "Adıyaman'daki Nemrut ören yeriyle karıştırılmamalıdır."], memoryHook: "Nemrut volkanı Bitlis; heykeller Adıyaman", importance: "critical" }),
  stop({ id: "suphan", name: "Süphan Dağı", type: "dağ", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [38.93, 42.82], elevation: 4058, keyFacts: ["Van Gölü'nün kuzeyindeki volkanik dağdır.", "Türkiye'nin yüksek dağları arasındadır.", "Buzul şekilleri görülür."], memoryHook: "Van'ın kuzeyi = Süphan", importance: "high" }),
  stop({ id: "tendurek", name: "Tendürek", type: "dağ", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [39.35, 43.88], elevation: 3533, keyFacts: ["Doğu Anadolu'nun volkanik dağlarındandır.", "Ağrı ile Van arasındadır.", "AĞ-TEN-SÜP-NEM kodunda yer alır."], memoryHook: "Ağrı'dan sonra Tendürek", importance: "high" }),
  stop({ id: "karacadag", name: "Karacadağ", type: "dağ", region: "Güneydoğu Anadolu", subregion: "Dicle-Orta Fırat", coordinates: [37.72, 39.82], elevation: 1957, keyFacts: ["Geniş alanlı kalkan volkandır.", "Bazalt örtüleri yaygındır.", "Diyarbakır ile Şanlıurfa arasındadır."], memoryHook: "Karacadağ = Güneydoğu'nun bazalt kalkanı", importance: "critical" }),
  stop({ id: "cilosat", name: "Cilo-Sat Dağları", type: "dağ", region: "Doğu Anadolu", subregion: "Hakkari", coordinates: [37.55, 43.96], elevation: 4135, keyFacts: ["Türkiye'nin en yüksek kıvrım dağları arasındadır.", "Güncel buzullar ve buzul şekilleri bulunur.", "Hakkari Bölümü'ndedir."], memoryHook: "Cilo-Sat = kıvrım + buzul", importance: "critical" }),
  stop({ id: "kazdaglari", name: "Kaz Dağları", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [39.70, 26.82], keyFacts: ["Kuzey Ege'de Edremit Körfezi'nin kuzeyindedir.", "Ege'nin kuzeyindeki horst kuşağının başlangıcında kodlanır.", "Yamaçlarında zeytinlikler ve ormanlar yaygındır."], memoryHook: "KA = Kaz · Ege horstlarının kuzeyi", importance: "critical" }),
  stop({ id: "madradaglari", name: "Madra Dağları", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [39.27, 27.15], keyFacts: ["Bakırçay Ovası'nın kuzeyinde uzanır.", "Kıyı Ege'nin horstlarından biridir.", "Kaz ile Yunt dağları arasında kodlanır."], memoryHook: "KA–MA–YU: Kaz, Madra, Yunt", importance: "high" }),
  stop({ id: "yuntdaglari", name: "Yunt Dağları", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.92, 27.35], keyFacts: ["Bakırçay ile Gediz grabenleri arasındadır.", "Kıyı Ege'nin horstlarından biridir.", "Dağların kıyıya dik uzandığı sistem içindedir."], memoryHook: "YUNT = Bakırçay ile Gediz arası", importance: "critical" }),
  stop({ id: "bozdaglar", name: "Bozdağlar", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.35, 28.12], keyFacts: ["Gediz ile Küçük Menderes grabenleri arasında uzanır.", "Ege'nin horstlarından biridir.", "Doğu-batı uzanışı kıyı ile iç kesim ulaşımını kolaylaştırır."], memoryHook: "BOZ = Gediz ile Küçük Menderes arası", importance: "critical" }),
  stop({ id: "aydindaglari", name: "Aydın Dağları", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [37.82, 28.05], keyFacts: ["Küçük Menderes ile Büyük Menderes grabenleri arasındadır.", "Ege'nin horst sistemine aittir.", "İncir ve zeytin tarımı yamaçlarda yaygındır."], memoryHook: "AYDIN = iki Menderes arası", importance: "critical" }),
  stop({ id: "mentesedaglari", name: "Menteşe Dağları", type: "dağsırası", region: "Ege", subregion: "Kıyı Ege", coordinates: [37.10, 28.30], keyFacts: ["Güneybatı Anadolu'da engebeli Menteşe Yöresi'ndedir.", "Ege horst dizisinin güney ucunda kodlanır.", "Engebe kıyı ile iç kesim ulaşımını zorlaştırır."], memoryHook: "KA–MA–YU–BO–AY–MEN", importance: "critical" }),
  stop({ id: "kuredaglari", name: "Küre Dağları", type: "dağsırası", region: "Karadeniz", subregion: "Batı Karadeniz", coordinates: [41.72, 33.67], keyFacts: ["Batı Karadeniz kıyı kuşağındadır.", "Karadeniz'e paralel uzanır.", "KÜ–CAN–GİR–KAÇ kodunun batı ucudur."], memoryHook: "KÜ = Küre · Karadeniz dağlarının batısı", importance: "critical" }),
  stop({ id: "canikdaglari", name: "Canik Dağları", type: "dağsırası", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [40.85, 36.90], keyFacts: ["Orta Karadeniz'de Samsun–Ordu gerisindedir.", "Yükseltisi Doğu Karadeniz dağlarına göre daha düşüktür.", "Kıyı ile iç kesim bağlantısı görece daha kolaydır."], memoryHook: "CANİK = Orta Karadeniz'in alçalan duvarı", importance: "critical" }),
  stop({ id: "giresundaglari", name: "Giresun Dağları", type: "dağsırası", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.55, 38.30], keyFacts: ["Doğu Karadeniz dağ kuşağının batı kesimindedir.", "Kıyıya paralel uzanır.", "Eğribel Geçidi kıyı ile iç kesim bağlantısını sağlar."], memoryHook: "GİRESUN = Eğribel", importance: "critical" }),
  stop({ id: "beydaglari", name: "Bey Dağları", type: "dağsırası", region: "Akdeniz", subregion: "Antalya", coordinates: [36.60, 30.10], keyFacts: ["Batı Toroslar'da Antalya'nın batısındadır.", "Kalkerli yapı ve karstik şekiller yaygındır.", "Kıyıya paralel uzanış ulaşımı sınırlar."], memoryHook: "BEY = Antalya'nın batı duvarı", importance: "high" }),
  stop({ id: "bolkardaglari", name: "Bolkar Dağları", type: "dağsırası", region: "Akdeniz", subregion: "Adana", coordinates: [37.30, 34.55], keyFacts: ["Orta Toroslar'ın önemli kütlelerindendir.", "Gülek Geçidi bu dağ kuşağını aşar.", "Karstik şekiller ve yüksek dağ koşulları görülür."], memoryHook: "BOLKAR = Gülek", importance: "critical" }),
  stop({ id: "aladaglar", name: "Aladağlar", type: "dağsırası", region: "Akdeniz", subregion: "Adana", coordinates: [37.80, 35.15], keyFacts: ["Orta Toroslar'ın yüksek kesimlerindendir.", "Niğde–Kayseri–Adana çevresinde uzanır.", "Buzul şekilleri görülen yüksek dağ alanlarındandır."], memoryHook: "ALADAĞ = yüksek Toros + buzul", importance: "critical" }),
  stop({ id: "binbogadaglari", name: "Binboğa Dağları", type: "dağsırası", region: "Akdeniz", subregion: "Adana", coordinates: [38.20, 36.55], keyFacts: ["Toros sisteminin kuzeydoğu uzantılarındandır.", "Kahramanmaraş–Kayseri çevresindedir.", "İç Anadolu ile Akdeniz arasında yüksek bir eşik oluşturur."], memoryHook: "BİNBOĞA = Torosların kuzeydoğusu", importance: "high" }),

  stop({ id: "kizilirmak", name: "Kızılırmak", type: "akarsu", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [40.4, 35.45], length: 1355, keyFacts: ["Tamamı Türkiye sınırlarında olan en uzun akarsudur.", "Bafra Deltası'nı oluşturur.", "Rejimi düzensizdir."], memoryHook: "Kızılırmak = en uzun yerli + Bafra", importance: "critical" }),
  stop({ id: "yesilirmak", name: "Yeşilırmak", type: "akarsu", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [40.55, 36.72], length: 519, keyFacts: ["Çarşamba Deltası'nı oluşturur.", "Karadeniz'e dökülür.", "Rejimi düzensizdir."], memoryHook: "Yeşilırmak = Çarşamba", importance: "critical" }),
  stop({ id: "firat", name: "Fırat", type: "akarsu", region: "Doğu Anadolu", subregion: "Yukarı Fırat", coordinates: [38.45, 39.0], length: 2800, keyFacts: ["Karasu ve Murat kollarının birleşmesiyle oluşur.", "Basra Körfezi'ne ulaşır.", "Hidroelektrik potansiyeli çok yüksektir."], memoryHook: "Fırat = Karasu + Murat + HES", importance: "critical" }),
  stop({ id: "dicle", name: "Dicle", type: "akarsu", region: "Güneydoğu Anadolu", subregion: "Dicle", coordinates: [37.8, 41.0], length: 1900, keyFacts: ["Güneydoğu Anadolu'dan geçer.", "Fırat ile birleşip Şattülarap'ı oluşturur.", "Basra Körfezi'ne ulaşır."], memoryHook: "Fırat-Dicle = Basra", importance: "critical" }),
  stop({ id: "coruh", name: "Çoruh", type: "akarsu", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.8, 41.6], length: 431, keyFacts: ["Türkiye'nin akış hızı yüksek akarsularındandır.", "Gürcistan üzerinden Karadeniz'e dökülür.", "Derin vadilerde akar; rafting ve HES önemlidir."], memoryHook: "Çoruh = hızlı + Gürcistan", importance: "high" }),
  stop({ id: "sakarya", name: "Sakarya", type: "akarsu", region: "Marmara", subregion: "Çatalca-Kocaeli", coordinates: [40.5, 30.5], length: 824, keyFacts: ["İç Anadolu'dan doğup Karadeniz'e dökülür.", "Sakarya Ovası'nı sular.", "Rejimi düzensizdir."], memoryHook: "Sakarya = İç'ten Karadeniz'e", importance: "high" }),
  stop({ id: "meric", name: "Meriç", type: "akarsu", region: "Marmara", subregion: "Ergene", coordinates: [41.10, 26.55], keyFacts: ["Kaynağını Bulgaristan'dan alır.", "Türkiye–Yunanistan sınırının bir bölümünü oluşturur.", "Ege Denizi'ne dökülür; taşkınlarıyla bilinir."], memoryHook: "MERİÇ = batı sınırı + Edirne", importance: "critical" }),
  stop({ id: "gediz", name: "Gediz", type: "akarsu", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.65, 27.25], keyFacts: ["Gediz grabeni boyunca batıya akar.", "İzmir Körfezi'nin kuzeyinde delta oluşturur.", "Rejimi düzensizdir ve sulamada kullanılır."], memoryHook: "GEDİZ = Manisa → İzmir'in kuzeyi", importance: "critical" }),
  stop({ id: "buyukmenderes", name: "Büyük Menderes", type: "akarsu", region: "Ege", subregion: "Kıyı Ege", coordinates: [37.75, 27.80], keyFacts: ["Büyük Menderes grabeni boyunca akar.", "Menderesli yatak şekli bu akarsuyun adından gelir.", "Ege Denizi'ne delta yaparak ulaşır."], memoryHook: "BÜYÜK MENDERES = Aydın Ovası", importance: "critical" }),
  stop({ id: "kucukmenderes", name: "Küçük Menderes", type: "akarsu", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.15, 27.55], keyFacts: ["Bozdağlar ile Aydın Dağları arasındaki grabende akar.", "Selçuk yakınlarında Ege Denizi'ne ulaşır.", "Küçük Menderes Ovası'nı sular."], memoryHook: "KÜÇÜK MENDERES = Ödemiş–Selçuk", importance: "high" }),
  stop({ id: "seyhan", name: "Seyhan", type: "akarsu", region: "Akdeniz", subregion: "Adana", coordinates: [37.10, 35.30], keyFacts: ["Zamantı ve Göksu kollarının birleşmesiyle oluşur.", "Adana kentinden geçer.", "Ceyhan ile birlikte Çukurova'nın oluşumunda etkilidir."], memoryHook: "SEYHAN = Adana'nın içinden", importance: "critical" }),
  stop({ id: "ceyhan", name: "Ceyhan", type: "akarsu", region: "Akdeniz", subregion: "Adana", coordinates: [37.15, 35.80], keyFacts: ["Kaynağını Kahramanmaraş çevresinden alır.", "Çukurova'nın doğu kesimini sular.", "Seyhan ile birlikte geniş alüvyal ova oluşturur."], memoryHook: "CEYHAN = Çukurova'nın doğusu", importance: "critical" }),
  stop({ id: "asi", name: "Asi", type: "akarsu", region: "Akdeniz", subregion: "Adana", coordinates: [36.30, 36.15], keyFacts: ["Lübnan'dan doğup Suriye üzerinden Türkiye'ye girer.", "Hatay'dan geçerek Samandağ yakınında Akdeniz'e dökülür.", "Türkiye'de güneyden kuzeye doğru akan akarsuların belirgin örneğidir."], memoryHook: "ASİ = ters yönlü Hatay nehri", importance: "critical" }),
  stop({ id: "aras", name: "Aras", type: "akarsu", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.90, 43.50], keyFacts: ["Erzurum çevresinden doğar ve doğuya akar.", "Türkiye–Ermenistan sınırının bir bölümünü oluşturur.", "Kura ile birleşerek Hazar Denizi'ne ulaşır."], memoryHook: "ARAS + KURA = Hazar", importance: "critical" }),
  stop({ id: "kura", name: "Kura", type: "akarsu", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [41.00, 42.70], keyFacts: ["Ardahan çevresinden doğar.", "Gürcistan ve Azerbaycan üzerinden Hazar Denizi'ne ulaşır.", "Aras ile aynı kapalı deniz havzasında değerlendirilir."], memoryHook: "KURA = Ardahan → Hazar", importance: "high" }),

  stop({ id: "zigana", name: "Zigana Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.65, 39.4], elevation: 2032, keyFacts: ["Doğu Karadeniz'i iç kesimlere bağlar.", "Trabzon-Gümüşhane güzergâhındadır.", "Kuzey Anadolu Dağları üzerindedir."], memoryHook: "Zigana = Trabzon-Gümüşhane", importance: "critical" }),
  stop({ id: "gulek", name: "Gülek Geçidi", type: "geçit", region: "Akdeniz", subregion: "Adana", coordinates: [37.28, 34.78], elevation: 1050, keyFacts: ["Çukurova'yı İç Anadolu'ya bağlar.", "Bolkar Dağları üzerindedir.", "Tarihî ulaşım koridorudur."], memoryHook: "Gülek = Çukurova-Konya kapısı", importance: "critical" }),
  stop({ id: "sertavul", name: "Sertavul Geçidi", type: "geçit", region: "Akdeniz", subregion: "Adana", coordinates: [36.99, 33.1], elevation: 1660, keyFacts: ["Silifke-Mut'u Karaman'a bağlar.", "Orta Toroslar üzerindedir.", "Akdeniz-İç Anadolu bağlantısı sağlar."], memoryHook: "Sertavul = Silifke-Karaman", importance: "high" }),
  stop({ id: "belen", name: "Belen Geçidi", type: "geçit", region: "Akdeniz", subregion: "Adana", coordinates: [36.49, 36.2], elevation: 660, keyFacts: ["Amanos Dağları üzerindedir.", "İskenderun-Hatay çevresinde stratejik geçittir.", "Akdeniz'i Güneydoğu'ya bağlayan koridordadır."], memoryHook: "Belen = Amanos kapısı", importance: "high" }),
  stop({ id: "kop", name: "Kop Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.03, 40.49], elevation: 2409, keyFacts: ["Bayburt'u Erzurum'a bağlayan tarihî geçittir.", "Doğu Karadeniz Dağları'nın iç kesim bağlantısını sağlar.", "Kışın kar ve buzlanma ulaşımı güçleştirir."], memoryHook: "Kop = Bayburt–Erzurum", importance: "critical" }),
  stop({ id: "ovit", name: "Ovit Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.62, 40.74], elevation: 2640, keyFacts: ["Rize'yi Erzurum ve Doğu Anadolu'ya bağlayan güzergâhtadır.", "Doğu Karadeniz Dağları üzerindedir.", "Ovit Tüneli yıl boyu ulaşımı kolaylaştırır."], memoryHook: "Ovit = Rize–Erzurum", importance: "critical" }),
  stop({ id: "egirbel", name: "Eğribel Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.44, 38.29], elevation: 2200, keyFacts: ["Giresun'u Şebinkarahisar ve Sivas yönüne bağlar.", "Giresun Dağları üzerindedir.", "Kıyı ile iç kesim arasındaki tarihî ulaşım kapılarındandır."], memoryHook: "Eğribel = Giresun–Sivas", importance: "high" }),
  stop({ id: "cankurtaran", name: "Cankurtaran Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [41.31, 41.59], elevation: 690, keyFacts: ["Hopa'yı Artvin ve iç kesimlere bağlar.", "Doğu Karadeniz'in sarp reliefinde önemli ulaşım koridorudur.", "Tünel bağlantısı ulaşım güvenliğini artırmıştır."], memoryHook: "Cankurtaran = Hopa–Artvin", importance: "high" }),
  stop({ id: "ilgaz", name: "Ilgaz Geçidi", type: "geçit", region: "Karadeniz", subregion: "Batı Karadeniz", coordinates: [41.06, 33.63], elevation: 1875, keyFacts: ["Kastamonu ile Çankırı-Ankara yönünü bağlar.", "Ilgaz Dağları üzerindedir.", "Batı Karadeniz'in iç kesim bağlantısında önemlidir."], memoryHook: "Ilgaz = Kastamonu–Çankırı", importance: "critical" }),
  stop({ id: "boludagi", name: "Bolu Dağı Geçidi", type: "geçit", region: "Karadeniz", subregion: "Batı Karadeniz", coordinates: [40.71, 31.40], elevation: 950, keyFacts: ["İstanbul-Ankara ulaşım koridorundadır.", "Bolu ile Düzce arasındaki dağlık eşiği aşar.", "Bolu Dağı Tüneli ulaşımı kolaylaştırmıştır."], memoryHook: "Bolu Dağı = İstanbul–Ankara", importance: "critical" }),
  stop({ id: "sakaltutan", name: "Sakaltutan Geçidi", type: "geçit", region: "Doğu Anadolu", subregion: "Yukarı Fırat", coordinates: [39.71, 39.47], elevation: 2160, keyFacts: ["Erzincan'ı Erzurum yönüne bağlar.", "Doğu Anadolu'nun yüksek ve karlı geçitlerindendir.", "Kış ulaşımında zorluk yaşanabilen bir koridordur."], memoryHook: "Sakaltutan = Erzincan–Erzurum", importance: "high" }),
  stop({ id: "cubuk", name: "Çubuk Geçidi", type: "geçit", region: "Akdeniz", subregion: "Antalya", coordinates: [36.91, 30.38], elevation: 925, keyFacts: ["Antalya'yı Göller Yöresi ve iç kesimlere bağlar.", "Batı Toroslar üzerindedir.", "Akdeniz–İç Anadolu ulaşım bağlantılarındandır."], memoryHook: "Çubuk = Antalya–Burdur", importance: "high" }),
  stop({ id: "sabuncubeli", name: "Sabuncubeli Geçidi", type: "geçit", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.62, 27.33], elevation: 580, keyFacts: ["İzmir ile Manisa arasındaki ulaşımı sağlar.", "Yamanlar–Spil dağlık eşiğini aşar.", "Ege'nin doğu-batı doğrultulu ulaşım sisteminde önemlidir."], memoryHook: "Sabuncubeli = İzmir–Manisa", importance: "high" }),
  stop({ id: "palandoken", name: "Palandöken Geçidi", type: "geçit", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.78, 41.24], elevation: 2380, keyFacts: ["Erzurum'u güneydeki Tekman ve Bingöl yönüne bağlar.", "Palandöken Dağları üzerindedir.", "Yüksekliği nedeniyle kış koşullarından etkilenir."], memoryHook: "Palandöken = Erzurum'un güney kapısı", importance: "medium" }),
  stop({ id: "ecevit", name: "Ecevit Geçidi", type: "geçit", region: "Karadeniz", subregion: "Batı Karadeniz", coordinates: [41.53, 33.70], keyFacts: ["Kastamonu'yu İnebolu kıyılarına bağlayan güzergâhtadır.", "Küre Dağları üzerindedir.", "Batı Karadeniz'de kıyı–iç kesim bağlantısını sağlar."], memoryHook: "ECEVİT = Kastamonu–İnebolu", importance: "high" }),
  stop({ id: "cimen", name: "Çimen Geçidi", type: "geçit", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [39.87, 39.23], keyFacts: ["Gümüşhane ile Erzincan arasındaki tarihî ulaşım koridorundadır.", "Doğu Karadeniz'in iç kesim bağlantılarındandır.", "Yüksekliği nedeniyle kış ulaşımı zorlaşabilir."], memoryHook: "ÇİMEN = Gümüşhane–Erzincan", importance: "high" }),
  stop({ id: "pulumur", name: "Pülümür Geçidi", type: "geçit", region: "Doğu Anadolu", subregion: "Yukarı Fırat", coordinates: [39.45, 39.90], keyFacts: ["Erzincan ile Tunceli arasındaki ulaşım koridorundadır.", "Munzur–Mercan dağlık alanını aşar.", "Doğu Anadolu'nun engebeli reliefinde stratejik geçiş sağlar."], memoryHook: "PÜLÜMÜR = Erzincan–Tunceli", importance: "high" }),
  stop({ id: "tahir", name: "Tahir Geçidi", type: "geçit", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.85, 42.75], keyFacts: ["Horasan ile Eleşkirt–Ağrı arasındaki güzergâhtadır.", "Erzurum–Ağrı ulaşımını sağlar.", "Yüksekliği nedeniyle kış koşullarından etkilenir."], memoryHook: "TAHİR = Erzurum–Ağrı", importance: "high" }),

  stop({ id: "konyaovasi", name: "Konya Ovası", type: "ova", region: "İç Anadolu", subregion: "Konya", coordinates: [37.87, 32.5], keyFacts: ["Türkiye'nin geniş ovalarındandır.", "Kapalı havza içinde yer alır.", "Tahıl tarımı ve sulama önemlidir."], memoryHook: "Konya = geniş ova + kapalı havza", importance: "critical" }),
  stop({ id: "igdirovasi", name: "Iğdır Ovası", type: "ova", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.92, 44.0], keyFacts: ["Doğu Anadolu'nun alçak mikroklima alanıdır.", "Aras Nehri çevresindedir.", "Pamuk ve meyve tarımına elverişlidir."], memoryHook: "Iğdır = Doğu'nun sıcak cebi", importance: "critical" }),
  stop({ id: "erzurumovasi", name: "Erzurum Ovası", type: "ova", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.9, 41.25], elevation: 1850, keyFacts: ["Yüksek tektonik ovalardandır.", "Kışları çok soğuktur.", "Çayır-mera ve büyükbaş hayvancılık yaygındır."], memoryHook: "Erzurum = yüksek tektonik ova", importance: "high" }),
  stop({ id: "harran", name: "Harran Ovası", type: "ova", region: "Güneydoğu Anadolu", subregion: "Orta Fırat", coordinates: [36.86, 38.8], keyFacts: ["GAP ile sulanan geniş ovalardandır.", "Pamuk ve mısır üretimi artmıştır.", "Şanlıurfa'nın güneyindedir."], memoryHook: "Harran = GAP + pamuk", importance: "critical" }),
  stop({ id: "ergeneovasi", name: "Ergene Ovası", type: "ova", region: "Marmara", subregion: "Ergene", coordinates: [41.15, 27.35], keyFacts: ["Trakya'nın geniş ve alçak düzlüklerindendir.", "Ayçiçeği ve buğday tarımı yaygındır.", "Sanayi ve tarımsal kirlilik Ergene Nehri üzerinde baskı oluşturur."], memoryHook: "ERGENE = Trakya + ayçiçeği", importance: "critical" }),
  stop({ id: "bursaovasi", name: "Bursa Ovası", type: "ova", region: "Marmara", subregion: "Güney Marmara", coordinates: [40.18, 29.05], keyFacts: ["Uludağ'ın kuzeyinde tektonik kökenli bir ovadır.", "Tarım, sanayi ve yoğun yerleşme birlikte görülür.", "Marmara'nın verimli ovalarındandır."], memoryHook: "BURSA = Uludağ kuzeyi + tarım + sanayi", importance: "high" }),
  stop({ id: "bakircayovasi", name: "Bakırçay Ovası", type: "ova", region: "Ege", subregion: "Kıyı Ege", coordinates: [39.09, 27.20], keyFacts: ["Madra ile Yunt dağları arasındaki grabendir.", "Doğu-batı doğrultusunda uzanır.", "Verimli alüvyal tarım alanıdır."], memoryHook: "BAKIRÇAY = Madra–Yunt arası", importance: "critical" }),
  stop({ id: "gedizovasi", name: "Gediz Ovası", type: "ova", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.62, 27.60], keyFacts: ["Yunt Dağları ile Bozdağlar arasındaki grabendir.", "Manisa çevresinde üzüm ve sanayi gelişmiştir.", "Doğu-batı uzanışı deniz etkisinin içeri girmesini kolaylaştırır."], memoryHook: "GEDİZ = Yunt–Boz arası", importance: "critical" }),
  stop({ id: "kucukmenderesovasi", name: "Küçük Menderes Ovası", type: "ova", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.12, 27.55], keyFacts: ["Bozdağlar ile Aydın Dağları arasındaki grabendir.", "Ödemiş–Tire–Selçuk doğrultusunda uzanır.", "Verimli ve ürün çeşitliliği yüksek bir tarım alanıdır."], memoryHook: "KÜÇÜK MENDERES = Boz–Aydın arası", importance: "critical" }),
  stop({ id: "buyukmenderesovasi", name: "Büyük Menderes Ovası", type: "ova", region: "Ege", subregion: "Kıyı Ege", coordinates: [37.80, 28.10], keyFacts: ["Aydın Dağları ile Menteşe yöresi arasındaki grabendir.", "Aydın çevresinde incir, pamuk ve zeytin yetiştirilir.", "Doğu-batı uzanışı ulaşımı kolaylaştırır."], memoryHook: "BÜYÜK MENDERES = Aydın + incir", importance: "critical" }),
  stop({ id: "amikovasi", name: "Amik Ovası", type: "ova", region: "Akdeniz", subregion: "Adana", coordinates: [36.30, 36.34], keyFacts: ["Hatay'da Asi Nehri havzasındadır.", "Tektonik kökenli ve verimli bir ovadır.", "Pamuk, tahıl ve sebze tarımı yapılır."], memoryHook: "AMİK = Hatay + Asi", importance: "critical" }),
  stop({ id: "musovasi", name: "Muş Ovası", type: "ova", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [38.73, 41.50], keyFacts: ["Doğu Anadolu'nun geniş tektonik ovalarındandır.", "Murat Nehri havzasındadır.", "Tahıl tarımı ve hayvancılık önemlidir."], memoryHook: "MUŞ = geniş yüksek ova + Murat", importance: "critical" }),
  stop({ id: "pasinlerovasi", name: "Pasinler Ovası", type: "ova", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.97, 41.68], keyFacts: ["Erzurum'un doğusunda tektonik kökenli bir ovadır.", "Aras Nehri'nin yukarı havzasındadır.", "Yüksek ve karasal koşullarda tarım ile hayvancılık yapılır."], memoryHook: "PASİNLER = Erzurum doğusu + Aras", importance: "high" }),

  stop({ id: "bafra", name: "Bafra Deltası", type: "delta", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [41.58, 35.9], keyFacts: ["Kızılırmak'ın oluşturduğu deltadır.", "Karadeniz kıyısındadır.", "Verimli alüvyal tarım alanıdır."], memoryHook: "Bafra = Kızılırmak", importance: "critical" }),
  stop({ id: "carsamba", name: "Çarşamba Deltası", type: "delta", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [41.25, 36.72], keyFacts: ["Yeşilırmak'ın oluşturduğu deltadır.", "Samsun'un doğusundadır.", "Verimli alüvyal ovadır."], memoryHook: "Çarşamba = Yeşilırmak", importance: "critical" }),
  stop({ id: "cukurova", name: "Çukurova", type: "delta", region: "Akdeniz", subregion: "Adana", coordinates: [36.82, 35.28], keyFacts: ["Seyhan ve Ceyhan'ın oluşturduğu geniş delta ovasıdır.", "Türkiye'nin en önemli tarım alanlarındandır.", "Pamuk, mısır ve turunçgil yaygındır."], memoryHook: "Çukurova = Seyhan + Ceyhan", importance: "critical" }),
  stop({ id: "silifke", name: "Silifke Deltası", type: "delta", region: "Akdeniz", subregion: "Adana", coordinates: [36.28, 33.93], keyFacts: ["Göksu Nehri'nin oluşturduğu deltadır.", "Mersin'in batısındadır.", "Sulak alan ekosistemleri bulunur."], memoryHook: "Silifke = Göksu", importance: "critical" }),
  stop({ id: "gedizdelta", name: "Gediz Deltası", type: "delta", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.62, 27.1], keyFacts: ["Gediz Nehri'nin oluşturduğu deltadır.", "İzmir Körfezi'nin kuzeyindedir.", "Ege'nin alüvyal kıyı ovalarındandır."], memoryHook: "Gediz = İzmir'in kuzeyi", importance: "high" }),

  stop({ id: "izmirkorfez", name: "İzmir Körfezi", type: "körfez", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.43, 26.85], keyFacts: ["Enine kıyı tipinin belirgin körfezlerindendir.", "Doğal liman özelliği gösterir.", "Dağların kıyıya dik uzanışıyla ilişkilidir."], memoryHook: "İzmir = enine kıyı + liman", importance: "high" }),
  stop({ id: "iskenderun", name: "İskenderun Körfezi", type: "körfez", region: "Akdeniz", subregion: "Adana", coordinates: [36.65, 36.1], keyFacts: ["Akdeniz'in doğusunda geniş bir körfezdir.", "Liman ve sanayi faaliyetleri gelişmiştir.", "Amanos Dağları'nın batısındadır."], memoryHook: "İskenderun = liman + sanayi", importance: "high" }),

  stop({ id: "kuzeyanadolu", name: "Kuzey Anadolu Dağları", type: "dağsırası", region: "Karadeniz", subregion: "Tüm Karadeniz", coordinates: [40.95, 35.2], keyFacts: ["Karadeniz kıyısına paralel uzanır.", "Kıyı ovalarını daraltır.", "Kıyı ile iç kesim ulaşımını güçleştirir."], memoryHook: "Paralel = duvar", importance: "critical" }),
  stop({ id: "toroslar", name: "Toroslar", type: "dağsırası", region: "Akdeniz", subregion: "Tüm Akdeniz", coordinates: [37.1, 32.5], keyFacts: ["Akdeniz kıyısına paralel uzanır.", "Karstik şekiller yaygındır.", "Ulaşım Gülek, Sertavul ve Belen gibi geçitlerle sağlanır."], memoryHook: "Toros = paralel + karst + geçit", importance: "critical" }),

  stop({ id: "catalkocaeli", name: "Çatalca–Kocaeli Platosu", type: "plato", region: "Marmara", subregion: "Çatalca-Kocaeli", coordinates: [41.02, 29.25], keyFacts: ["Aşınımla alçalmış dalgalı bir plato görünümündedir.", "Türkiye'nin nüfus ve sanayi bakımından en yoğun çevresindedir.", "İstanbul Boğazı iki yarımadayı birbirinden ayırır."], memoryHook: "Çatalca–Kocaeli = alçak plato + yoğun nüfus", importance: "critical" }),
  stop({ id: "haymana", name: "Haymana Platosu", type: "plato", region: "İç Anadolu", subregion: "Yukarı Sakarya", coordinates: [39.43, 32.50], keyFacts: ["Ankara'nın güneyinde yer alır.", "İç Anadolu'nun tahıl tarımı yapılan platolarındandır.", "Sakarya Havzası'nın yukarı kesimine yakındır."], memoryHook: "Haymana = Ankara'nın güneyi", importance: "critical" }),
  stop({ id: "cihanbeyli", name: "Cihanbeyli Platosu", type: "plato", region: "İç Anadolu", subregion: "Konya", coordinates: [38.65, 32.92], keyFacts: ["Konya'nın kuzeyinde, Tuz Gölü'nün batısında yer alır.", "Kuraklık ve bozkır koşulları belirgindir.", "Tahıl tarımı ve küçükbaş hayvancılık yaygındır."], memoryHook: "Cihanbeyli = Tuz Gölü batısı", importance: "critical" }),
  stop({ id: "obruk", name: "Obruk Platosu", type: "plato", region: "İç Anadolu", subregion: "Konya", coordinates: [38.05, 33.35], keyFacts: ["Konya ile Tuz Gölü arasında yer alır.", "Kalkerli yapıda obruklar ve karstik çukurlar yaygındır.", "Yer altı suyunun aşırı kullanımı yeni çökmeleri artırabilir."], memoryHook: "Obruk Platosu = adını şeklinden alır", importance: "critical" }),
  stop({ id: "bozok", name: "Bozok Platosu", type: "plato", region: "İç Anadolu", subregion: "Orta Kızılırmak", coordinates: [39.65, 35.35], keyFacts: ["Yozgat çevresinde yer alır.", "Kızılırmak'ın kollarıyla parçalanmıştır.", "Tahıl tarımı ve küçükbaş hayvancılık öne çıkar."], memoryHook: "Bozok = Yozgat", importance: "critical" }),
  stop({ id: "uzunyayla", name: "Uzunyayla Platosu", type: "plato", region: "İç Anadolu", subregion: "Orta Kızılırmak", coordinates: [38.72, 36.55], keyFacts: ["Kayseri'nin doğusu ile Sivas çevresinde uzanır.", "İç Anadolu ile Doğu Anadolu arasında yüksek bir eşiktir.", "Çayır ve mera hayvancılığı önemlidir."], memoryHook: "Uzunyayla = Kayseri–Sivas yüksekliği", importance: "high" }),
  stop({ id: "teke", name: "Teke Platosu", type: "plato", region: "Akdeniz", subregion: "Antalya", coordinates: [36.73, 29.85], keyFacts: ["Batı Toroslar'da Antalya'nın batısındadır.", "Kalkerli arazi nedeniyle karstik şekiller yaygındır.", "Nüfus seyrek, kıl keçisi yetiştiriciliği yaygındır."], memoryHook: "Teke = Batı Toros + karst", importance: "critical" }),
  stop({ id: "taseli", name: "Taşeli Platosu", type: "plato", region: "Akdeniz", subregion: "Adana", coordinates: [36.62, 33.05], keyFacts: ["Orta Toroslar'da Mersin-Karaman çevresindedir.", "Karstik şekiller ve engebeli arazi yaygındır.", "Türkiye'nin seyrek nüfuslu alanlarındandır."], memoryHook: "Taşeli = karst + engebe + seyrek nüfus", importance: "critical" }),
  stop({ id: "gaziantepplato", name: "Gaziantep Platosu", type: "plato", region: "Güneydoğu Anadolu", subregion: "Orta Fırat", coordinates: [37.08, 37.35], keyFacts: ["Fırat'ın batısında yer alır.", "Antep fıstığı, zeytin ve bağcılık önemlidir.", "Sanayi ve ulaşımın geliştiği yoğun bir yerleşme alanıdır."], memoryHook: "Gaziantep Platosu = fıstık + sanayi", importance: "high" }),
  stop({ id: "sanliurfaplato", name: "Şanlıurfa Platosu", type: "plato", region: "Güneydoğu Anadolu", subregion: "Orta Fırat", coordinates: [37.25, 39.02], keyFacts: ["Fırat ile Karacadağ arasında geniş alan kaplar.", "GAP sulamalarıyla tarımsal üretim çeşitlenmiştir.", "Güneye doğru Harran Ovası'na alçalır."], memoryHook: "Urfa Platosu → Harran Ovası", importance: "critical" }),
  stop({ id: "erzurumkarsplato", name: "Erzurum–Kars Platosu", type: "plato", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [40.12, 42.72], keyFacts: ["Türkiye'nin en yüksek platolarındandır.", "Yaz yağışları gür çayırları geliştirir.", "Büyükbaş hayvancılığın karakteristik alanıdır."], memoryHook: "Yüksek plato + yaz yağışı = büyükbaş", importance: "critical" }),

  // KPSS'nin kavram-konum eşleştirmelerinde sık kullandığı jeomorfoloji katmanı
  stop({ id: "kaf-erzincan", name: "Kuzey Anadolu Fay Kuşağı", type: "fay", region: "Doğu Anadolu", subregion: "Erzincan çevresi", coordinates: [39.75, 39.48], keyFacts: ["Karlıova'dan batıya, Kuzey Anadolu boyunca uzanan aktif doğrultu atımlı fay kuşağıdır.", "Erzincan, Niksar, Tosya, Bolu ve Marmara çevresinden geçer.", "Deprem riski ile sıcak su kaynaklarının dağılışında etkilidir."], memoryHook: "KAF = Karlıova'dan Marmara'ya kuzey yayı", importance: "critical" }),
  stop({ id: "daf-maras", name: "Doğu Anadolu Fay Kuşağı", type: "fay", region: "Akdeniz", subregion: "Kahramanmaraş çevresi", coordinates: [37.58, 36.93], keyFacts: ["Karlıova'dan güneybatıya doğru uzanan aktif sol yönlü doğrultu atımlı fay kuşağıdır.", "Bingöl, Elazığ, Malatya, Kahramanmaraş ve Hatay doğrultusunu izler.", "Doğu ve Güneydoğu Anadolu'nun deprem tehlikesinde belirleyicidir."], memoryHook: "DAF = Karlıova–Hatay çaprazı", importance: "critical" }),
  stop({ id: "bati-anadolu-fay", name: "Batı Anadolu Graben Sistemi", type: "fay", region: "Ege", subregion: "Kıyı Ege", coordinates: [38.35, 28.15], keyFacts: ["Doğu-batı uzanışlı normal faylar horst ve grabenleri oluşturur.", "Bakırçay, Gediz, Küçük ve Büyük Menderes ovaları graben tabanlarıdır.", "Jeotermal kaynakların ve deprem etkinliğinin yoğun olduğu sahadır."], memoryHook: "Ege = kırıl, çök, graben; yüksel, horst", importance: "critical" }),

  stop({ id: "pamukkale", name: "Pamukkale Travertenleri", type: "karst", region: "Ege", subregion: "Denizli", coordinates: [37.92, 29.12], keyFacts: ["Kalsiyum karbonatlı sıcak suların çökelmesiyle oluşmuştur.", "Kimyasal tortul birikim şeklidir; aşınım şekli değildir.", "Fay hatları ve termal kaynaklarla ilişkilidir."], memoryHook: "Pamukkale = sıcak su + kireç + traverten", importance: "critical" }),
  stop({ id: "cennet-cehennem", name: "Cennet–Cehennem Obrukları", type: "karst", region: "Akdeniz", subregion: "Mersin–Silifke", coordinates: [36.45, 34.11], keyFacts: ["Kalkerli arazide yer altı boşluklarının tavanının çökmesiyle oluşmuştur.", "Toros karstının tanınmış obruk örnekleridir.", "Lapya–dolin–uvala–polye–obruk karst dizisiyle birlikte sorulur."], memoryHook: "Cennet–Cehennem = çöken karst tavanı", importance: "critical" }),
  stop({ id: "elmali-polye", name: "Elmalı Polyesi", type: "karst", region: "Akdeniz", subregion: "Teke Yöresi", coordinates: [36.74, 29.92], keyFacts: ["Karstik erime ve tektonik etkilerle gelişmiş geniş kapalı çukurluktur.", "Polye, dolin ve uvaladan daha geniş karstik depresyondur.", "Teke Yöresi'nin karakteristik karst alanlarındandır."], memoryHook: "Elmalı = Teke'nin büyük karst ovası", importance: "critical" }),
  stop({ id: "taseli-karst", name: "Taşeli Karst Alanı", type: "karst", region: "Akdeniz", subregion: "Taşeli Platosu", coordinates: [36.58, 33.05], keyFacts: ["Kalkerli yapı nedeniyle lapya, dolin, uvala, obruk ve mağaralar yaygındır.", "Yüzey suları az, yer altı drenajı gelişmiştir.", "Engebeli yapı tarımı, yerleşmeyi ve ulaşımı sınırlar."], memoryHook: "Taşeli = taş kalker, su yer altında", importance: "critical" }),
  stop({ id: "karapinar-obruk", name: "Konya Obrukları", type: "karst", region: "İç Anadolu", subregion: "Obruk Platosu", coordinates: [37.72, 33.55], keyFacts: ["Kalkerli tabakaların çözünmesi ve yer altı boşluklarının çökmesiyle gelişir.", "Karapınar–Cihanbeyli çevresinde yoğunlaşır.", "Yer altı su seviyesindeki düşüş yeni çökmeleri hızlandırabilir."], memoryHook: "Konya = yer altı suyu düşer, obruk çöker", importance: "critical" }),

  stop({ id: "kackar-buzul", name: "Kaçkar Buzul Şekilleri", type: "buzul", region: "Karadeniz", subregion: "Doğu Karadeniz", coordinates: [40.83, 41.15], keyFacts: ["Yüksek kesimlerde sirkler, tekne vadiler ve morenler görülür.", "Türkiye'de güncel buzulların bulunduğu başlıca alanlardandır.", "Buzullaşma enlemden çok yükseltiyle açıklanır."], memoryHook: "Kaçkar = kuzeydoğunun buzul laboratuvarı", importance: "critical" }),
  stop({ id: "cilo-buzul", name: "Cilo–Sat Buzulları", type: "buzul", region: "Doğu Anadolu", subregion: "Hakkâri", coordinates: [37.52, 43.98], keyFacts: ["Türkiye'nin güncel buzul ve kalıcı kar alanlarının başında gelir.", "Sirk, tekne vadi ve moren şekilleri belirgindir.", "Yüksekliğin çok fazla olması temel nedendir."], memoryHook: "Cilo = güneydoğuda ama çok yüksek, bu yüzden buzullu", importance: "critical" }),
  stop({ id: "agri-buzul", name: "Ağrı Takke Buzulu", type: "buzul", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [39.70, 44.30], keyFacts: ["Türkiye'nin en yüksek zirvesinde takke buzulu bulunur.", "Buzulun varlığı yükselti ve düşük sıcaklıkla ilişkilidir.", "Volkanik dağ üzerinde buzul şekillerinin birlikte görülmesine örnektir."], memoryHook: "Ağrı = volkanın üstünde buzul takkesi", importance: "critical" }),
  stop({ id: "uludag-buzul", name: "Uludağ Buzul Vadileri", type: "buzul", region: "Marmara", subregion: "Güney Marmara", coordinates: [40.06, 29.20], keyFacts: ["Kuvaterner buzullaşmasına ait sirk ve moren izleri bulunur.", "Güncel büyük buzul değil, geçmiş buzullaşmanın şekilleri görülür.", "Marmara'da yükseltiye bağlı buzul topografyasının örneğidir."], memoryHook: "Uludağ = eski buzul izi, güncel büyük buzul değil", importance: "high" }),

  stop({ id: "sinop-tombolo", name: "Sinop Tombolosu", type: "kıyı", region: "Karadeniz", subregion: "Sinop", coordinates: [42.02, 35.15], keyFacts: ["Bir adanın kıyı oku ile ana karaya bağlanmasıyla oluşmuştur.", "Türkiye'nin klasik tombolo örneklerinden biridir.", "Doğal liman özelliğinin gelişmesine katkı sağlamıştır."], memoryHook: "Sinop = saplı ada, tombolo", importance: "critical" }),
  stop({ id: "kapidag-tombolo", name: "Kapıdağ Tombolosu", type: "kıyı", region: "Marmara", subregion: "Güney Marmara", coordinates: [40.46, 27.86], keyFacts: ["Kapıdağ Yarımadası, iki kıyı oku ile ana karaya bağlanmıştır.", "Belkıs (Erdek) tombolosu adıyla da bilinir.", "Dalga ve kıyı akıntılarının biriktirmesiyle oluşur."], memoryHook: "Kapıdağ = çift kıyı oku", importance: "critical" }),
  stop({ id: "buyukcekmece-lagun", name: "Büyükçekmece Lagünü", type: "kıyı", region: "Marmara", subregion: "Çatalca-Kocaeli", coordinates: [41.02, 28.58], keyFacts: ["Kıyı kordonunun bir koyun önünü kapatmasıyla oluşan lagündür.", "Lagün, deniz kulağı adıyla da bilinir.", "Kıyı birikim şeklidir."], memoryHook: "Büyükçekmece = kordon kapatır, lagün kalır", importance: "critical" }),
  stop({ id: "antalya-falez", name: "Antalya Falezleri", type: "kıyı", region: "Akdeniz", subregion: "Antalya", coordinates: [36.87, 30.70], keyFacts: ["Dalgaların yüksek kıyıyı aşındırmasıyla oluşan dik yamaçlardır.", "Yalıyar adıyla da bilinir.", "Akdeniz kıyılarında belirgin kıyı aşınım şeklidir."], memoryHook: "Antalya = dalga döver, falez yükselir", importance: "critical" }),
  stop({ id: "istanbul-ria", name: "İstanbul Boğazı Ria Kıyıları", type: "kıyı", region: "Marmara", subregion: "Çatalca-Kocaeli", coordinates: [41.08, 29.05], keyFacts: ["Akarsu vadilerinin deniz altında kalmasıyla ria tipi girintili kıyılar gelişmiştir.", "İstanbul ve Çanakkale boğazları epirojenik hareketlerle sular altında kalan eski vadilerle ilişkilidir.", "Doğal koy ve liman oluşumuna elverişlidir."], memoryHook: "Ria = vadiyi deniz basar", importance: "critical" }),
  stop({ id: "teke-dalmacya", name: "Teke Dalmaçya Kıyıları", type: "kıyı", region: "Akdeniz", subregion: "Teke Yöresi", coordinates: [36.30, 29.60], keyFacts: ["Kıyıya paralel uzanan dağ sıraları arasındaki vadilerin deniz altında kalmasıyla oluşur.", "Kıyıya paralel ada, yarımada ve koy dizileri görülür.", "Kaş–Finike çevresi Türkiye'deki karakteristik örnektir."], memoryHook: "Dalmaçya = paralel dağ + paralel ada", importance: "critical" }),

  stop({ id: "kapadokya-peribacasi", name: "Kapadokya Peribacaları", type: "aşınım", region: "İç Anadolu", subregion: "Orta Kızılırmak", coordinates: [38.64, 34.83], keyFacts: ["Volkanik tüflerin sel suları ve rüzgârla farklı dirençte aşınmasıyla oluşur.", "Erciyes, Hasan ve Melendiz volkanlarının tüfleri ana malzemeyi sağlamıştır.", "Volkanizma doğrudan şekli kurmaz; aşınacak malzemeyi hazırlar."], memoryHook: "Tüfü volkan bırakır, peribacasını aşınma yapar", importance: "critical" }),
  stop({ id: "nallihan-kirgibayir", name: "Nallıhan Kırgıbayırı", type: "aşınım", region: "İç Anadolu", subregion: "Yukarı Sakarya", coordinates: [40.18, 31.35], keyFacts: ["Kurak-yarı kurak arazide selinti sularının eğimli yüzeyi yarıp parçalamasıyla oluşur.", "Bitki örtüsünün seyrekliği aşınmayı hızlandırır.", "Badlands olarak da adlandırılan aşınım topografyasına örnektir."], memoryHook: "Kırgıbayır = çıplak yamaç + sel yarıntısı", importance: "high" }),
  stop({ id: "bafra-birikim", name: "Bafra Alüvyal Birikimi", type: "birikim", region: "Karadeniz", subregion: "Orta Karadeniz", coordinates: [41.57, 35.90], keyFacts: ["Kızılırmak'ın taşıdığı alüvyonları kıyıda biriktirmesiyle gelişmiştir.", "Akarsu biriktirme ve delta oluşumunun birlikte görüldüğü sahadır.", "Eğim azalınca taşıma gücü düşer ve birikme artar."], memoryHook: "Eğim biter, Kızılırmak Bafra'yı biriktirir", importance: "high" }),
  stop({ id: "erzincan-birikinti", name: "Erzincan Birikinti Yelpazeleri", type: "birikim", region: "Doğu Anadolu", subregion: "Yukarı Fırat", coordinates: [39.74, 39.50], keyFacts: ["Dağlık alandan ovaya çıkan akarsuların eğim kaybıyla taşıdığı malzemeyi yaymasıyla oluşur.", "Dağ eteğinde yelpaze biçimli birikim görülür.", "Yelpazelerin birleşmesi dağ eteği ovalarını oluşturabilir."], memoryHook: "Dağdan ovaya çıkınca hız düşer, yelpaze açılır", importance: "high" }),

  stop({ id: "konya-kapali", name: "Konya Kapalı Havzası", type: "havza", region: "İç Anadolu", subregion: "Konya", coordinates: [37.90, 32.70], keyFacts: ["Sularını denize ulaştıramayan endoreik havzadır.", "Kuraklık, düşük eğim ve çevresindeki yükseltiler kapalı drenajı destekler.", "Tuzlanma ve su azlığı başlıca çevre sorunlarındandır."], memoryHook: "Konya = denize çıkış yok", importance: "critical" }),
  stop({ id: "van-kapali", name: "Van Gölü Kapalı Havzası", type: "havza", region: "Doğu Anadolu", subregion: "Yukarı Murat-Van", coordinates: [38.64, 42.80], keyFacts: ["Akarsular göle ulaşır ancak gölden denize yüzeysel çıkış yoktur.", "Volkanik set ve tektonik çanak kapalı havzayı biçimlendirmiştir.", "Kapalı havza koşulları göl suyunun tuzlu-sodalı olmasında etkilidir."], memoryHook: "Van = çıkış yok, soda çok", importance: "critical" }),
  stop({ id: "aras-kura-havza", name: "Aras–Kura Hazar Havzası", type: "havza", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [40.10, 43.30], keyFacts: ["Aras ve Kura suları Hazar Denizi'ne ulaşır.", "Hazar bir kapalı deniz olduğundan Türkiye'nin denize ulaşan açık havzalarından farklı değerlendirilir.", "Kuzeydoğu Anadolu'nun dış drenaj yönü doğuya doğrudur."], memoryHook: "Aras + Kura = Hazar", importance: "critical" }),

  stop({ id: "terra-rossa", name: "Terra Rossa", type: "toprak", region: "Akdeniz", subregion: "Akdeniz kıyı kuşağı", coordinates: [36.75, 31.20], keyFacts: ["Kalker üzerinde oluşan kırmızı Akdeniz toprağıdır.", "Kırmızı renk demir oksitlenmesinden kaynaklanır.", "Türkiye'de Akdeniz iklim sahasının karakteristik zonal topraklarındandır."], memoryHook: "Terra rossa = kalker üstünde kırmızı Akdeniz", importance: "critical" }),
  stop({ id: "cernezyom", name: "Çernezyom", type: "toprak", region: "Doğu Anadolu", subregion: "Erzurum-Kars", coordinates: [40.20, 42.80], keyFacts: ["Yaz yağışlı çayır örtüsü altında oluşan koyu renkli verimli topraktır.", "Erzurum–Kars Platosu karakteristik dağılış alanıdır.", "Organik madde bakımından zengindir; kara toprak olarak da bilinir."], memoryHook: "Çernezyom = çayırın kara toprağı", importance: "critical" }),
  stop({ id: "kahverengi-step", name: "Kahverengi Step Toprağı", type: "toprak", region: "İç Anadolu", subregion: "Konya–Tuz Gölü", coordinates: [38.20, 33.20], keyFacts: ["Yarı kurak iklim ve bozkır örtüsü altında gelişir.", "İç Anadolu'nun geniş kesimlerinde yaygındır.", "Humus az, kireç birikimi belirgindir."], memoryHook: "Bozkır = kahverengi step", importance: "critical" }),
  stop({ id: "podzol", name: "Podzol", type: "toprak", region: "Karadeniz", subregion: "Doğu Karadeniz'in yüksekleri", coordinates: [40.75, 40.30], keyFacts: ["Soğuk-nemli koşullarda iğne yapraklı orman altında gelişir.", "Aşırı yıkanma nedeniyle üst horizon kül rengindedir.", "Türkiye'de Doğu Karadeniz'in yüksek kesimlerinde sınırlı görülür."], memoryHook: "Podzol = soğuk, nemli, iğne yapraklı", importance: "high" }),
  stop({ id: "aluvyal-toprak", name: "Alüvyal Toprak", type: "toprak", region: "Akdeniz", subregion: "Çukurova", coordinates: [36.85, 35.30], keyFacts: ["Akarsuların taşıyıp biriktirdiği genç ve katmanlı topraktır.", "Delta ve taban ovalarında yaygındır.", "Mineralce zengin, verimli tarım alanları oluşturur; horizonları belirgin değildir."], memoryHook: "Alüvyal = akarsu taşır, ovada biriktirir", importance: "critical" }),
];

export const layerLabels = [
  ["fiziki", "Fiziki coğrafya"],
  ["gecit", "Geçitler"],
  ["bolum", "Bölüm sınırları"],
  ["iklim", "İklim bölgeleri"],
  ["bitki", "Bitki örtüsü"],
  ["nufus", "Nüfus yoğunluğu"],
  ["tarim", "Tarım ürünleri"],
  ["hayvancilik", "Hayvancılık"],
  ["maden", "Madenler"],
  ["sanayi", "Sanayi"],
  ["ulasim", "Ulaşım"],
  ["turizm", "Turizm"],
  ["gap", "GAP Projesi"],
] as const;

export const thematicIcons: Record<string, string> = {
  tarim: "🌾", hayvancilik: "🐑", maden: "⛏", sanayi: "⚙", ulasim: "⇄", turizm: "★", gap: "💧",
  iklim: "☀", bitki: "♣", nufus: "●", bolum: "▦", gecit: "⬡",
};

export const mineRows = [
  ["Bor", "Eskişehir-Kırka, Kütahya-Emet, Balıkesir-Bigadiç", "Dünya rezervlerinde lider", "★★★"],
  ["Taş kömürü", "Zonguldak", "Türkiye'deki başlıca yatak", "★★★"],
  ["Krom", "Elazığ-Guleman, Muğla-Fethiye", "Önemli ihraç madeni", "★★★"],
  ["Mermer", "Afyon, Muğla, Balıkesir", "Çeşit ve rezerv güçlü", "★★"],
  ["Petrol", "Batman, Adıyaman, Şırnak", "Üretim alanları", "★★"],
];

export const blankMapStops = ["agri", "van", "tuz", "kackar", "bafra", "cukurova", "erciyes", "harran"];

export const examTrendRows = [
  ["Yeryüzü şekilleri", "Çok yüksek", "Harita + oluşum", "Dağ–ova–plato, karst, kıyı"],
  ["Geçitler ve ulaşım", "Yüksek", "Eşleştirme", "Geçit–dağ–bağlantı"],
  ["İklim ve bitki", "Çok yüksek", "Neden–sonuç", "Dağılış, yağış, sıcaklık"],
  ["Tarım–hayvancılık", "Çok yüksek", "Dağılış", "Ürün–iklim–bölge"],
  ["Maden–enerji–sanayi", "Yüksek", "Yer eşleştirme", "Hammadde–tesis–liman"],
  ["Nüfus–yerleşme", "Yüksek", "Yorum", "Sık–seyrek nüfus nedenleri"],
  ["Bölgeler ve projeler", "Orta-yüksek", "Bütüncül", "En'ler ve GAP bağlantıları"],
] as const;
