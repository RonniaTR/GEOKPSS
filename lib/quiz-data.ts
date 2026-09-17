import { regions, stops } from "@/lib/geography-data";
import { thematicFeatures, thematicLayerMeta, type ThematicLayer } from "@/lib/thematic-data";

export type QuizTopicKey = "fiziki" | "gecit" | "bolum" | ThematicLayer;

export type QuizMapMarker = {
  coordinates: [number, number];
  label: string;
  emphasized?: boolean;
};

export type AtlasQuizQuestion = {
  id: string;
  topic: QuizTopicKey;
  level: "Temel" | "Orta" | "Seçici";
  format: "Numaralı harita" | "Yer–özellik" | "Bilgiden konuma" | "Dağılış yorumu" | "Neden–sonuç" | "Kavram bilgisi";
  stem: string;
  options: string[];
  correct: number;
  explanation: string;
  memoryHook: string;
  optionNotes: string[];
  sourceId: string;
  targetName: string;
  targetCoordinates: [number, number];
  markers: QuizMapMarker[];
};

type QuizSource = {
  id: string;
  name: string;
  place: string;
  coordinates: [number, number];
  facts: string[];
  hook: string;
};

export const quizTopics: Array<{ key: QuizTopicKey; label: string; icon: string; color: string }> = [
  { key: "fiziki", label: "Yeryüzü şekilleri", icon: "▲", color: "#8b4b2d" },
  { key: "gecit", label: "Geçitler", icon: "⬡", color: "#68757d" },
  { key: "bolum", label: "Coğrafi bölgeler", icon: "▦", color: "#0f766e" },
  ...(["iklim", "bitki", "nufus", "tarim", "hayvancilik", "maden", "sanayi", "ulasim", "turizm", "gap"] as ThematicLayer[]).map((key) => ({
    key,
    label: thematicLayerMeta[key].label,
    icon: thematicLayerMeta[key].icon,
    color: thematicLayerMeta[key].color,
  })),
];

const supplements: Partial<Record<QuizTopicKey, QuizSource[]>> = {
  iklim: [
    { id: "quiz-iklim-marmara", name: "Marmara geçiş iklimi", place: "Güney Marmara", coordinates: [40.20, 29.00], facts: ["Karadeniz, Akdeniz ve karasal iklim arasında geçiş özellikleri gösterir."], hook: "Marmara = iklimlerin kavşağı" },
  ],
  bitki: [
    { id: "quiz-bitki-psodomaki", name: "Psödomaki", place: "Marmara–Batı Karadeniz", coordinates: [40.65, 29.40], facts: ["Nemli kıyılarda orman tahribiyle gelişen, makiye benzeyen çalı topluluğudur."], hook: "Psödomaki = nemli kıyının çalısı" },
  ],
};

function sourcesFor(topic: QuizTopicKey): QuizSource[] {
  if (topic === "fiziki" || topic === "gecit") {
    return stops
      .filter((item) => topic === "gecit" ? item.type === "geçit" : item.type !== "geçit")
      .map((item) => ({ id: item.id, name: item.name, place: item.subregion, coordinates: item.coordinates, facts: item.keyFacts, hook: item.memoryHook }));
  }
  if (topic === "bolum") {
    return regions.map((item) => ({ id: `bolum-${item.name}`, name: `${item.name} Bölgesi`, place: item.area, coordinates: item.center, facts: [...item.core, ...item.enler], hook: item.hook }));
  }
  const raw = [
    ...thematicFeatures.filter((item) => item.layer === topic).map((item) => ({ id: item.id, name: item.name, place: item.place, coordinates: item.coordinates, facts: item.facts, hook: item.memoryHook })),
    ...(supplements[topic] || []),
  ];
  const nameCounts = raw.reduce<Record<string, number>>((acc, item) => ({ ...acc, [item.name]: (acc[item.name] || 0) + 1 }), {});
  return raw.map((item) => nameCounts[item.name] > 1 ? { ...item, name: `${item.name} (${item.place})` } : item);
}

const roman = ["I", "II", "III", "IV", "V"];

function rotate<T>(items: T[], step: number) {
  if (!items.length) return items;
  const offset = ((step % items.length) + items.length) % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function sampleFive(items: QuizSource[], start: number) {
  return Array.from({ length: 5 }, (_, index) => items[(start + index) % items.length]);
}

function buildQuestion(topic: QuizTopicKey, index: number, source: QuizSource[], topicIndex: number): AtlasQuizQuestion {
  const targetIndex = Math.floor((index * source.length) / 30) % source.length;
  const target = source[targetIndex];
  const candidates = sampleFive(source, targetIndex);
  const markerOrder = rotate(candidates, index + topicIndex);
  const targetMarkerIndex = markerOrder.findIndex((item) => item.id === target.id);
  const level = index < 10 ? "Temel" : index < 22 ? "Orta" : "Seçici";
  const base = { id: `${topic}-${index + 1}`, topic, level, sourceId: target.id, targetName: target.name, targetCoordinates: target.coordinates } as const;

  if (index % 3 === 0) {
    return {
      ...base,
      format: "Numaralı harita",
      stem: `Haritada numaralanmış merkezlerden hangisi “${target.name} – ${target.place}” eşleştirmesini gösterir?`,
      options: roman,
      correct: targetMarkerIndex,
      explanation: `${roman[targetMarkerIndex]} numaralı merkez ${target.place} çevresindedir. ${target.facts[0]}`,
      memoryHook: target.hook,
      optionNotes: markerOrder.map((item, markerIndex) => `${roman[markerIndex]} numaralı nokta ${item.name} (${item.place}) konumudur.`),
      markers: markerOrder.map((item, markerIndex) => ({ coordinates: item.coordinates, label: roman[markerIndex] })),
    };
  }

  const variant = (Math.floor(index / 3) + topicIndex) % 5;

  if (variant === 0) {
    const wrongPlace = [...candidates, ...source].find((item) => item.id !== target.id && item.place !== target.place)?.place || "Farklı bir saha";
    const rawOptions = candidates.map((item) => item.id === target.id ? `${item.name} — ${wrongPlace}` : `${item.name} — ${item.place}`);
    const options = rotate(rawOptions, index + 1);
    const wrongOption = `${target.name} — ${wrongPlace}`;
    return {
      ...base,
      format: "Yer–özellik",
      stem: "Türkiye haritasındaki dağılış dikkate alındığında aşağıdaki yer–özellik eşleştirmelerinden hangisi yanlıştır?",
      options,
      correct: options.indexOf(wrongOption),
      explanation: `${target.name}, ${wrongPlace} ile değil ${target.place} ile eşleştirilmelidir.`,
      memoryHook: target.hook,
      optionNotes: options.map((option) => option === wrongOption ? `${target.name} için doğru yer ${target.place} olmalıdır.` : "Bu eşleştirme haritadaki gerçek dağılışla uyumludur."),
      markers: candidates.map((item, markerIndex) => ({ coordinates: item.coordinates, label: roman[markerIndex] })),
    };
  }

  if (variant === 1) {
    const labels = candidates.map((item) => `${item.name} (${item.place})`);
    const options = rotate(labels, index + topicIndex);
    const answer = `${target.name} (${target.place})`;
    return {
      ...base,
      format: "Bilgiden konuma",
      stem: `“${target.facts[0]}” bilgisi haritada turuncu halkayla gösterilen hangi unsur veya alana aittir?`,
      options,
      correct: options.indexOf(answer),
      explanation: `${answer}: ${target.facts.slice(0, 2).join(" ")}`,
      memoryHook: target.hook,
      optionNotes: options.map((option) => option === answer ? `${target.facts[0]} bilgisi bu konuma aittir.` : `${option} başka bir konumu gösterir; turuncu halka ${target.place} çevresindedir.`),
      markers: [{ coordinates: target.coordinates, label: "?", emphasized: true }],
    };
  }

  if (variant === 2) {
    const targetFact = `${target.name}: ${target.facts[0]}`;
    const factOptions = [targetFact, ...candidates.filter((item) => item.id !== target.id).slice(0, 4).map((item) => `${item.name}: ${item.facts[0]}`)];
    const options = rotate(factOptions, index + topicIndex);
    return {
      ...base,
      format: "Dağılış yorumu",
      stem: `Haritada turuncu halkayla gösterilen ${target.place} çevresi için aşağıdakilerden hangisine ulaşılabilir?`,
      options,
      correct: options.indexOf(targetFact),
      explanation: `${target.name}: ${target.facts.slice(0, 2).join(" ")}`,
      memoryHook: target.hook,
      optionNotes: options.map((option) => option === targetFact ? "Bu bilgi işaretli sahanın konumu ve temel özelliğiyle uyumludur." : "Bu bilgi başka bir harita noktasına aittir; işaretli saha ile eşleşmez."),
      markers: [{ coordinates: target.coordinates, label: "★", emphasized: true }],
    };
  }

  if (variant === 3) {
    const causeOptions = candidates.map((item) => `${item.name} — ${item.facts[1] || item.facts[0]}`);
    const answer = `${target.name} — ${target.facts[1] || target.facts[0]}`;
    const options = rotate(causeOptions, index + 2);
    return {
      ...base,
      format: "Neden–sonuç",
      stem: `Haritada işaretlenen ${target.place} çevresine ilişkin hangi neden–sonuç bağlantısı doğrudur?`,
      options,
      correct: options.indexOf(answer),
      explanation: `${target.name} için bağlantı şöyledir: ${target.facts.slice(0, 3).join(" ")}`,
      memoryHook: target.hook,
      optionNotes: options.map((option) => option === answer ? "Konum, süreç ve sonuç birbiriyle uyumludur." : "Bilgi kendi başına doğru olsa bile işaretli konuma ait değildir."),
      markers: [{ coordinates: target.coordinates, label: "!", emphasized: true }],
    };
  }

  const conceptOptions = candidates.map((item) => `${item.name} — ${item.facts[0]}`);
  const answer = `${target.name} — ${target.facts[0]}`;
  const options = rotate(conceptOptions, index + topicIndex);
  return {
    ...base,
    format: "Kavram bilgisi",
    stem: `Haritada gösterilen ${target.place} çevresiyle aşağıdaki coğrafi unsur–özellik eşleştirmelerinden hangisi örtüşür?`,
    options,
    correct: options.indexOf(answer),
    explanation: `${target.name}, ${target.place} ile eşleşir. ${target.facts[0]}`,
    memoryHook: target.hook,
    optionNotes: options.map((option) => option === answer ? "Coğrafi unsur, temel özellik ve işaretli konum birbiriyle örtüşür." : "Bu özellik haritadaki farklı bir coğrafi unsura aittir."),
    markers: [{ coordinates: target.coordinates, label: "?", emphasized: true }],
  };
}

export const atlasQuizBank = Object.fromEntries(
  quizTopics.map((topic, topicIndex) => {
    const source = sourcesFor(topic.key);
    return [topic.key, Array.from({ length: 30 }, (_, index) => buildQuestion(topic.key, index, source, topicIndex))];
  }),
) as Record<QuizTopicKey, AtlasQuizQuestion[]>;

export const totalAtlasQuestions = quizTopics.length * 30;
