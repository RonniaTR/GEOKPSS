"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, BarChart3, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, Compass, Gauge, MapPin, Play, RotateCcw, Sparkles, Target, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { atlasQuizBank, quizTopics, totalAtlasQuestions, type AtlasQuizQuestion, type QuizTopicKey } from "@/lib/quiz-data";
import { provinceRegion, regionColors } from "@/lib/geography-data";
import { topicCurriculum } from "@/lib/learning-data";

type MapData = { viewBox: string; provinces: Array<{ name: string; paths: string[] }> };
type QuizMode = "koc" | "tespit" | "ogren" | "sinav" | "bul" | "yanlis" | "harita";

type TopicSummary = {
  key: QuizTopicKey;
  label: string;
  icon: string;
  color: string;
  answered: number;
  correct: number;
  wrong: number;
  rate: number;
  mastered: number;
};

const VIEW_W = 1200;
const VIEW_H = 560;
const MIN_LON = 25.55;
const MAX_LON = 45.05;
const MIN_LAT = 35.75;
const MAX_LAT = 42.25;

const modes: Array<{ key: QuizMode; label: string; icon: React.ReactNode; hint: string }> = [
  { key: "koc", label: "Bugünkü Plan", icon: <Compass />, hint: "Kişisel çalışma rotası" },
  { key: "tespit", label: "Seviye Tespit", icon: <ClipboardCheck />, hint: "13 konu · 26 soru" },
  { key: "ogren", label: "Öğrenerek Çöz", icon: <BookOpen />, hint: "Anında açıklama" },
  { key: "sinav", label: "Deneme", icon: <Clock3 />, hint: "30 soru, toplu sonuç" },
  { key: "bul", label: "Haritada Bul", icon: <MapPin />, hint: "10 doğrudan konum" },
  { key: "yanlis", label: "Yanlış Kampı", icon: <AlertTriangle />, hint: "Hataları kapat" },
  { key: "harita", label: "Kazanım Haritası", icon: <BarChart3 />, hint: "Kırmızı–sarı–yeşil" },
];

function project([lat, lon]: [number, number]) {
  return {
    x: 18 + ((lon - MIN_LON) / (MAX_LON - MIN_LON)) * (VIEW_W - 36),
    y: 20 + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (VIEW_H - 40),
  };
}

const TurkeyBase = memo(function TurkeyBase({ mapData }: { mapData: MapData }) {
  return <g>{mapData.provinces.flatMap((province) => { const region = provinceRegion[province.name] || "İç Anadolu"; return province.paths.map((path, pathIndex) => <path key={`${province.name}-${pathIndex}`} d={path} fill={regionColors[region]} fillOpacity=".2" stroke="#668087" strokeWidth=".7"><title>{province.name}</title></path>); })}</g>;
});

function CoachDashboard({ summaries, answered, correct, diagnosticDone, onDiagnostic, onPractice, onMastery }: {
  summaries: TopicSummary[];
  answered: number;
  correct: number;
  diagnosticDone: boolean;
  onDiagnostic: () => void;
  onPractice: (topic: QuizTopicKey, mode: QuizMode) => void;
  onMastery: (topic: QuizTopicKey) => void;
}) {
  const sorted = summaries.slice().sort((a, b) => (a.answered ? a.rate : -1) - (b.answered ? b.rate : -1));
  const weak = sorted.find((item) => item.answered > 0) || summaries[0];
  const fresh = summaries.slice().sort((a, b) => a.answered - b.answered)[0];
  const wrongTotal = summaries.reduce((sum, item) => sum + item.wrong, 0);
  const wrongFocus = summaries.slice().sort((a, b) => b.wrong - a.wrong)[0];
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  return <div className="coach-scroll">
    <section className="coach-hero">
      <div className="coach-hero-copy"><span><Sparkles /> KPSS COĞRAFYA KOÇU</span><h2>Bugünkü çalışma rotan hazır</h2><p>{diagnosticDone ? "Sonuçlarına göre yanlışlarını kapatıp en zayıf konunu güçlendireceğiz." : "Önce 26 soruluk ölçümü tamamla; 13 konunun çalışma sırası otomatik oluşsun."}</p></div>
      <div className="coach-ring" style={{ "--coach-rate": `${accuracy * 3.6}deg` } as React.CSSProperties}><div><b>%{accuracy}</b><span>genel başarı</span></div></div>
    </section>

    <section className="coach-metrics" aria-label="Genel çalışma özeti">
      <article><Gauge /><div><b>{answered}/{totalAtlasQuestions}</b><span>çözülen soru</span></div></article>
      <article><CheckCircle2 /><div><b>{correct}</b><span>doğru cevap</span></div></article>
      <article><Target /><div><b>{summaries.reduce((sum, item) => sum + item.mastered, 0)}/78</b><span>güçlü kazanım</span></div></article>
    </section>

    <section className="daily-plan">
      <div className="section-title"><div><small>20 DAKİKALIK PLAN</small><h3>Bugün ne çalışmalısın?</h3></div><span>3 görev</span></div>
      <div className="daily-task-grid">
        <article className="primary-task"><i>1</i><div><small>{diagnosticDone ? "ÖNCELİKLİ TEKRAR" : "BAŞLANGIÇ ÖLÇÜMÜ"}</small><h4>{diagnosticDone ? (wrongTotal ? `${wrongTotal} açık yanlışı kapat` : "Başarı seviyeni koru") : "13 konuda seviyeni ölç"}</h4><p>{diagnosticDone ? (wrongTotal ? "Yanlış yaptığın sorular, açıklamalarıyla yeniden sıraya alınacak." : "Yeni sorularla güçlü konularının kalıcılığını kontrol et.") : "Her konudan iki haritalı soruyla gerçek başlangıç seviyeni çıkar."}</p></div><Button onClick={() => diagnosticDone ? onPractice(wrongTotal ? wrongFocus.key : weak.key, wrongTotal ? "yanlis" : "ogren") : onDiagnostic()}><Play /> {diagnosticDone ? "Görevi başlat" : "Tespiti başlat"}</Button></article>
        <article><i>2</i><div><small>ZAYIF KONU</small><h4>{weak.label}</h4><p>{weak.answered ? `%${weak.rate} başarı · 6 soruluk güçlendirme` : "Henüz ölçülmedi · temelden başla"}</p></div><Button variant="outline" onClick={() => onPractice(weak.key, "ogren")}>Çalış</Button></article>
        <article><i>3</i><div><small>HARİTA HAFIZASI</small><h4>{fresh.label}</h4><p>{fresh.answered}/30 soru · konumu bilgiye dönüştür</p></div><Button variant="outline" onClick={() => onPractice(fresh.key, "bul")}>Haritada bul</Button></article>
      </div>
    </section>

    <section className="curriculum-center">
      <div className="section-title"><div><small>KAZANIM KONTROL MERKEZİ</small><h3>13 konu · 78 kritik kazanım</h3></div><span>Güçlü ≥ %80</span></div>
      <div className="curriculum-grid">{summaries.map((item) => <button key={item.key} onClick={() => onMastery(item.key)} style={{ "--topic-color": item.color } as React.CSSProperties}>
        <div className="curriculum-card-head"><i>{item.icon}</i><span><b>{item.label}</b><small>{topicCurriculum[item.key].objective}</small></span><em>%{item.rate}</em></div>
        <div className="curriculum-progress"><span style={{ width: `${item.rate}%` }} /></div>
        <footer><span>{item.answered}/30 soru</span><span>{item.mastered}/6 güçlü</span><strong>{item.answered === 0 ? "Başlanmadı" : item.rate >= 80 ? "Güçlü" : item.rate >= 50 ? "Tekrar" : "Temel çalışma"}</strong></footer>
      </button>)}</div>
    </section>
  </div>;
}

function DiagnosticResult({ summaries, onPlan, onRetry, onPractice }: { summaries: TopicSummary[]; onPlan: () => void; onRetry: () => void; onPractice: (topic: QuizTopicKey) => void }) {
  const totalCorrect = summaries.reduce((sum, item) => sum + item.correct, 0);
  const rate = Math.round((totalCorrect / 26) * 100);
  const level = rate >= 80 ? "Güçlü başlangıç" : rate >= 60 ? "Orta–güçlü seviye" : rate >= 40 ? "Gelişen seviye" : "Temel güçlendirme";
  return <div className="diagnostic-result coach-scroll">
    <section className="diagnostic-score"><div><ClipboardCheck /><span>SEVİYE TESPİT TAMAMLANDI</span><h2>{level}</h2><p>13 konunun tamamı ölçüldü. Günlük çalışma rotan, önce en çok puan getirecek açıklarından başlayacak.</p></div><aside><b>{totalCorrect}<small>/26</small></b><span>%{rate} başarı</span></aside></section>
    <div className="diagnostic-actions"><Button onClick={onPlan}><Compass /> Kişisel planımı aç</Button><Button variant="outline" onClick={onRetry}><RotateCcw /> Yeniden ölç</Button></div>
    <section className="diagnostic-topic-results"><div className="section-title"><div><small>KONU RAPORU</small><h3>Nereden başlamalısın?</h3></div><span>Her konu 2 soru</span></div>{summaries.slice().sort((a, b) => a.rate - b.rate).map((item) => <button key={item.key} onClick={() => onPractice(item.key)} style={{ "--topic-color": item.color } as React.CSSProperties}><i>{item.icon}</i><div><b>{item.label}</b><span><em style={{ width: `${item.rate}%` }} /></span></div><strong>{item.correct}/2</strong><small>{item.rate === 100 ? "Güçlü" : item.rate === 50 ? "Tekrar" : "Öncelikli"}</small><ChevronRight /></button>)}</section>
  </div>;
}

export function QuizArena({ mapData }: { mapData: MapData | null }) {
  const [mode, setMode] = useState<QuizMode>("koc");
  const [topic, setTopic] = useState<QuizTopicKey>("fiziki");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [retryAnswers, setRetryAnswers] = useState<Record<string, number>>({});
  const [wrongQueue, setWrongQueue] = useState<string[]>([]);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, number>>({});
  const [diagnosticSubmitted, setDiagnosticSubmitted] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const questionGridRef = useRef<HTMLDivElement | null>(null);
  const questionPaperRef = useRef<HTMLElement | null>(null);
  const topicMeta = quizTopics.find((item) => item.key === topic)!;
  const baseQuestions = atlasQuizBank[topic];
  const diagnosticQuestions = useMemo(() => quizTopics.flatMap((item) => [atlasQuizBank[item.key][6], atlasQuizBank[item.key][25]]), []);
  const questions = useMemo(() => {
    if (mode === "tespit") return diagnosticQuestions;
    if (mode === "koc") return [];
    if (mode === "bul") return baseQuestions.filter((item) => item.format === "Numaralı harita").slice(0, 10);
    if (mode === "yanlis") return baseQuestions.filter((item) => wrongQueue.includes(item.id));
    return baseQuestions;
  }, [baseQuestions, diagnosticQuestions, mode, wrongQueue]);
  const safeIndex = Math.min(questionIndex, Math.max(0, questions.length - 1));
  const question = questions[safeIndex];
  const currentAnswers = mode === "sinav" ? examAnswers : mode === "tespit" ? diagnosticAnswers : mode === "yanlis" ? retryAnswers : answers;
  const picked = question ? currentAnswers[question.id] : undefined;
  const reveal = picked !== undefined && (mode === "sinav" ? examSubmitted : mode === "tespit" ? diagnosticSubmitted : true);
  const displayTopicMeta = mode === "tespit" && question ? quizTopics.find((item) => item.key === question.topic)! : topicMeta;
  const activeTopicKey = mode === "tespit" && question ? question.topic : topic;

  const selectAnswer = (option: number) => {
    if (!question) return;
    if (mode === "tespit") { if (!diagnosticSubmitted) setDiagnosticAnswers((value) => ({ ...value, [question.id]: option })); }
    else if (mode === "sinav") { if (!examSubmitted) setExamAnswers((value) => ({ ...value, [question.id]: option })); }
    else if (mode === "yanlis" && !reveal) { setRetryAnswers((value) => ({ ...value, [question.id]: option })); if (option === question.correct) setAnswers((value) => ({ ...value, [question.id]: option })); }
    else if (!reveal) setAnswers((value) => ({ ...value, [question.id]: option }));
  };

  useEffect(() => {
    let restored: Record<string, number> = {};
    let restoredDiagnostic: { answers?: Record<string, number>; submitted?: boolean } = {};
    try { const saved = localStorage.getItem("sinavmatikAtlasQuiz"); if (saved) restored = JSON.parse(saved); } catch { /* Bozuk yerel kayıt yok sayılır. */ }
    try { const saved = localStorage.getItem("sinavmatikAtlasDiagnostic"); if (saved) restoredDiagnostic = JSON.parse(saved); } catch { /* Bozuk seviye tespit kaydı yok sayılır. */ }
    window.requestAnimationFrame(() => { setAnswers(restored); setDiagnosticAnswers(restoredDiagnostic.answers || {}); setDiagnosticSubmitted(Boolean(restoredDiagnostic.submitted)); setHydrated(true); });
  }, []);

  useEffect(() => { if (hydrated) localStorage.setItem("sinavmatikAtlasQuiz", JSON.stringify(answers)); }, [answers, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem("sinavmatikAtlasDiagnostic", JSON.stringify({ answers: diagnosticAnswers, submitted: diagnosticSubmitted })); }, [diagnosticAnswers, diagnosticSubmitted, hydrated]);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      questionGridRef.current?.scrollTo({ top: 0 });
      questionPaperRef.current?.scrollTo({ top: 0 });
    });
  }, [question?.id, mode, topic]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!question || mode === "harita" || mode === "koc") return;
      if (["1", "2", "3", "4", "5"].includes(event.key) && (!reveal || mode === "sinav" || mode === "tespit")) selectAnswer(Number(event.key) - 1);
      if (event.key === "ArrowRight") setQuestionIndex((value) => Math.min(questions.length - 1, value + 1));
      if (event.key === "ArrowLeft") setQuestionIndex((value) => Math.max(0, value - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, question?.id, questions.length, reveal]);

  const stats = useMemo(() => {
    let answered = 0; let correct = 0;
    quizTopics.forEach((item) => atlasQuizBank[item.key].forEach((quiz) => { if (answers[quiz.id] !== undefined) { answered += 1; if (answers[quiz.id] === quiz.correct) correct += 1; } }));
    return { answered, correct };
  }, [answers]);

  const topicStats = useMemo(() => {
    const answered = baseQuestions.filter((item) => answers[item.id] !== undefined).length;
    const correct = baseQuestions.filter((item) => answers[item.id] === item.correct).length;
    const wrong = answered - correct;
    return { answered, correct, wrong, rate: answered ? Math.round((correct / answered) * 100) : 0 };
  }, [answers, baseQuestions]);

  const topicSummaries = useMemo<TopicSummary[]>(() => quizTopics.map((item) => {
    const topicQuestions = atlasQuizBank[item.key];
    const answered = topicQuestions.filter((quiz) => answers[quiz.id] !== undefined).length;
    const correct = topicQuestions.filter((quiz) => answers[quiz.id] === quiz.correct).length;
    const outcomes = topicCurriculum[item.key].outcomes;
    const mastered = outcomes.filter((_, outcomeIndex) => {
      const group = topicQuestions.filter((__, questionNumber) => questionNumber % outcomes.length === outcomeIndex);
      const groupAnswered = group.filter((quiz) => answers[quiz.id] !== undefined).length;
      const groupCorrect = group.filter((quiz) => answers[quiz.id] === quiz.correct).length;
      return groupAnswered >= 2 && groupCorrect / groupAnswered >= .8;
    }).length;
    return { ...item, answered, correct, wrong: answered - correct, rate: answered ? Math.round(correct / answered * 100) : 0, mastered };
  }), [answers]);

  const diagnosticSummaries = useMemo<TopicSummary[]>(() => quizTopics.map((item) => {
    const topicQuestions = diagnosticQuestions.filter((quiz) => quiz.topic === item.key);
    const answered = topicQuestions.filter((quiz) => diagnosticAnswers[quiz.id] !== undefined).length;
    const correct = topicQuestions.filter((quiz) => diagnosticAnswers[quiz.id] === quiz.correct).length;
    return { ...item, answered, correct, wrong: answered - correct, rate: Math.round(correct / 2 * 100), mastered: correct === 2 ? 1 : 0 };
  }), [diagnosticAnswers, diagnosticQuestions]);

  const outcomeStats = useMemo(() => topicCurriculum[topic].outcomes.map((label, outcomeIndex, outcomes) => {
    const group = baseQuestions.filter((_, questionNumber) => questionNumber % outcomes.length === outcomeIndex);
    const answered = group.filter((quiz) => answers[quiz.id] !== undefined).length;
    const correct = group.filter((quiz) => answers[quiz.id] === quiz.correct).length;
    const rate = answered ? Math.round(correct / answered * 100) : 0;
    return { label, answered, correct, rate };
  }), [answers, baseQuestions, topic]);

  const masteryPoints = useMemo(() => {
    const grouped = new Map<string, { question: AtlasQuizQuestion; answered: number; correct: number }>();
    baseQuestions.forEach((item) => {
      const current = grouped.get(item.sourceId) || { question: item, answered: 0, correct: 0 };
      if (answers[item.id] !== undefined) { current.answered += 1; if (answers[item.id] === item.correct) current.correct += 1; }
      grouped.set(item.sourceId, current);
    });
    return [...grouped.values()].map((item) => ({ ...item, rate: item.answered ? item.correct / item.answered : -1 }));
  }, [answers, baseQuestions]);

  const selectMode = (next: QuizMode) => {
    setMode(next); setQuestionIndex(0);
    if (next === "sinav") { setExamAnswers({}); setExamSubmitted(false); }
    if (next === "yanlis") { setRetryAnswers({}); setWrongQueue(baseQuestions.filter((item) => answers[item.id] !== undefined && answers[item.id] !== item.correct).map((item) => item.id)); }
  };

  const openPractice = (key: QuizTopicKey, next: QuizMode) => {
    setTopic(key); setMode(next); setQuestionIndex(0); setExamSubmitted(false); setExamAnswers({});
    if (next === "yanlis") { setRetryAnswers({}); setWrongQueue(atlasQuizBank[key].filter((item) => answers[item.id] !== undefined && answers[item.id] !== item.correct).map((item) => item.id)); }
  };

  const startDiagnostic = () => { setDiagnosticAnswers({}); setDiagnosticSubmitted(false); setQuestionIndex(0); setMode("tespit"); };

  const submitDiagnostic = () => {
    if (Object.keys(diagnosticAnswers).length < diagnosticQuestions.length) return;
    setDiagnosticSubmitted(true);
    setAnswers((value) => ({ ...value, ...diagnosticAnswers }));
  };

  const selectTopic = (key: QuizTopicKey) => {
    setTopic(key); setQuestionIndex(0); setExamSubmitted(false); setExamAnswers({});
    if (mode === "yanlis") { setRetryAnswers({}); setWrongQueue(atlasQuizBank[key].filter((item) => answers[item.id] !== undefined && answers[item.id] !== item.correct).map((item) => item.id)); }
  };

  const resetTopic = () => {
    const ids = new Set(atlasQuizBank[topic].map((item) => item.id));
    setAnswers((value) => Object.fromEntries(Object.entries(value).filter(([id]) => !ids.has(id))));
    setExamAnswers({}); setRetryAnswers({}); setWrongQueue([]); setExamSubmitted(false); setQuestionIndex(0);
  };

  const examScore = baseQuestions.filter((item) => examAnswers[item.id] === item.correct).length;
  const goNext = () => setQuestionIndex((value) => Math.min(questions.length - 1, value + 1));

  return (
    <section className="quiz-arena" aria-label="KPSS haritalı soru merkezi">
      <aside className="quiz-topic-rail">
        <div className="quiz-rail-head"><Target /><div><small>ÖZGÜN KPSS ÖNLİSANS</small><h2>Harita Soru Merkezi</h2></div></div>
        <div className="quiz-total"><Trophy /><div><b>{stats.correct}/{stats.answered}</b><span>doğru · {totalAtlasQuestions} soru</span></div></div>
        <div className="quiz-topic-scroll" aria-label="13 KPSS konu bölümü"><div className="quiz-topic-list">{quizTopics.map((item) => {
          const done = atlasQuizBank[item.key].filter((quiz) => answers[quiz.id] !== undefined).length;
          const correct = atlasQuizBank[item.key].filter((quiz) => answers[quiz.id] === quiz.correct).length;
          const tone = done === 0 ? "new" : correct / done >= .8 ? "strong" : correct / done >= .5 ? "medium" : "weak";
          return <button key={item.key} className={`${activeTopicKey === item.key ? "active" : ""} ${tone}`} onClick={() => mode === "koc" ? openPractice(item.key, "harita") : mode === "tespit" ? openPractice(item.key, "ogren") : selectTopic(item.key)} style={{ "--topic-color": item.color } as React.CSSProperties}><i>{item.icon}</i><span><b>{item.label}</b><small>{done}/30 · {done ? `%${Math.round(correct / done * 100)}` : "yeni"}</small></span><em>{done === 30 ? "✓" : 30}</em></button>;
        })}</div></div>
      </aside>

      <div className="quiz-workspace">
        <header className="quiz-header">
          <div><span style={{ color: mode === "koc" ? "#e67e22" : displayTopicMeta.color }}>{mode === "koc" ? "◎" : mode === "tespit" ? "✓" : displayTopicMeta.icon}</span><div><small>{mode === "koc" ? "Kişisel KPSS coğrafya rotası" : mode === "tespit" ? diagnosticSubmitted ? "13 konu ölçüldü" : `${question?.format || "Haritalı ölçüm"} · cevaplar gizli` : mode === "harita" ? "Kazanım analizi" : question ? `${question.format} · ${question.level}` : "Yanlış bulunamadı"}</small><h1>{mode === "koc" ? "Bugünkü Çalışmam" : mode === "tespit" ? "Seviye Tespit" : displayTopicMeta.label}</h1></div></div>
          <div className="quiz-progress"><span>{mode === "koc" ? `${stats.answered}/${totalAtlasQuestions} soru` : mode === "tespit" ? diagnosticSubmitted ? "Ölçüm tamamlandı" : `Soru ${safeIndex + 1}/26` : mode === "harita" ? `%${topicStats.rate} başarı` : questions.length ? `Soru ${safeIndex + 1}/${questions.length}` : "0 soru"}</span><div><i style={{ width: `${mode === "koc" ? (stats.answered / totalAtlasQuestions) * 100 : mode === "tespit" ? diagnosticSubmitted ? 100 : ((safeIndex + 1) / 26) * 100 : mode === "harita" ? topicStats.rate : questions.length ? ((safeIndex + 1) / questions.length) * 100 : 0}%`, background: mode === "koc" ? "#e67e22" : displayTopicMeta.color }} /></div></div>
        </header>

        <nav className="quiz-mode-bar" aria-label="Soru çalışma modu">{modes.map((item) => <button key={item.key} className={mode === item.key ? "active" : ""} onClick={() => selectMode(item.key)}>{item.icon}<span><b>{item.label}</b><small>{item.hint}</small></span></button>)}</nav>

        {mode === "koc" ? <CoachDashboard summaries={topicSummaries} answered={stats.answered} correct={stats.correct} diagnosticDone={diagnosticSubmitted} onDiagnostic={startDiagnostic} onPractice={openPractice} onMastery={(key) => openPractice(key, "harita")} /> : mode === "tespit" && diagnosticSubmitted ? <DiagnosticResult summaries={diagnosticSummaries} onPlan={() => setMode("koc")} onRetry={startDiagnostic} onPractice={(key) => openPractice(key, "ogren")} /> : mode === "harita" ? <div className="quiz-grid mastery-grid">
          <section className="quiz-map-card"><div className="quiz-map-caption"><b>Kazanım Isı Haritası</b><span>Yeşil: güçlü · sarı: tekrar · kırmızı: açık</span></div>{!mapData ? <div className="quiz-map-loading">Harita hazırlanıyor…</div> : <svg viewBox={mapData.viewBox} role="img" aria-label={`${topicMeta.label} kazanım haritası`}><TurkeyBase mapData={mapData} />{masteryPoints.map((item) => { const point = project(item.question.targetCoordinates); const color = item.rate < 0 ? "#8a9aa6" : item.rate >= .8 ? "#249653" : item.rate >= .5 ? "#e0a51b" : "#dc3f36"; return <g key={item.question.sourceId} className="mastery-pin" transform={`translate(${point.x} ${point.y})`}><circle r="14" fill={color} /><text textAnchor="middle" dominantBaseline="central">{item.answered || "·"}</text><title>{item.question.targetName}: {item.answered ? `%${Math.round(item.rate * 100)}` : "henüz çözülmedi"}</title></g>; })}</svg>}<div className="quiz-map-tip">Bir noktadaki sayı, o kazanımdan çözdüğün soru adedidir.</div></section>
          <article className="quiz-paper mastery-paper"><div className="mastery-score"><b>%{topicStats.rate}</b><span>{topicStats.correct} doğru · {topicStats.wrong} yanlış · {30 - topicStats.answered} boş</span></div><h2>Kazanım kontrolü</h2><div className="outcome-checklist">{outcomeStats.map((item) => <div key={item.label} className={item.answered === 0 ? "new" : item.rate >= 80 ? "strong" : item.rate >= 50 ? "medium" : "weak"}><span /><div><b>{item.label}</b><small>{item.answered ? `${item.correct}/${item.answered} doğru · %${item.rate}` : "Henüz ölçülmedi"}</small></div><em>{item.answered === 0 ? "Yeni" : item.rate >= 80 ? "Güçlü" : item.rate >= 50 ? "Tekrar" : "Çalış"}</em></div>)}</div><h2>Akıllı tekrar sırası</h2><ol>{masteryPoints.slice().sort((a, z) => a.rate - z.rate).slice(0, 5).map((item) => <li key={item.question.sourceId}><span style={{ background: item.rate < 0 ? "#8a9aa6" : item.rate >= .8 ? "#249653" : item.rate >= .5 ? "#e0a51b" : "#dc3f36" }} /><div><b>{item.question.targetName}</b><small>{item.answered ? `${item.correct}/${item.answered} doğru` : "Henüz çalışılmadı"}</small></div></li>)}</ol><Button onClick={() => selectMode(topicStats.wrong ? "yanlis" : "ogren")}><RotateCcw /> {topicStats.wrong ? "Yanlış kampını başlat" : "Öğrenerek çöz"}</Button></article>
        </div> : !question ? <div className="quiz-empty"><Trophy /><h2>Bu konuda açık yanlışın yok</h2><p>Yeni sorular çözebilir veya kazanım haritanı inceleyebilirsin.</p><Button onClick={() => selectMode("ogren")}>Sorulara dön</Button></div> : <div className="quiz-grid" ref={questionGridRef}>
          <section className="quiz-map-card">
            <div className="quiz-map-caption"><b>Türkiye Haritası</b><span>{mode === "tespit" ? `${displayTopicMeta.label} · ölçüm sorusu` : mode === "bul" ? "Cevap için numaraya dokun" : "İşaretleri okuyarak cevapla"}</span></div>
            {!mapData ? <div className="quiz-map-loading">Harita hazırlanıyor…</div> : <svg viewBox={mapData.viewBox} role="img" aria-label={`${displayTopicMeta.label} sorusu Türkiye haritası`}><TurkeyBase mapData={mapData} />{question.markers.map((marker, index) => { const point = project(marker.coordinates); const chosen = mode === "bul" && picked === index; const correct = mode === "bul" && reveal && index === question.correct; const wrong = mode === "bul" && reveal && picked === index && index !== question.correct; return <g key={`${marker.label}-${index}`} transform={`translate(${point.x} ${point.y})`} className={`${marker.emphasized ? "quiz-pin emphasized" : "quiz-pin"} ${chosen ? "chosen" : ""} ${correct ? "correct" : ""} ${wrong ? "wrong" : ""}`} onClick={() => mode === "bul" && selectAnswer(index)} role={mode === "bul" ? "button" : undefined} tabIndex={mode === "bul" ? 0 : undefined}><circle r={marker.emphasized ? 21 : 17} /><text textAnchor="middle" dominantBaseline="central">{marker.label}</text></g>; })}</svg>}
            <div className="quiz-map-tip">{mode === "tespit" ? "Cevaplar test bitene kadar gösterilmez; ilk kararını değiştirmeden ilerle." : mode === "bul" ? "Konumu seç: kıyı–iç kesim ve doğu–batı ayrımını önce yap." : "Önce konumu, sonra neden–sonuç bağını kur."}</div>
          </section>

          <article className="quiz-paper" ref={questionPaperRef}>
            <div className="quiz-paper-meta"><span className="exam-seal">ÖZGÜN · KPSS ÖNLİSANS</span><span>{question.format}</span><span>{question.level}</span></div>
            {mode === "tespit" && <div className="diagnostic-jump" aria-label="Seviye tespit soru numaraları">{diagnosticQuestions.map((item, index) => <button key={item.id} className={`${index === safeIndex ? "active" : ""} ${diagnosticAnswers[item.id] !== undefined ? "answered" : ""}`} onClick={() => setQuestionIndex(index)} aria-label={`${index + 1}. soruya git`}>{index + 1}</button>)}</div>}
            <h2><b>{safeIndex + 1}.</b> {question.stem}</h2>
            {mode !== "bul" && <div className="quiz-options">{question.options.map((option, optionIndex) => {
              const isCorrect = reveal && optionIndex === question.correct;
              const isWrong = reveal && picked === optionIndex && !isCorrect;
              const selected = ((mode === "sinav" && !examSubmitted) || (mode === "tespit" && !diagnosticSubmitted)) && picked === optionIndex;
              return <button key={`${option}-${optionIndex}`} disabled={mode === "sinav" ? examSubmitted : mode === "tespit" ? diagnosticSubmitted : reveal} onClick={() => selectAnswer(optionIndex)} className={isCorrect ? "correct" : isWrong ? "wrong" : selected ? "selected" : ""}><b>{String.fromCharCode(65 + optionIndex)}</b><span>{option}</span>{isCorrect && <em>✓</em>}{isWrong && <em>×</em>}</button>;
            })}</div>}
            {mode === "bul" && picked === undefined && <div className="map-answer-prompt"><MapPin /><b>Haritadaki I–V noktalarından birini seç.</b><span>Seçenek yok; bilgi doğrudan konuma dönüşecek.</span></div>}

            {reveal && <div className={picked === question.correct ? "quiz-feedback success" : "quiz-feedback error"}><b>{picked === question.correct ? "Doğru cevap · Çözüm mantığı" : `Doğru cevap: ${String.fromCharCode(65 + question.correct)} · Çözüm mantığı`}</b><p>{question.explanation}</p>{picked !== question.correct && <p className="distractor-note"><strong>Seçtiğin şık neden elenir?</strong> {question.optionNotes[picked]}</p>}<span>🧠 Sınav kodu: {question.memoryHook}</span>{safeIndex < questions.length - 1 && <Button className="feedback-next" onClick={goNext}>Sonraki soruya geç <ChevronRight /></Button>}</div>}
            {mode === "sinav" && examSubmitted && <div className="exam-result"><b>{examScore}/30</b><span>{examScore >= 24 ? "Güçlü seviye" : examScore >= 18 ? "Orta seviye · yanlışları kapat" : "Temel tekrar gerekli"}</span></div>}

            <footer className="quiz-nav">{mode === "tespit" ? <span className="diagnostic-counter">{Object.keys(diagnosticAnswers).length}/26 cevaplandı</span> : <Button variant="outline" onClick={resetTopic}><RotateCcw /> Konuyu sıfırla</Button>}<div><Button variant="outline" size="icon" disabled={safeIndex === 0} onClick={() => setQuestionIndex((value) => Math.max(0, value - 1))} aria-label="Önceki soru"><ChevronLeft /></Button>{mode === "tespit" && safeIndex === questions.length - 1 ? <Button onClick={submitDiagnostic} disabled={Object.keys(diagnosticAnswers).length < diagnosticQuestions.length}>Tespiti bitir</Button> : mode === "sinav" && safeIndex === questions.length - 1 && !examSubmitted ? <Button onClick={() => setExamSubmitted(true)} disabled={Object.keys(examAnswers).length < questions.length}>Denemeyi bitir</Button> : <Button disabled={safeIndex === questions.length - 1} onClick={goNext}>Sonraki <ChevronRight /></Button>}</div></footer>
          </article>
        </div>}
      </div>
    </section>
  );
}
