import type { QuizTopicKey } from "@/lib/quiz-data";

export type CurriculumTopic = {
  objective: string;
  outcomes: string[];
};

export const topicCurriculum: Record<QuizTopicKey, CurriculumTopic> = {
  fiziki: {
    objective: "Yer şekillerini konum, oluşum ve sonuç ilişkisiyle okumak",
    outcomes: ["Dağlar ve uzanışları", "Ovalar ve oluşumları", "Platolar", "Volkanlar ve fay kuşakları", "Akarsular ve göller", "Kıyı, karst ve buzul şekilleri"],
  },
  gecit: {
    objective: "Dağ sıralarını aşan geçitleri ve bağladıkları sahaları bilmek",
    outcomes: ["Toros geçitleri", "Kuzey Anadolu geçitleri", "Doğu Anadolu geçitleri", "Geçit–ulaşım ilişkisi", "Geçit–şehir eşleştirmesi", "Haritada geçit konumları"],
  },
  bolum: {
    objective: "Bölgeleri ezberden değil karşılaştırmalı özellikleriyle ayırmak",
    outcomes: ["Bölge ve bölüm sınırları", "Yer şekilleri karşılaştırması", "İklim ve bitki farklılıkları", "Nüfus ve yerleşme", "Üretim özellikleri", "Bölgelere göre enler"],
  },
  iklim: {
    objective: "İklim elemanlarını dağılış ve neden–sonuç mantığıyla çözmek",
    outcomes: ["İklimi etkileyen faktörler", "Sıcaklık dağılışı", "Basınç ve rüzgâr", "Yağış türleri ve rejimi", "Türkiye iklim tipleri", "İklim kaynaklı afetler"],
  },
  bitki: {
    objective: "Doğal bitki örtüsünü iklim ve yükseltiyle ilişkilendirmek",
    outcomes: ["Ormanların dağılışı", "Maki ve psödomaki", "Bozkır", "Dağ çayırları", "Endemik ve relikt türler", "Yükselti basamakları"],
  },
  nufus: {
    objective: "Nüfusun dağılışını doğal ve beşerî nedenleriyle yorumlamak",
    outcomes: ["Nüfus dağılışı", "Nüfus yoğunlukları", "Nüfus artışı", "Göçler", "Yerleşme tipleri", "Nüfus politikaları"],
  },
  tarim: {
    objective: "Ürünleri iklim, toprak ve üretim alanlarıyla eşleştirmek",
    outcomes: ["Tarımı etkileyen faktörler", "Tahıllar ve baklagiller", "Sanayi bitkileri", "Meyve ve sebzeler", "Sulama, nadas ve seracılık", "Ürün–bölge eşleştirmesi"],
  },
  hayvancilik: {
    objective: "Hayvancılık türlerini doğal koşullar ve pazarla ilişkilendirmek",
    outcomes: ["Büyükbaş hayvancılık", "Küçükbaş hayvancılık", "Kümes ve ipek böcekçiliği", "Arıcılık", "Balıkçılık", "Hayvancılık–bitki örtüsü ilişkisi"],
  },
  maden: {
    objective: "Maden ve enerji kaynaklarını çıkarım, kullanım ve konumuyla bilmek",
    outcomes: ["Metal madenleri", "Endüstriyel ham maddeler", "Fosil enerji kaynakları", "Hidroelektrik", "Yenilenebilir enerji", "Maden–işletme eşleştirmesi"],
  },
  sanayi: {
    objective: "Sanayi kollarının kuruluş ve dağılış nedenlerini yorumlamak",
    outcomes: ["Sanayiyi etkileyen faktörler", "Gıda sanayisi", "Dokuma ve tekstil", "Demir–çelik ve makine", "Petrokimya ve otomotiv", "Sanayi bölgeleri"],
  },
  ulasim: {
    objective: "Ulaşım ağlarını yer şekilleri, üretim ve limanlarla bağlamak",
    outcomes: ["Kara yolları", "Demir yolları", "Deniz yolları ve limanlar", "Hava yolları", "Boru hatları", "Yer şekilleri–ulaşım ilişkisi"],
  },
  turizm: {
    objective: "Turizm türlerini merkez, mevsim ve coğrafi kaynakla eşleştirmek",
    outcomes: ["Kıyı turizmi", "Kış turizmi", "Termal ve sağlık turizmi", "Kültür ve inanç turizmi", "Doğa turizmi", "Turizm merkezleri"],
  },
  gap: {
    objective: "Bölgesel kalkınma projelerini amaç ve sonuçlarıyla karşılaştırmak",
    outcomes: ["GAP’ın kapsamı", "Barajlar ve enerji", "Sulama ve tarımsal değişim", "Sanayi ve istihdam", "Nüfus ve göç etkisi", "DAP, DOKAP ve KOP karşılaştırması"],
  },
};

