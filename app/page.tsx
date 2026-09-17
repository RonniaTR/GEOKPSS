"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Brain, ChevronLeft, ChevronRight, Download, Layers3, LocateFixed, Map as MapIcon, MapPinned, RotateCcw, Search, Target, Volume2, X, ZoomIn, ZoomOut } from "lucide-react";
import { toast, Toaster } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blankMapStops, examTrendRows, layerLabels, MapStop, mineRows, provinceRegion, Question, RegionName, regionColors, regions, stops, thematicIcons } from "@/lib/geography-data";
import { thematicCounts, thematicFeatures, ThematicFeature, ThematicLayer, thematicLayerMeta } from "@/lib/thematic-data";
import { QuizArena } from "@/app/quiz-arena";

type MapData = { viewBox: string; provinces: Array<{ name: string; paths: string[] }> };
type LayerKey = (typeof layerLabels)[number][0];
type Layers = Record<LayerKey, boolean>;
type TtsEngine = "native" | "responsiveVoice" | "googleTTS" | "unsupported";
type Point = { x: number; y: number };

declare global {
  interface Window {
    responsiveVoice?: { speak: (text: string, voice: string, options?: Record<string, unknown>) => void };
  }
  interface Document {
    modelContext?: {
      registerTool: (
        tool: {
          name: string;
          title: string;
          description: string;
          inputSchema: object;
          annotations: { readOnlyHint: boolean; untrustedContentHint: boolean };
          execute: (input: unknown) => unknown;
        },
        options?: { signal: AbortSignal },
      ) => void | Promise<void>;
    };
  }
}

const VIEW_W = 1200;
const VIEW_H = 560;
const MIN_LON = 25.55;
const MAX_LON = 45.05;
const MIN_LAT = 35.75;
const MAX_LAT = 42.25;

const typeMeta: Record<MapStop["type"], { symbol: string; color: string; label: string }> = {
  göl: { symbol: "●", color: "#2d8dd2", label: "Göl" },
  dağ: { symbol: "▲", color: "#8b4b2d", label: "Dağ" },
  akarsu: { symbol: "≈", color: "#237cad", label: "Akarsu" },
  geçit: { symbol: "⬡", color: "#68757d", label: "Geçit" },
  ova: { symbol: "■", color: "#2f9553", label: "Ova" },
  delta: { symbol: "△", color: "#078d8b", label: "Delta" },
  körfez: { symbol: "◐", color: "#173f62", label: "Körfez" },
  dağsırası: { symbol: "⌁", color: "#8b4b2d", label: "Dağ sırası" },
  plato: { symbol: "▰", color: "#a66a27", label: "Plato" },
  fay: { symbol: "ϟ", color: "#c0392b", label: "Fay kuşağı" },
  karst: { symbol: "◌", color: "#7d3c98", label: "Karstik şekil" },
  buzul: { symbol: "✦", color: "#2980b9", label: "Buzul şekli" },
  kıyı: { symbol: "⌇", color: "#087f8c", label: "Kıyı şekli" },
  aşınım: { symbol: "▽", color: "#a04000", label: "Aşınım şekli" },
  birikim: { symbol: "△", color: "#117a65", label: "Birikim şekli" },
  havza: { symbol: "◉", color: "#34495e", label: "Havza" },
  toprak: { symbol: "◆", color: "#795548", label: "Toprak" },
};

const initialLayers: Layers = {
  fiziki: true, gecit: false, bolum: true, iklim: false, bitki: false, nufus: false, tarim: false,
  hayvancilik: false, maden: false, sanayi: false, ulasim: false, turizm: false, gap: false,
};

function project([lat, lon]: [number, number]) {
  return {
    x: 18 + ((lon - MIN_LON) / (MAX_LON - MIN_LON)) * (VIEW_W - 36),
    y: 20 + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (VIEW_H - 40),
  };
}

function unproject(x: number, y: number): [number, number] {
  const lon = MIN_LON + ((x - 18) / (VIEW_W - 36)) * (MAX_LON - MIN_LON);
  const lat = MAX_LAT - ((y - 20) / (VIEW_H - 40)) * (MAX_LAT - MIN_LAT);
  return [lat, lon];
}

function haversine(a: [number, number], b: [number, number]) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const value = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function stopTeaching(stop: MapStop) {
  const examPattern: Record<MapStop["type"], string> = {
    göl: "Oluşum türü, su özelliği ve en bilgisi birlikte sorulur.", dağ: "Oluşum–yükselti–konum eşleştirmesi kur.", akarsu: "Kaynak, döküldüğü yer, oluşturduğu ova ve rejimi bağla.", geçit: "Hangi dağ üzerinde ve hangi iki merkezi bağladığını eşleştir.", ova: "Oluşum türünü, akarsuyu ve tarım ürününü birlikte düşün.", delta: "Akarsu–delta çiftini ve delta koşullarını eşleştir.", körfez: "Kıyı tipi, liman ve hinterland bağlantısını kur.", dağsırası: "Uzanış yönünün iklim ve ulaşıma sonucunu sorar.", plato: "Konum, oluşum ve ekonomik faaliyeti eşleştir.", fay: "Fay doğrultusu–deprem–jeotermal ilişkisini kur.", karst: "Şeklin aşınım mı birikim mi olduğunu ve kalker bağlantısını ayır.", buzul: "Enlem tuzağına düşme; Türkiye'de temel belirleyici yükseltidir.", kıyı: "Oluşum süreci ile örnek kıyıyı eşleştir.", aşınım: "Dış kuvveti, kayaç yapısını ve oluşan şekli bağla.", birikim: "Eğim ve hız azalınca hangi birikim şeklinin oluştuğunu ayır.", havza: "Suların denize ulaşıp ulaşmadığını ve sonuçlarını sorar.", toprak: "İklim–bitki–ana kaya–toprak eşleştirmesi kur.",
  };
  return [
    ["NEDİR?", stop.keyFacts[0]],
    ["NEDEN BURADA?", stop.keyFacts[1] || `${stop.subregion} koşulları oluşumunu belirler.`],
    ["SONUÇ", stop.keyFacts[2] || "Dağılış, yer şekilleri ve insan faaliyetleri üzerinde etkilidir."],
    ["KPSS NASIL SORAR?", examPattern[stop.type]],
  ] as const;
}

function thematicTeaching(item: ThematicFeature) {
  return [
    ["NE?", item.facts[0]],
    ["NEDEN BURADA?", item.facts[1] || `${item.place} koşulları bu dağılışı açıklar.`],
    ["SINAV SONUCU", item.facts[2] || "Dağılışın nedenini ve bölgesel sonucunu birlikte düşün."],
  ] as const;
}

type Cluster<T> = { id: string; x: number; y: number; items: T[] };

function clusterFeatures<T extends { id: string; coordinates: [number, number] }>(items: T[], zoom: number): Cluster<T>[] {
  if (zoom >= 2.55) {
    const groups: Array<{ x: number; y: number; items: T[] }> = [];
    items.forEach((item) => {
      const point = project(item.coordinates);
      const match = groups.find((group) => Math.hypot(group.x - point.x, group.y - point.y) * zoom < 24);
      if (match) match.items.push(item); else groups.push({ ...point, items: [item] });
    });
    return groups.flatMap((group) => group.items.map((item, index) => {
      if (group.items.length === 1) return { id: item.id, x: group.x, y: group.y, items: [item] };
      const angle = (Math.PI * 2 * index) / group.items.length - Math.PI / 2;
      const radius = 27 / zoom + Math.floor(index / 8) * (11 / zoom);
      return { id: item.id, x: group.x + Math.cos(angle) * radius, y: group.y + Math.sin(angle) * radius, items: [item] };
    }));
  }
  const threshold = zoom < 1.4 ? 42 : zoom < 2 ? 32 : 24;
  const clusters: Cluster<T>[] = [];
  items.forEach((item) => {
    const point = project(item.coordinates);
    const match = clusters.find((cluster) => Math.hypot(cluster.x - point.x, cluster.y - point.y) * zoom < threshold);
    if (!match) clusters.push({ id: item.id, ...point, items: [item] });
    else {
      const count = match.items.length;
      match.x = (match.x * count + point.x) / (count + 1);
      match.y = (match.y * count + point.y) / (count + 1);
      match.items.push(item);
      match.id = `${match.items[0].id}-${match.items.length}`;
    }
  });
  return clusters;
}

function QuestionCard({ question, index }: { question: Question; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <section className="question-card">
      <p className="question-stem"><span>S{index + 1}</span>{question.stem}</p>
      <div className="question-options">
        {question.options.map((option, optionIndex) => {
          const revealed = picked !== null;
          const correct = revealed && optionIndex === question.correct;
          const wrong = picked === optionIndex && optionIndex !== question.correct;
          return (
            <button type="button" key={`${option}-${optionIndex}`} onClick={() => setPicked(optionIndex)} className={correct ? "option correct" : wrong ? "option wrong" : "option"}>
              <b>{String.fromCharCode(65 + optionIndex)}</b><span>{option}</span>{correct && <span aria-label="doğru">✓</span>}
            </button>
          );
        })}
      </div>
      {picked !== null && <p className="explanation">{question.explanation}</p>}
    </section>
  );
}

function StopInfoPanel({ stop, onClose, onSpeak, onRoute }: { stop: MapStop; onClose: () => void; onSpeak: (text: string) => void; onRoute: () => void }) {
  const meta = typeMeta[stop.type];
  const readText = `${stop.name}. ${stop.keyFacts.join(" ")} Hafıza ipucu: ${stop.memoryHook}.`;
  return (
    <aside className="stop-popup" aria-label={`${stop.name} bilgi kartı`}>
      <div className="popup-head">
        <div className="popup-title-row"><span className="feature-symbol" style={{ color: meta.color }}>{meta.symbol}</span><div><h2>{stop.name}</h2><div className="badge-row"><Badge variant="outline">{meta.label}</Badge><Badge style={{ background: regionColors[stop.region], color: "white" }}>{stop.region}</Badge></div></div></div>
        <Button variant="ghost" size="icon" className="touch-icon" onClick={onClose} aria-label="Bilgi kartını kapat"><X /></Button>
      </div>
      <div className="fact-strip">
        {stop.area && <span>📏 {stop.area.toLocaleString("tr-TR")} km²</span>}
        {stop.elevation && <span>🏔 {stop.elevation.toLocaleString("tr-TR")} m</span>}
        {stop.length && <span>↝ {stop.length.toLocaleString("tr-TR")} km</span>}
        <span>📍 {stop.subregion}</span>
      </div>
      <div className="teaching-chain">{stopTeaching(stop).map(([label, value], index) => <article key={label}><span>{index + 1}</span><div><b>{label}</b><p>{value}</p></div></article>)}</div>
      <p className="memory-hook">💡 {stop.memoryHook}</p>
      <h3 className="questions-title">📝 SINAV SORULARI <span>3 soru</span></h3>
      {stop.examQuestions.map((question, index) => <QuestionCard key={`${stop.id}-${index}`} question={question} index={index} />)}
      <div className="popup-actions"><Button onClick={onRoute} variant="outline"><MapPinned /> Rotaya Ekle</Button><Button onClick={() => onSpeak(readText)}><Volume2 /> Sesli Oku</Button></div>
    </aside>
  );
}

function ThematicInfoPanel({ item, onClose, onSpeak, onRoute }: { item: ThematicFeature; onClose: () => void; onSpeak: (text: string) => void; onRoute: () => void }) {
  const meta = thematicLayerMeta[item.layer];
  const readText = `${item.name}. ${item.place}. ${item.facts.join(" ")} Hafıza ipucu: ${item.memoryHook}.`;
  return (
    <aside className="stop-popup thematic-popup" aria-label={`${item.name} bilgi kartı`}>
      <div className="popup-head">
        <div className="popup-title-row"><span className="feature-symbol" style={{ color: item.color }}>{item.icon}</span><div><h2>{item.name}</h2><div className="badge-row"><Badge variant="outline">{meta.label}</Badge><Badge style={{ background: regionColors[item.region], color: "white" }}>{item.region}</Badge></div></div></div>
        <Button variant="ghost" size="icon" className="touch-icon" onClick={onClose} aria-label="Bilgi kartını kapat"><X /></Button>
      </div>
      <div className="fact-strip"><span>📍 {item.place}</span><span>🎯 KPSS {item.importance === "critical" ? "çok kritik" : item.importance === "high" ? "kritik" : "tamamlayıcı"}</span></div>
      <div className="teaching-chain compact">{thematicTeaching(item).map(([label, value], index) => <article key={label}><span>{index + 1}</span><div><b>{label}</b><p>{value}</p></div></article>)}</div>
      <p className="memory-hook">💡 {item.memoryHook}</p>
      <h3 className="questions-title">📝 NOKTA ATIŞI SORULAR <span>3 soru</span></h3>
      {item.examQuestions.map((question, index) => <QuestionCard key={`${item.id}-${index}`} question={question} index={index} />)}
      <div className="popup-actions"><Button onClick={onRoute} variant="outline"><MapPinned /> Rotaya Ekle</Button><Button onClick={() => onSpeak(readText)}><Volume2 /> Sesli Oku</Button></div>
    </aside>
  );
}

function RegionCard({ region, onClose, onFocus }: { region: (typeof regions)[number]; onClose: () => void; onFocus: () => void }) {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const quiz = [
    { stem: `${region.name} Bölgesi'nin Türkiye yüz ölçümündeki yaklaşık payı nedir?`, answer: region.area },
    { stem: "Bu bölge için öne çıkan 'en' bilgisi hangisidir?", answer: region.enler[0] },
    { stem: "Harita mantığındaki çekirdek bilgi nedir?", answer: region.core[0] },
  ];
  return (
    <aside className="region-card" style={{ borderColor: regionColors[region.name] }}>
      <div className="region-card-head" style={{ background: regionColors[region.name] }}><div><span>{region.area}</span><h2>{region.name}</h2></div><Button variant="ghost" size="icon" className="touch-icon invert-button" onClick={onClose} aria-label="Bölge kartını kapat"><X /></Button></div>
      <div className="region-card-body">
        <div className="three-cols"><div><b>TARIM</b><span>{region.tarim.slice(0, 3).join(" · ")}</span></div><div><b>HAYVANCILIK</b><span>{region.hayvancilik.slice(0, 2).join(" · ")}</span></div><div><b>MADEN</b><span>{region.maden.slice(0, 2).join(" · ")}</span></div></div>
        <h3>⭐ EN&apos;LER</h3><ul>{region.enler.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="region-focus-row"><Button onClick={onFocus}><LocateFixed /> Bölgeyi büyüt</Button><span>Dağ, ova, ürün ve ulaşımı birlikte incele</span></div>
        <p className="memory-hook">💡 {region.hook}</p><h3>📝 BÖLGE SORULARI</h3>
        {quiz.map((item, index) => <div className="region-question" key={item.stem}><p><b>S{index + 1}.</b> {item.stem}</p><Button size="sm" variant="outline" onClick={() => setAnswers((value) => ({ ...value, [index]: true }))}>{answers[index] ? item.answer : "Cevabı göster"}</Button></div>)}
      </div>
    </aside>
  );
}

function TtsFallbackModal({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Sesli okuma metni"><div className="fallback-modal"><div className="modal-head"><h2>Sesli okuma kullanılamıyor</h2><Button size="icon" variant="ghost" onClick={onClose}><X /></Button></div><p>Bu cihazda ses motoru çalışmadı. Metni kopyalayıp cihazının erişilebilirlik aracında dinleyebilirsin.</p><textarea readOnly value={text} /><Button onClick={async () => { await navigator.clipboard.writeText(text); toast.success("Metin kopyalandı"); }}>Metni kopyala</Button></div></div>
  );
}

export default function Home() {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [activeTab, setActiveTab] = useState("harita");
  const [panelOpen, setPanelOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [layers, setLayers] = useState<Layers>(initialLayers);
  const [selectedRegions, setSelectedRegions] = useState<RegionName[]>([]);
  const [selectedStop, setSelectedStop] = useState<MapStop | null>(null);
  const [selectedThematic, setSelectedThematic] = useState<ThematicFeature | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<RegionName | null>(null);
  const [query, setQuery] = useState("");
  const [memoryMode, setMemoryMode] = useState(false);
  const [memoryTarget, setMemoryTarget] = useState<MapStop | null>(null);
  const [memoryFeedback, setMemoryFeedback] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [repeatWrong, setRepeatWrong] = useState(false);
  const [blankMode, setBlankMode] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [placements, setPlacements] = useState<Record<string, { x: number; y: number; correct: boolean }>>({});
  const [ttsEngine, setTtsEngine] = useState<TtsEngine>("unsupported");
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [routeIds, setRouteIds] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const ttsAnnounced = useRef(false);
  const mapCanvasRef = useRef<HTMLDivElement | null>(null);
  const pointerPositions = useRef(new Map<number, Point>());
  const gesture = useRef<null | { kind: "pan"; pointerId: number; start: Point; pan: Point } | { kind: "pinch"; distance: number; world: Point; zoom: number }>(null);
  const didPan = useRef(false);
  const viewportFrame = useRef<number | null>(null);
  const pendingViewport = useRef<{ zoom: number; pan: Point } | null>(null);
  const viewportState = useRef<{ zoom: number; pan: Point }>({ zoom: 1, pan: { x: 0, y: 0 } });

  useEffect(() => {
    fetch("/turkey-map.json").then((response) => response.json()).then(setMapData).catch(() => toast.error("Harita verisi yüklenemedi"));
    const savedPanel = localStorage.getItem("haritaLabPanelOpen");
    const savedRight = localStorage.getItem("generalAtlasRightOpen");
    window.requestAnimationFrame(() => {
      setPanelOpen(savedPanel === null ? window.innerWidth > 1024 : savedPanel === "true");
      setRightOpen(savedRight === null ? window.innerWidth > 1180 : savedRight === "true");
    });
    const detectTts = async () => {
      const cached = sessionStorage.getItem("ttsEngine") as TtsEngine | null;
      if (cached) { setTtsEngine(cached); return; }
      if ("speechSynthesis" in window) {
        let voices = window.speechSynthesis.getVoices();
        if (!voices.length) { await new Promise((resolve) => window.setTimeout(resolve, 500)); voices = window.speechSynthesis.getVoices(); }
        if (voices.length) { sessionStorage.setItem("ttsEngine", "native"); setTtsEngine("native"); return; }
      }
      const script = document.createElement("script");
      script.src = "https://code.responsivevoice.org/responsivevoice.js?key=FREE";
      script.async = true;
      script.onload = () => { const engine: TtsEngine = window.responsiveVoice ? "responsiveVoice" : "googleTTS"; sessionStorage.setItem("ttsEngine", engine); setTtsEngine(engine); };
      script.onerror = () => { sessionStorage.setItem("ttsEngine", "googleTTS"); setTtsEngine("googleTTS"); };
      document.head.appendChild(script);
    };
    void detectTts();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setSelectedStop(null); setSelectedThematic(null); setSelectedRegion(null); setMemoryTarget(null); setFallbackText(null); } };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => { viewportState.current = { zoom, pan }; }, [zoom, pan]);

  useEffect(() => () => {
    if (viewportFrame.current !== null) window.cancelAnimationFrame(viewportFrame.current);
  }, []);

  useEffect(() => {
    const context = document.modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    const register = (tool: Parameters<typeof context.registerTool>[0]) => {
      try { void Promise.resolve(context.registerTool(tool, { signal: lifecycle.signal })).catch(() => undefined); } catch { /* Desteklenmeyen tarayıcı */ }
    };
    register({
      name: "open_geography_stop",
      title: "Coğrafya durağını aç",
      description: "Haritadaki bir dağ, göl, akarsu, ova veya diğer coğrafya durağının bilgi ve soru kartını açar.",
      inputSchema: { type: "object", properties: { id: { type: "string", enum: stops.map((item) => item.id) } }, required: ["id"], additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute(input) {
        const id = typeof input === "object" && input ? (input as { id?: unknown }).id : undefined;
        const item = stops.find((value) => value.id === id);
        if (!item) throw new Error("Geçerli bir durak kimliği gerekli");
        setBlankMode(false); setMemoryMode(false); setSelectedThematic(null); setSelectedStop(item);
        return { id: item.id, name: item.name, region: item.region, opened: true };
      },
    });
    register({
      name: "open_thematic_feature",
      title: "Tematik harita kaydını aç",
      description: "Tarım, hayvancılık, maden, sanayi, ulaşım, turizm, iklim, bitki, nüfus veya GAP kaydının bilgi kartını açar.",
      inputSchema: { type: "object", properties: { id: { type: "string", enum: thematicFeatures.map((item) => item.id) } }, required: ["id"], additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute(input) {
        const id = typeof input === "object" && input ? (input as { id?: unknown }).id : undefined;
        const item = thematicFeatures.find((value) => value.id === id);
        if (!item) throw new Error("Geçerli bir tematik kayıt kimliği gerekli");
        setBlankMode(false); setMemoryMode(false); setSelectedStop(null); setSelectedThematic(item);
        setLayers((value) => ({ ...value, [item.layer]: true }));
        return { id: item.id, name: item.name, layer: item.layer, opened: true };
      },
    });
    register({
      name: "configure_map_study_mode",
      title: "Harita çalışma modunu ayarla",
      description: "Uygulamayı keşif, hafıza veya boş harita çalışma moduna geçirir.",
      inputSchema: { type: "object", properties: { mode: { type: "string", enum: ["keşif", "hafıza", "boş-harita"] } }, required: ["mode"], additionalProperties: false },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute(input) {
        const mode = typeof input === "object" && input ? (input as { mode?: unknown }).mode : undefined;
        if (!(["keşif", "hafıza", "boş-harita"] as unknown[]).includes(mode)) throw new Error("Geçerli bir çalışma modu gerekli");
        setMemoryMode(mode === "hafıza"); setBlankMode(mode === "boş-harita"); setSelectedStop(null); setSelectedThematic(null);
        return { mode, active: true };
      },
    });
    return () => lifecycle.abort();
  }, []);

  const filteredStops = useMemo(() => {
    let value = stops.filter((item) => !query || item.name.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")));
    if (selectedRegions.length) value = value.filter((item) => selectedRegions.includes(item.region));
    if (repeatWrong) value = value.filter((item) => wrongIds.includes(item.id));
    return value;
  }, [query, repeatWrong, selectedRegions, wrongIds]);

  const activeThemes = layerLabels.filter(([key]) => !["fiziki", "gecit", "bolum"].includes(key) && layers[key]).map(([key]) => key as ThematicLayer);
  const visibleStops = useMemo(() => filteredStops.filter((item) => item.type === "geçit" ? layers.gecit : layers.fiziki), [filteredStops, layers.fiziki, layers.gecit]);
  const visibleThematic = useMemo(() => thematicFeatures.filter((item) => activeThemes.includes(item.layer) && (!selectedRegions.length || selectedRegions.includes(item.region)) && (!query || `${item.name} ${item.place}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")))), [activeThemes, query, selectedRegions]);
  const lodStops = useMemo(() => visibleStops.filter((item) => zoom < 1.35 ? item.importance === "critical" : zoom < 2.25 ? item.importance !== "medium" : true), [visibleStops, zoom]);
  const lodThematic = useMemo(() => visibleThematic.filter((item) => zoom < 1.55 ? item.importance === "critical" : zoom < 2.45 ? item.importance !== "medium" : true), [visibleThematic, zoom]);
  const stopClusters = useMemo(() => clusterFeatures(lodStops, zoom), [lodStops, zoom]);
  const thematicClusters = useMemo(() => clusterFeatures(lodThematic, zoom), [lodThematic, zoom]);
  const detailLevel = zoom < 1.35 ? "Kritik noktalar" : zoom < 2.25 ? "Ana + kritik bilgiler" : zoom < 3.2 ? "Tüm konumlar" : "Maksimum ayrıntı";
  const blankStops = blankMapStops.map((id) => stops.find((item) => item.id === id)).filter(Boolean) as MapStop[];

  const countForLayer = (key: LayerKey) => key === "fiziki"
    ? stops.filter((item) => item.type !== "geçit").length
    : key === "gecit"
      ? stops.filter((item) => item.type === "geçit").length
      : key === "bolum"
        ? regions.length
        : thematicCounts[key] || 0;

  const setPanel = (open: boolean) => { setPanelOpen(open); localStorage.setItem("haritaLabPanelOpen", String(open)); };
  const setRightPanel = (open: boolean) => { setRightOpen(open); localStorage.setItem("generalAtlasRightOpen", String(open)); };
  const toggleRegion = (region: RegionName, multi: boolean) => setSelectedRegions((current) => !multi ? (current.length === 1 && current[0] === region ? [] : [region]) : current.includes(region) ? current.filter((item) => item !== region) : [...current, region]);

  const clientToMap = (clientX: number, clientY: number): Point => {
    const bounds = mapCanvasRef.current?.getBoundingClientRect();
    if (!bounds) return { x: VIEW_W / 2, y: VIEW_H / 2 };
    return { x: ((clientX - bounds.left) / bounds.width) * VIEW_W, y: ((clientY - bounds.top) / bounds.height) * VIEW_H };
  };

  const clampPan = (next: Point, nextZoom: number): Point => ({
    x: Math.min(0, Math.max(VIEW_W * (1 - nextZoom), next.x)),
    y: Math.min(0, Math.max(VIEW_H * (1 - nextZoom), next.y)),
  });

  const scheduleViewport = (nextZoom: number, nextPan: Point) => {
    const boundedZoom = Math.min(5, Math.max(1, nextZoom));
    const boundedPan = boundedZoom === 1 ? { x: 0, y: 0 } : clampPan(nextPan, boundedZoom);
    viewportState.current = { zoom: boundedZoom, pan: boundedPan };
    pendingViewport.current = viewportState.current;
    if (viewportFrame.current !== null) return;
    viewportFrame.current = window.requestAnimationFrame(() => {
      const pending = pendingViewport.current;
      if (pending) { setZoom(pending.zoom); setPan(pending.pan); }
      pendingViewport.current = null;
      viewportFrame.current = null;
    });
  };

  const zoomTo = (requested: number, anchor: Point = { x: VIEW_W / 2, y: VIEW_H / 2 }) => {
    const nextZoom = Math.min(5, Math.max(1, requested));
    const current = viewportState.current;
    if (nextZoom === 1) { scheduleViewport(1, { x: 0, y: 0 }); return; }
    const world = { x: (anchor.x - current.pan.x) / current.zoom, y: (anchor.y - current.pan.y) / current.zoom };
    scheduleViewport(nextZoom, { x: anchor.x - world.x * nextZoom, y: anchor.y - world.y * nextZoom });
  };

  const focusMapPoint = (point: Point, requested = 2.35) => {
    const nextZoom = Math.min(5, Math.max(1, requested));
    scheduleViewport(nextZoom, { x: VIEW_W / 2 - point.x * nextZoom, y: VIEW_H / 2 - point.y * nextZoom });
  };

  const focusRegion = (name: RegionName) => {
    const region = regions.find((item) => item.name === name);
    if (!region) return;
    setSelectedRegions([name]);
    setSelectedRegion(name);
    focusMapPoint(project(region.center), name === "Marmara" ? 2.45 : 2.2);
  };

  const handleMapWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (blankMode) return;
    event.preventDefault();
    zoomTo(viewportState.current.zoom * (event.deltaY < 0 ? 1.22 : .82), clientToMap(event.clientX, event.clientY));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (blankMode || (event.target as Element).closest("button, .map-marker, .theme-marker")) return;
    pointerPositions.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    const current = viewportState.current;
    if (pointerPositions.current.size === 1 && current.zoom > 1) {
      gesture.current = { kind: "pan", pointerId: event.pointerId, start: clientToMap(event.clientX, event.clientY), pan: current.pan };
    }
    if (pointerPositions.current.size === 2) {
      const [a, b] = [...pointerPositions.current.values()];
      const center = clientToMap((a.x + b.x) / 2, (a.y + b.y) / 2);
      gesture.current = { kind: "pinch", distance: Math.hypot(a.x - b.x, a.y - b.y), world: { x: (center.x - current.pan.x) / current.zoom, y: (center.y - current.pan.y) / current.zoom }, zoom: current.zoom };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerPositions.current.has(event.pointerId)) return;
    pointerPositions.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const points = [...pointerPositions.current.values()];
    if (points.length >= 2 && gesture.current?.kind === "pinch") {
      const [a, b] = points;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const nextZoom = Math.min(5, Math.max(1, gesture.current.zoom * (distance / Math.max(1, gesture.current.distance))));
      const center = clientToMap((a.x + b.x) / 2, (a.y + b.y) / 2);
      scheduleViewport(nextZoom, { x: center.x - gesture.current.world.x * nextZoom, y: center.y - gesture.current.world.y * nextZoom });
      gesture.current = { kind: "pinch", distance, world: gesture.current.world, zoom: nextZoom };
      didPan.current = true;
      return;
    }
    if (gesture.current?.kind === "pan" && gesture.current.pointerId === event.pointerId) {
      const current = clientToMap(event.clientX, event.clientY);
      const dx = current.x - gesture.current.start.x;
      const dy = current.y - gesture.current.start.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) didPan.current = true;
      scheduleViewport(viewportState.current.zoom, { x: gesture.current.pan.x + dx, y: gesture.current.pan.y + dy });
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerPositions.current.delete(event.pointerId);
    const remaining = [...pointerPositions.current.entries()];
    const current = viewportState.current;
    if (remaining.length === 1 && current.zoom > 1) {
      const [pointerId, point] = remaining[0];
      gesture.current = { kind: "pan", pointerId, start: clientToMap(point.x, point.y), pan: current.pan };
    } else if (!remaining.length) gesture.current = null;
  };

  const speak = async (text: string) => {
    if (!ttsAnnounced.current) { const names: Record<TtsEngine, string> = { native: "Cihaz", responsiveVoice: "ResponsiveVoice", googleTTS: "Google TTS", unsupported: "Desteklenmeyen" }; toast.info(`🔊 Ses: ${names[ttsEngine]} motoru kullanılıyor`); ttsAnnounced.current = true; }
    try {
      if (ttsEngine === "native") { window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "tr-TR"; window.speechSynthesis.speak(utterance); return; }
      if (ttsEngine === "responsiveVoice" && window.responsiveVoice) { window.responsiveVoice.speak(text, "Turkish Female"); return; }
      if (ttsEngine === "googleTTS") { const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text.slice(0, 180))}&tl=tr&client=tw-ob`; await new Audio(url).play(); return; }
    } catch { sessionStorage.setItem("ttsEngine", "unsupported"); setTtsEngine("unsupported"); }
    setFallbackText(text);
  };

  const chooseMemory = (candidate: string) => {
    if (!memoryTarget || memoryFeedback) return;
    const correct = candidate === memoryTarget.name;
    setScore((value) => ({ correct: value.correct + (correct ? 1 : 0), total: value.total + 1 }));
    if (!correct) setWrongIds((value) => Array.from(new Set([...value, memoryTarget.id])));
    setMemoryFeedback(correct ? "✅ Doğru!" : `❌ Doğru cevap: ${memoryTarget.name}`);
  };

  const placeLabel = (id: string, x: number, y: number) => {
    const feature = stops.find((item) => item.id === id);
    if (!feature) return;
    const correct = haversine(unproject(x, y), feature.coordinates) <= 80;
    setPlacements((value) => ({ ...value, [id]: { x, y, correct } })); setDragId(null);
    toast[correct ? "success" : "error"](correct ? "Doğru konum!" : "80 km toleransın dışında");
  };

  const handleMapDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault(); const id = event.dataTransfer.getData("text/plain") || dragId; if (!id) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    placeLabel(id, ((event.clientX - bounds.left) / bounds.width) * VIEW_W, ((event.clientY - bounds.top) / bounds.height) * VIEW_H);
  };

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (didPan.current) { didPan.current = false; return; }
    if (!blankMode || !dragId) return; const bounds = event.currentTarget.getBoundingClientRect();
    placeLabel(dragId, ((event.clientX - bounds.left) / bounds.width) * VIEW_W, ((event.clientY - bounds.top) / bounds.height) * VIEW_H);
  };

  const answerOptions = memoryTarget ? [memoryTarget.name, ...stops.filter((item) => item.type === memoryTarget.type && item.id !== memoryTarget.id).slice(0, 3).map((item) => item.name)].sort() : [];

  return (
    <main className="atlas-app">
      <header className="topbar">
        <div className="brand"><span className="brand-mark"><MapIcon /></span><div><b>SınavMatik</b><small>Coğrafya · HaritaLab</small></div></div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="top-tabs"><TabsList><TabsTrigger value="harita"><MapPinned /> HaritaLab</TabsTrigger><TabsTrigger value="atlas"><Layers3 /> GeneralAtlas</TabsTrigger><TabsTrigger value="soru"><Target /> SoruArena</TabsTrigger></TabsList></Tabs>
        <div className="header-score"><b>{score.correct}/{score.total || 0}</b><span>hafıza skoru</span></div>
      </header>

      <div className={`workspace ${panelOpen && activeTab !== "soru" ? "left-open" : ""} ${activeTab === "atlas" && rightOpen ? "right-open" : ""} ${activeTab === "soru" ? "quiz-open" : ""}`}>
        {activeTab === "soru" ? <QuizArena mapData={mapData} /> : <>
        <aside className={`left-panel ${panelOpen ? "open" : "closed"}`}>
          <Button className="left-toggle" onClick={() => setPanel(!panelOpen)} aria-label={panelOpen ? "Sol paneli gizle" : "Sol paneli aç"}>{panelOpen ? <><ChevronLeft /><span>Gizle</span></> : <><ChevronRight /><span>Aç</span></>}</Button>
          <div className="panel-head"><div><small>ÇALIŞMA MASASI</small><h2>Harita katmanları</h2></div><Layers3 /></div>
          <div className="search-box"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Dağ, geçit, ürün, maden ara…" aria-label="Haritada ara" /></div>
          <ScrollArea className="panel-scroll">
            <section className="panel-section"><p className="section-label">GÖRÜNÜR KATMANLAR</p>{layerLabels.map(([key, label]) => <label className="layer-row" key={key}><Checkbox checked={layers[key]} onCheckedChange={(checked) => { const enabled = checked === true; setLayers((value) => ({ ...value, [key]: enabled })); if (!enabled && selectedThematic?.layer === key) setSelectedThematic(null); }} /><span className="layer-icon">{thematicIcons[key] || typeMeta.dağ.symbol}</span><span>{label}</span><em>{countForLayer(key)}</em></label>)}</section>
            <section className="panel-section">
              <p className="section-label">ÖĞRENME MODU</p>
              <label className="mode-row"><div><Brain /><span><b>Hafıza Modu</b><small>İsimleri gizle, tahmin et</small></span></div><Switch checked={memoryMode} onCheckedChange={(value) => { setMemoryMode(value); setBlankMode(false); setMemoryTarget(null); setSelectedThematic(null); }} /></label>
              <label className="mode-row"><div><MapPinned /><span><b>Boş Harita</b><small>Etiketleri doğru yere bırak</small></span></div><Switch checked={blankMode} onCheckedChange={(value) => { setBlankMode(value); setMemoryMode(false); setSelectedStop(null); setSelectedThematic(null); }} /></label>
              {memoryMode && <div className="score-card"><div><b>{score.correct}/{score.total}</b><span>doğru</span></div><Button size="sm" variant="outline" onClick={() => { if (!wrongIds.length) return toast.info("Henüz yanlış cevap yok"); setRepeatWrong(true); toast.success("Yalnızca yanlışlar gösteriliyor"); }}><RotateCcw /> Tekrar Et</Button></div>}
            </section>
            {blankMode && <section className="panel-section"><p className="section-label">SÜRÜKLE VEYA SEÇ</p><p className="panel-note">Bir etikete dokun, sonra haritada yerini seç. Masaüstünde sürükleyebilirsin.</p><div className="label-bank">{blankStops.map((item) => <button key={item.id} draggable type="button" onClick={() => setDragId(item.id)} onDragStart={(event) => { event.dataTransfer.setData("text/plain", item.id); setDragId(item.id); }} className={`${dragId === item.id ? "selected" : ""} ${placements[item.id]?.correct ? "placed" : ""}`}>{item.name}</button>)}</div><div className="blank-actions"><Button variant="outline" onClick={() => setPlacements({})}>Temizle</Button><Button onClick={() => { const correct = Object.values(placements).filter((item) => item.correct).length; toast.info(`${correct}/${blankStops.length} doğru yerleştirme`); }}>Sonucu Gör</Button><Button variant="outline" onClick={() => window.print()}><Download /> PDF İndir</Button></div></section>}
            {!blankMode && visibleThematic.length > 0 && <section className="panel-section stop-list-section"><p className="section-label">AÇIK KATMAN VERİLERİ · {visibleThematic.length}</p><div className="stop-list">{visibleThematic.map((item) => <button key={item.id} onClick={() => { setSelectedStop(null); setSelectedThematic(item); }}><span className={item.importance === "critical" ? "list-dot critical" : "list-dot"} style={{ background: item.color }} /><span><b>{item.name}</b><small>{item.place} · {thematicLayerMeta[item.layer].label}</small></span></button>)}</div></section>}
            {!blankMode && <section className="panel-section stop-list-section"><p className="section-label">FİZİKİ DURAKLAR · {visibleStops.length}</p><div className="stop-list">{visibleStops.map((item) => <button key={item.id} onClick={() => memoryMode ? (setMemoryTarget(item), setMemoryFeedback(null)) : (setSelectedThematic(null), setSelectedStop(item))}><span className={item.importance === "critical" ? "list-dot critical" : "list-dot"} style={{ background: typeMeta[item.type].color }} /><span><b>{item.name}</b><small>{typeMeta[item.type].label} · {item.region}</small></span></button>)}</div></section>}
          </ScrollArea>
        </aside>

        <section className="map-stage">
          {(activeTab === "atlas" || activeThemes.length > 0 || layers.gecit) && <div className="region-filter" aria-label="Bölge filtresi"><button className={!selectedRegions.length ? "active all" : "all"} onClick={() => { setSelectedRegions([]); setSelectedRegion(null); zoomTo(1); }}>Tümü</button>{regions.map((region) => <button key={region.name} className={selectedRegions.includes(region.name) ? "active" : ""} style={{ "--region-color": regionColors[region.name] } as React.CSSProperties} onClick={(event) => event.ctrlKey || event.metaKey ? toggleRegion(region.name, true) : focusRegion(region.name)}>{region.name}</button>)}<small>Tıkla: büyüt · Ctrl: karşılaştır</small></div>}
          <div className="map-toolbar"><span className="map-mode-badge">{blankMode ? "📄 Boş harita" : memoryMode ? "🧠 Hafıza modu" : visibleThematic.length ? `🎯 ${lodThematic.length}/${visibleThematic.length} nokta` : activeTab === "atlas" ? "📚 Genel Atlas" : "🗺️ Keşif modu"}<small>{detailLevel}</small></span><Button size="sm" variant="outline" onClick={() => { setLayers(initialLayers); setSelectedRegions([]); setSelectedThematic(null); zoomTo(1); }}>Katmanları sıfırla</Button></div>

          <div ref={mapCanvasRef} className={`map-canvas ${blankMode ? "blank" : ""} ${zoom < 1.35 ? "zoom-overview" : zoom < 2.25 ? "zoom-detail" : "zoom-full"} ${zoom > 1 ? "is-zoomed" : ""}`} onDragOver={(event) => event.preventDefault()} onDrop={handleMapDrop} onClick={handleMapClick} onWheel={handleMapWheel} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerEnd} onPointerCancel={handlePointerEnd} onDoubleClick={(event) => { event.preventDefault(); zoomTo(zoom * 1.45, clientToMap(event.clientX, event.clientY)); }}>
            {!mapData ? <div className="map-loading">Türkiye haritası hazırlanıyor…</div> : <svg viewBox={mapData.viewBox} role="img" aria-label="Etkileşimli Türkiye coğrafya haritası">
              <defs><pattern id="climatePattern" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12L12 0" stroke="#f39c12" strokeWidth="2" opacity=".2" /></pattern><pattern id="plantPattern" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#417505" opacity=".3" /><circle cx="12" cy="12" r="2" fill="#417505" opacity=".3" /></pattern></defs>
              <g transform={`translate(${pan.x} ${pan.y}) scale(${zoom})`}>
              <g>{mapData.provinces.flatMap((province) => { const region = provinceRegion[province.name] || "İç Anadolu"; const selected = selectedRegions.includes(region); const fill = blankMode || memoryMode || !layers.bolum ? "#ffffff" : regionColors[region]; return province.paths.map((path, pathIndex) => <path key={`${province.name}-${pathIndex}`} d={path} className={`province ${selected ? "selected" : ""}`} fill={fill} fillOpacity={blankMode || memoryMode || !layers.bolum ? 1 : selected ? .92 : .42} onClick={(event) => { event.stopPropagation(); if (didPan.current) { didPan.current = false; return; } if (!blankMode && activeTab === "atlas" && !memoryMode) { setSelectedStop(null); setSelectedThematic(null); setSelectedRegion(region); } }}><title>{blankMode || memoryMode ? "İsimsiz alan" : `${province.name} · ${region}`}</title></path>); })}</g>
              {!blankMode && stopClusters.map((cluster) => { if (cluster.items.length > 1) return <g key={cluster.id} className="map-cluster" transform={`translate(${cluster.x} ${cluster.y})`} onClick={(event) => { event.stopPropagation(); focusMapPoint({ x: cluster.x, y: cluster.y }, Math.max(2.15, zoom * 1.65)); }} role="button" tabIndex={0} aria-label={`${cluster.items.length} coğrafya noktası; büyüt`}><g transform={`scale(${1 / zoom})`}><circle r="18" /><text textAnchor="middle" dominantBaseline="central">+{cluster.items.length}</text><title>{cluster.items.map((item) => item.name).join(", ")}</title></g></g>; const item = cluster.items[0]; const meta = typeMeta[item.type]; return <g key={item.id} className={`map-marker ${item.importance === "critical" ? "critical" : ""}`} transform={`translate(${cluster.x} ${cluster.y})`} onClick={(event) => { event.stopPropagation(); if (memoryMode) { setMemoryTarget(item); setMemoryFeedback(null); } else { setSelectedThematic(null); setSelectedRegion(null); setSelectedStop(item); } }} role="button" tabIndex={0} aria-label={`${item.name}, ${meta.label}, ${item.region}`}><g transform={`scale(${1 / zoom})`}><title>{item.name} · {meta.label} · {item.region}</title><circle r={item.importance === "critical" ? 10 : 8} fill="white" stroke={meta.color} strokeWidth="2.3" /><text textAnchor="middle" dominantBaseline="central" fill={meta.color} fontSize="11" fontWeight="800">{meta.symbol}</text>{!memoryMode && <text className="marker-label" x="12" y="-9">{item.name}</text>}<circle className="marker-hit" r="20" fill="transparent" /></g></g>; })}
              {!blankMode && !memoryMode && thematicClusters.map((cluster, index) => { if (cluster.items.length > 1) return <g key={cluster.id} className="map-cluster thematic" transform={`translate(${cluster.x} ${cluster.y})`} onClick={(event) => { event.stopPropagation(); focusMapPoint({ x: cluster.x, y: cluster.y }, Math.max(2.35, zoom * 1.65)); }} role="button" tabIndex={0} aria-label={`${cluster.items.length} tematik nokta; büyüt`}><g transform={`scale(${1 / zoom})`}><circle r="18" /><text textAnchor="middle" dominantBaseline="central">+{cluster.items.length}</text><title>{cluster.items.map((item) => `${item.name} (${item.place})`).join(", ")}</title></g></g>; const item = cluster.items[0]; const left = index % 3 === 0; const lower = index % 2 === 0; return <g className={`theme-marker ${item.importance} ${selectedThematic?.id === item.id ? "selected" : ""}`} key={item.id} transform={`translate(${cluster.x} ${cluster.y})`} onClick={(event) => { event.stopPropagation(); setSelectedStop(null); setSelectedRegion(null); setSelectedThematic(item); }} role="button" tabIndex={0} aria-label={`${item.name}, ${item.place}, ${thematicLayerMeta[item.layer].label}`}><g transform={`scale(${1 / zoom})`}><title>{item.name} · {item.place} · {thematicLayerMeta[item.layer].label}</title><circle className="theme-halo" r={item.importance === "critical" ? 12 : 10} fill="white" stroke={item.color} strokeWidth="2.5" /><text className="theme-symbol" textAnchor="middle" dominantBaseline="central">{item.icon}</text><path className="theme-leader" d={`M ${left ? -10 : 10} 0 L ${left ? -17 : 17} ${lower ? 10 : -10}`} /><text className="theme-label" textAnchor={left ? "end" : "start"} x={left ? -19 : 19} y={lower ? 15 : -12}>{item.name}</text><circle className="marker-hit" r="22" fill="transparent" /></g></g>; })}
              {Object.entries(placements).map(([id, placement]) => { const item = stops.find((value) => value.id === id); if (!item) return null; return <g key={id} transform={`translate(${placement.x} ${placement.y})`}><rect x={-42} y={-13} width="84" height="26" rx="7" fill={placement.correct ? "#27ae60" : "#e74c3c"} stroke="white" strokeWidth="2" /><text textAnchor="middle" dominantBaseline="central" fill="white" fontSize="10" fontWeight="800">{item.name}</text></g>; })}
              </g>
            </svg>}
            {!blankMode && <div className="zoom-controls" onPointerDown={(event) => event.stopPropagation()}><Button size="icon" variant="outline" onClick={(event) => { event.stopPropagation(); zoomTo(zoom * 1.3); }} aria-label="Haritayı yakınlaştır"><ZoomIn /></Button><span>{Math.round(zoom * 100)}%</span><Button size="icon" variant="outline" disabled={zoom <= 1} onClick={(event) => { event.stopPropagation(); zoomTo(zoom / 1.3); }} aria-label="Haritayı uzaklaştır"><ZoomOut /></Button><Button size="icon" variant="outline" disabled={zoom === 1} onClick={(event) => { event.stopPropagation(); zoomTo(1); }} aria-label="Haritayı ortala"><LocateFixed /></Button></div>}
            <div className="map-legend">{activeThemes.length ? activeThemes.map((key) => <span key={key}><i style={{ color: thematicLayerMeta[key].color }}>{thematicLayerMeta[key].icon}</i>{thematicLayerMeta[key].label} · {visibleThematic.filter((item) => item.layer === key).length}</span>) : Object.entries(typeMeta).map(([key, meta]) => <span key={key}><i style={{ color: meta.color }}>{meta.symbol}</i>{meta.label}</span>)}</div><div className="map-note">Her işaret gerçek konumunda · ada veya noktaya dokun</div>
          </div>

          {selectedStop && !memoryMode && !blankMode && <StopInfoPanel key={selectedStop.id} stop={selectedStop} onClose={() => setSelectedStop(null)} onSpeak={speak} onRoute={() => { setRouteIds((value) => Array.from(new Set([...value, selectedStop.id]))); toast.success(`${selectedStop.name} rotaya eklendi`); }} />}
          {selectedThematic && !memoryMode && !blankMode && <ThematicInfoPanel key={selectedThematic.id} item={selectedThematic} onClose={() => setSelectedThematic(null)} onSpeak={speak} onRoute={() => { setRouteIds((value) => Array.from(new Set([...value, selectedThematic.id]))); toast.success(`${selectedThematic.name} rotaya eklendi`); }} />}
          {selectedRegion && activeTab === "atlas" && <RegionCard region={regions.find((item) => item.name === selectedRegion)!} onClose={() => setSelectedRegion(null)} onFocus={() => focusRegion(selectedRegion)} />}
          {memoryTarget && memoryMode && <aside className={`memory-prompt ${memoryFeedback?.startsWith("✅") ? "success" : memoryFeedback?.startsWith("❌") ? "error" : ""}`}><div className="memory-visual" style={{ color: typeMeta[memoryTarget.type].color }}>{typeMeta[memoryTarget.type].symbol}</div><div><small>{typeMeta[memoryTarget.type].label.toLocaleUpperCase("tr-TR")} · {memoryTarget.region}</small><h2>Bu noktanın adı ne?</h2></div><div className="memory-options">{answerOptions.map((name) => <button key={name} onClick={() => chooseMemory(name)}>{name}</button>)}</div>{memoryFeedback && <p>{memoryFeedback}<Button size="sm" onClick={() => { setMemoryTarget(null); setMemoryFeedback(null); }}>Devam</Button></p>}</aside>}
          {!!routeIds.length && <div className="route-chip"><MapPinned /><b>Rota:</b> {routeIds.length} durak <button onClick={() => setRouteIds([])}>Temizle</button></div>}
        </section>

        {activeTab === "atlas" && <aside className={`right-panel ${rightOpen ? "open" : "closed"}`}>
          <Button className="right-toggle" onClick={() => setRightPanel(!rightOpen)} aria-label={rightOpen ? "Sağ paneli gizle" : "Sağ paneli aç"}>{rightOpen ? <ChevronRight /> : <ChevronLeft />}<span>{rightOpen ? "Gizle" : "Aç"}</span></Button>
          <div className="panel-head"><div><small>GENERALATLAS</small><h2>Veri paneli</h2></div><MapPinned /></div>
          <ScrollArea className="panel-scroll">
            <section className="panel-section"><p className="section-label">YÜZ ÖLÇÜM SIRALAMASI</p><div className="area-ranking">{regions.slice().sort((a, z) => parseFloat(z.area.replace("%", "").replace(",", ".")) - parseFloat(a.area.replace("%", "").replace(",", "."))).map((region, index) => <button key={region.name} onClick={() => setSelectedRegion(region.name)}><b>{index + 1}</b><span>{region.name}</span><em>{region.area}</em></button>)}</div></section>
            {selectedRegions.length > 0 && <section className="panel-section"><p className="section-label">BÖLGE KARŞILAŞTIRMASI</p><div className="compare-cards">{selectedRegions.map((name) => { const region = regions.find((item) => item.name === name)!; const theme = activeThemes[0] || "tarim"; const field = theme === "hayvancilik" ? region.hayvancilik : theme === "maden" ? region.maden : theme === "ulasim" ? region.gecit : theme === "nufus" ? region.yerlesme : region.tarim; return <article key={name} style={{ borderColor: regionColors[name] }}><b>{name}</b><small>{layerLabels.find(([key]) => key === theme)?.[1]}</small><p>{field.join(" · ")}</p></article>; })}</div></section>}
            <section className="panel-section"><p className="section-label">MADENLER - KPSS TABLOSU</p><div className="table-wrap"><table><thead><tr><th>Maden</th><th>Başlıca yerler</th><th>KPSS</th></tr></thead><tbody>{mineRows.map((row) => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[3]}</td></tr>)}</tbody></table></div></section>
            <section className="panel-section"><p className="section-label">KPSS ÇALIŞMA ÖNCELİĞİ</p><div className="table-wrap trend-table"><table><thead><tr><th>Konu</th><th>Öncelik</th><th>Soru dili</th></tr></thead><tbody>{examTrendRows.map((row) => <tr key={row[0]} title={row[3]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody></table></div></section>
            <section className="panel-section atlas-tip"><p className="section-label">HARİTA KODLARI</p><b>KA-MA-YU-BO-AY-MEN</b><span>Ege horstları kuzeyden güneye</span><b>BA-GE-KÜ-BÜ</b><span>Ege grabenleri: Bakırçay, Gediz, Küçük ve Büyük Menderes</span><b>KÜ-CAN-GİR-KAÇ</b><span>Karadeniz dağları batıdan doğuya</span><b>AĞ-TEN-SÜP-NEM</b><span>Doğu Anadolu volkanları doğudan batıya</span><b>L-D-U-P-O</b><span>Karst dizisi: lapya, dolin, uvala, polye, obruk</span><b>KAF kuzey · DAF güneydoğu</b><span>İki ana deprem kuşağını Karlıova&apos;da birleştir</span></section>
          </ScrollArea>
        </aside>}
        </>}
      </div>
      {fallbackText && <TtsFallbackModal text={fallbackText} onClose={() => setFallbackText(null)} />}
      <Toaster position="top-center" richColors />
    </main>
  );
}
