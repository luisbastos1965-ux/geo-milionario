"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Compass,
  Split,
  Volume2,
  VolumeX,
  RotateCcw,
  Trophy,
  ChevronRight,
  AlertCircle,
  Check,
  CheckCircle2,
  XCircle,
  Zap,
  Layers,
  ArrowUp,
  Lightbulb,
  X,
  LogOut,
  Timer,
  RefreshCw,
  Gamepad2,
  Trash2,
} from "lucide-react";
import { QUESTIONS, Question, TopicTag } from "@/data/questions";
import { sfx } from "@/lib/sound";

type Phase =
  | "intro"
  | "playing"
  | "locked"
  | "revealed"
  | "levelUp"
  | "won"
  | "lost";
type GameMode = "classic" | "quick" | "review";
type TopicFilter = "Todos" | TopicTag;

const LETTERS = ["A", "B", "C", "D"] as const;
const TIMER_SECONDS = 30;
const STORAGE_KEY_STATS = "qqsg_stats_v1";
const STORAGE_KEY_SEEN = "qqsg_seen_ids_v1";

const TOPIC_OPTIONS: TopicFilter[] = [
  "Todos",
  "Relevo & Hidrografia",
  "Energia & Geologia",
  "Litoral & ZEE",
];

const TOPIC_SHORT_LABELS: Record<TopicFilter, string> = {
  Todos: "Todos",
  "Relevo & Hidrografia": "Relevo & Água",
  "Energia & Geologia": "Energia & Geo.",
  "Litoral & ZEE": "Litoral & ZEE",
};

const CLASSIC_RANKS = [
  "Estudante",
  "Explorador",
  "Observador",
  "Cartógrafo",
  "Técnico de Campo",
  "Analista SIG",
  "Hidrólogo",
  "Geólogo",
  "Urbanista",
  "Geógrafo Sénior",
  "Investigador",
  "Especialista em Litoral",
  "Consultor Ambiental",
  "Professor Catedrático",
  "Mestre da Geografia",
];

const QUICK_RANKS = [
  "Estudante",
  "Cartógrafo",
  "Técnico de Campo",
  "Hidrólogo",
  "Mestre da Geografia",
];

interface TopicAccuracy {
  correct: number;
  total: number;
}

interface PlayerStats {
  gamesPlayed: number;
  bestRankIndex: number; // -1 = nenhum ainda
  bestRankName: string;
  masteredIds: number[];
  byTopic: Record<TopicTag, TopicAccuracy>;
}

const DEFAULT_TOPIC_STATS: Record<TopicTag, TopicAccuracy> = {
  "Relevo & Hidrografia": { correct: 0, total: 0 },
  "Energia & Geologia": { correct: 0, total: 0 },
  "Litoral & ZEE": { correct: 0, total: 0 },
};

const DEFAULT_STATS: PlayerStats = {
  gamesPlayed: 0,
  bestRankIndex: -1,
  bestRankName: "—",
  masteredIds: [],
  byTopic: DEFAULT_TOPIC_STATS,
};

function vibrate(pattern: number | number[]) {
  if (typeof window !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignora em browsers que bloqueiam vibrate
    }
  }
}

function loadStats(): PlayerStats {
  if (typeof window === "undefined") return DEFAULT_STATS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_STATS);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<PlayerStats>;
    return {
      gamesPlayed:
        typeof parsed.gamesPlayed === "number" ? parsed.gamesPlayed : 0,
      bestRankIndex:
        typeof parsed.bestRankIndex === "number" ? parsed.bestRankIndex : -1,
      bestRankName:
        typeof parsed.bestRankName === "string" ? parsed.bestRankName : "—",
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      byTopic: {
        "Relevo & Hidrografia": parsed.byTopic?.["Relevo & Hidrografia"] ?? {
          correct: 0,
          total: 0,
        },
        "Energia & Geologia": parsed.byTopic?.["Energia & Geologia"] ?? {
          correct: 0,
          total: 0,
        },
        "Litoral & ZEE": parsed.byTopic?.["Litoral & ZEE"] ?? {
          correct: 0,
          total: 0,
        },
      },
    };
  } catch {
    return DEFAULT_STATS;
  }
}

function saveStats(stats: PlayerStats) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  } catch {
    // ignore storage quota errors
  }
}

function loadSeenIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SEEN);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSeenIds(ids: number[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Baralha as opções A/B/C/D de uma pergunta e atualiza o correctIndex. */
function shuffleQuestionOptions(q: Question): Question {
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const mixed = shuffle(tagged);
  const newCorrectIndex = mixed.findIndex((item) => item.isCorrect) as
    | 0
    | 1
    | 2
    | 3;
  return {
    ...q,
    options: [
      mixed[0].text,
      mixed[1].text,
      mixed[2].text,
      mixed[3].text,
    ] as [string, string, string, string],
    correctIndex: newCorrectIndex,
  };
}

/** Escolhe `count` perguntas dando prioridade às ainda não vistas. */
function pickUnseen(
  pool: Question[],
  count: number,
  seenSet: Set<number>
): Question[] {
  const unseen = shuffle(pool.filter((q) => !seenSet.has(q.id)));
  if (unseen.length >= count) {
    return unseen.slice(0, count);
  }
  const seen = shuffle(pool.filter((q) => seenSet.has(q.id)));
  return [...unseen, ...seen].slice(0, count);
}

function buildDeck(
  mode: GameMode,
  topicFilter: TopicFilter,
  customQuestions?: Question[]
): Question[] {
  if (mode === "review" && customQuestions && customQuestions.length > 0) {
    return customQuestions.map((q, i) => ({
      ...shuffleQuestionOptions(q),
      prize: `Revisão ${i + 1}/${customQuestions.length}`,
      safe: false,
    }));
  }

  const seenList = loadSeenIds();
  const seenSet = new Set(seenList);

  const basePool =
    topicFilter === "Todos"
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.topic === topicFilter);

  const easyPool = basePool.filter((q) => q.difficulty === "facil");
  const mediumPool = basePool.filter((q) => q.difficulty === "medio");
  const hardPool = basePool.filter((q) => q.difficulty === "dificil");

  const targetCount = mode === "quick" ? 5 : 15;
  let pickedRaw =
    mode === "quick"
      ? [
          ...pickUnseen(easyPool, 2, seenSet),
          ...pickUnseen(mediumPool, 2, seenSet),
          ...pickUnseen(hardPool, 1, seenSet),
        ]
      : [
          ...pickUnseen(easyPool, 5, seenSet),
          ...pickUnseen(mediumPool, 5, seenSet),
          ...pickUnseen(hardPool, 5, seenSet),
        ];

  // Fallback de segurança caso algum subtema tenha menos perguntas numa dificuldade
  if (pickedRaw.length < targetCount) {
    const usedIds = new Set(pickedRaw.map((q) => q.id));
    const extras = pickUnseen(
      basePool.filter((q) => !usedIds.has(q.id)),
      targetCount - pickedRaw.length,
      seenSet
    );
    pickedRaw = [...pickedRaw, ...extras];
  }

  const updatedSeen = new Set([...seenList, ...pickedRaw.map((q) => q.id)]);
  if (updatedSeen.size >= QUESTIONS.length) {
    saveSeenIds(pickedRaw.map((q) => q.id));
  } else {
    saveSeenIds(Array.from(updatedSeen));
  }

  return pickedRaw.map((q, i) => ({
    ...shuffleQuestionOptions(q),
    prize: mode === "quick" ? QUICK_RANKS[i] : CLASSIC_RANKS[i],
    safe: mode === "quick" ? i === 2 : i === 4 || i === 9,
  }));
}

export function MillionaireStage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("Todos");
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [timedOut, setTimedOut] = useState(false);

  const [deck, setDeck] = useState<Question[]>(() => QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [used5050, setUsed5050] = useState(false);
  const [usedGlossary, setUsedGlossary] = useState(false);
  const [usedGeographer, setUsedGeographer] = useState(false);
  const [showLifelinesModal, setShowLifelinesModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [activeHint, setActiveHint] = useState<{
    title: string;
    text: string;
  } | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [mistakes, setMistakes] = useState<
    { question: Question; chosenIndex: number | null }[]
  >([]);
  const [levelUpTarget, setLevelUpTarget] = useState<number>(0);
  const [levelUpAdvanced, setLevelUpAdvanced] = useState(false);
  const [stats, setStats] = useState<PlayerStats>(DEFAULT_STATS);

  useEffect(() => {
    setStats(loadStats());
  }, []);

  const currentQ = deck[currentIdx] ?? deck[0];
  const progressPct = Math.round(((currentIdx + 1) / deck.length) * 100);
  const timerPct = Math.round((timeLeft / TIMER_SECONDS) * 100);
  const remainingLifelines =
    (used5050 ? 0 : 1) + (usedGlossary ? 0 : 1) + (usedGeographer ? 0 : 1);

  const getSafePrize = (idx: number) => {
    let safe = "Iniciante";
    for (let i = 0; i < idx; i++) {
      if (deck[i]?.safe) safe = deck[i].prize;
    }
    return safe;
  };

  const recordAnswerStats = (q: Question, isCorrect: boolean) => {
    setStats((prev) => {
      const topicPrev = prev.byTopic[q.topic] ?? { correct: 0, total: 0 };
      const updatedMastered =
        isCorrect && !prev.masteredIds.includes(q.id)
          ? [...prev.masteredIds, q.id]
          : prev.masteredIds;

      const updated: PlayerStats = {
        ...prev,
        masteredIds: updatedMastered,
        byTopic: {
          ...prev.byTopic,
          [q.topic]: {
            correct: topicPrev.correct + (isCorrect ? 1 : 0),
            total: topicPrev.total + 1,
          },
        },
      };
      saveStats(updated);
      return updated;
    });
  };

  const recordGameEnd = (won: boolean, safeIdx: number) => {
    if (gameMode === "review") return;
    const rankName = won ? deck[deck.length - 1].prize : getSafePrize(safeIdx);
    const rankIndex = CLASSIC_RANKS.indexOf(rankName);
    setStats((prev) => {
      const isNewBest = rankIndex > prev.bestRankIndex;
      const updated: PlayerStats = {
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        bestRankIndex: isNewBest ? rankIndex : prev.bestRankIndex,
        bestRankName: isNewBest ? rankName : prev.bestRankName,
      };
      saveStats(updated);
      return updated;
    });
  };

  const handleClearProgress = () => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY_STATS);
        window.localStorage.removeItem(STORAGE_KEY_SEEN);
      } catch {
        // ignore
      }
    }
    setStats(DEFAULT_STATS);
    setShowClearModal(false);
    vibrate(30);
  };

  const resetGame = (
    targetMode: GameMode = gameMode ?? "classic",
    customQuestions?: Question[]
  ) => {
    setGameMode(targetMode);
    setDeck(buildDeck(targetMode, topicFilter, customQuestions));
    setCurrentIdx(0);
    setSelected(null);
    setEliminated([]);
    setUsed5050(false);
    setUsedGlossary(false);
    setUsedGeographer(false);
    setShowLifelinesModal(false);
    setShowExitModal(false);
    setActiveHint(null);
    setMistakes([]);
    setLevelUpAdvanced(false);
    setTimedOut(false);
    setTimeLeft(TIMER_SECONDS);
    setPhase("playing");
  };

  const handleExitToMenu = () => {
    setShowExitModal(false);
    setShowLifelinesModal(false);
    setActiveHint(null);
    setSelected(null);
    setEliminated([]);
    setCurrentIdx(0);
    setTimedOut(false);
    setPhase("intro");
  };

  const finishLevelUp = () => {
    setCurrentIdx(levelUpTarget);
    setSelected(null);
    setEliminated([]);
    setActiveHint(null);
    setShowLifelinesModal(false);
    setLevelUpAdvanced(false);
    setTimedOut(false);
    setTimeLeft(TIMER_SECONDS);
    setPhase("playing");
  };

  // Temporizador opcional (Modo Desafio)
  useEffect(() => {
    if (!timerEnabled) return;
    if (phase !== "playing" && phase !== "locked") return;
    if (showExitModal || showLifelinesModal) return;

    if (timeLeft <= 0) {
      if (soundOn) sfx.wrong();
      vibrate([80, 40, 80]);
      setTimedOut(true);
      recordAnswerStats(currentQ, false);
      setMistakes((prev) => [
        ...prev,
        { question: currentQ, chosenIndex: selected },
      ]);
      setPhase("revealed");
      return;
    }

    const t = window.setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerEnabled, phase, timeLeft, showExitModal, showLifelinesModal]);

  // Animação automática da fase de subida de nível (2 segundos)
  useEffect(() => {
    if (phase !== "levelUp") return;

    const animTimer = window.setTimeout(() => {
      setLevelUpAdvanced(true);
    }, 350);

    const nextTimer = window.setTimeout(() => {
      finishLevelUp();
    }, 2000);

    return () => {
      window.clearTimeout(animTimer);
      window.clearTimeout(nextTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, levelUpTarget]);

  const handleSelectOption = (i: number) => {
    if (
      (phase !== "playing" && phase !== "locked") ||
      eliminated.includes(i)
    ) {
      return;
    }
    if (soundOn) sfx.select();
    vibrate(15);
    setSelected(i);
    setPhase("locked");
  };

  const handleConfirm = () => {
    if (phase !== "locked" || selected === null) return;
    if (soundOn) sfx.lock();
    vibrate(25);
    setShowLifelinesModal(false);

    window.setTimeout(() => {
      const isRight = selected === currentQ.correctIndex;
      recordAnswerStats(currentQ, isRight);
      if (isRight) {
        if (soundOn) sfx.correct();
        vibrate([30, 30, 50]);
      } else {
        if (soundOn) sfx.wrong();
        vibrate([90, 40, 90]);
        setMistakes((prev) => [
          ...prev,
          { question: currentQ, chosenIndex: selected },
        ]);
      }
      setPhase("revealed");
    }, 550);
  };

  const handleNext = () => {
    const isRight = !timedOut && selected === currentQ.correctIndex;

    if (gameMode === "review") {
      if (currentIdx + 1 >= deck.length) {
        setPhase("won");
      } else {
        setCurrentIdx((prev) => prev + 1);
        setSelected(null);
        setEliminated([]);
        setActiveHint(null);
        setTimedOut(false);
        setTimeLeft(TIMER_SECONDS);
        setPhase("playing");
      }
      return;
    }

    if (isRight) {
      if (currentIdx + 1 >= deck.length) {
        recordGameEnd(true, currentIdx);
        vibrate([40, 40, 40, 40, 80]);
        setPhase("won");
      } else {
        setLevelUpTarget(currentIdx + 1);
        setLevelUpAdvanced(false);
        setPhase("levelUp");
      }
    } else {
      recordGameEnd(false, currentIdx);
      setPhase("lost");
    }
  };

  const trigger5050 = () => {
    if (used5050 || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    vibrate(25);
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQ.correctIndex);
    const shuffled = shuffle(wrongIndices).slice(0, 2);
    setEliminated(shuffled);
    if (selected !== null && shuffled.includes(selected)) {
      setSelected(null);
      setPhase("playing");
    }
    setUsed5050(true);
    setShowLifelinesModal(false);
  };

  const triggerGlossary = () => {
    if (usedGlossary || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    vibrate(25);
    setUsedGlossary(true);
    setActiveHint({
      title: "Pista do Glossário",
      text: currentQ.glossaryHint,
    });
    setShowLifelinesModal(false);
  };

  const triggerGeographer = () => {
    if (usedGeographer || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    vibrate(25);
    setUsedGeographer(true);
    setActiveHint({
      title: "Dica do Geógrafo",
      text: currentQ.geographerTip,
    });
    setShowLifelinesModal(false);
  };

  // === ECRÃ INICIAL ===
  if (phase === "intro") {
    const masteredPct = Math.round(
      (stats.masteredIds.length / QUESTIONS.length) * 100
    );
    const hasTopicStats =
      stats.byTopic["Relevo & Hidrografia"].total > 0 ||
      stats.byTopic["Energia & Geologia"].total > 0 ||
      stats.byTopic["Litoral & ZEE"].total > 0;

    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#020617] px-5 py-8 text-slate-100">
        {/* Estilo de shake para resposta errada */}
        <style jsx global>{`
          @keyframes qqsg-shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
          }
          .animate-qqsg-shake {
            animation: qqsg-shake 0.4s ease-in-out;
          }
        `}</style>

        {/* Spotlights de palco */}
        <div className="pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-blue-600/25 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,64,175,0.22)_0%,transparent_65%)]" />

        <div className="relative flex w-full max-w-xl flex-col items-center text-center">
          {/* Logo Bússola Dinâmica Animada */}
          <div className="relative mb-5 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
            <div className="absolute inset-2 rounded-full bg-amber-400/15 blur-xl animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-dashed border-amber-400/40 animate-[spin_22s_linear_infinite]" />
            <div className="absolute inset-2.5 rounded-full border border-blue-400/35 animate-[spin_16s_linear_infinite_reverse]" />

            <svg
              viewBox="0 0 120 120"
              className="relative h-20 w-20 drop-shadow-[0_0_24px_rgba(251,191,36,0.45)] sm:h-24 sm:w-24"
              role="img"
              aria-label="Logo Quem Quer Ser Geógrafo"
            >
              <defs>
                <radialGradient id="compass-bg" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#1e3a8a" />
                  <stop offset="70%" stopColor="#07163b" />
                  <stop offset="100%" stopColor="#020617" />
                </radialGradient>
                <linearGradient id="needle-gold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>

              <circle
                cx="60"
                cy="60"
                r="52"
                fill="url(#compass-bg)"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1"
                strokeOpacity="0.4"
              />

              {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((deg) => (
                <line
                  key={deg}
                  x1="60"
                  y1="10"
                  x2="60"
                  y2="15"
                  stroke="#fbbf24"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                  transform={`rotate(${deg} 60 60)`}
                />
              ))}

              <text
                x="60"
                y="24"
                textAnchor="middle"
                className="fill-amber-300 text-[9px] font-black"
              >
                N
              </text>
              <text
                x="60"
                y="104"
                textAnchor="middle"
                className="fill-blue-300/75 text-[8px] font-bold"
              >
                S
              </text>
              <text
                x="100"
                y="63"
                textAnchor="middle"
                className="fill-blue-300/75 text-[8px] font-bold"
              >
                E
              </text>
              <text
                x="20"
                y="63"
                textAnchor="middle"
                className="fill-blue-300/75 text-[8px] font-bold"
              >
                O
              </text>

              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="-18 60 60; 22 60 60; -8 60 60; 14 60 60; -18 60 60"
                  dur="6s"
                  repeatCount="indefinite"
                />
                <polygon
                  points="60,26 67,60 60,55 53,60"
                  fill="url(#needle-gold)"
                />
                <polygon points="60,94 67,60 60,65 53,60" fill="#334155" />
                <circle
                  cx="60"
                  cy="60"
                  r="4.5"
                  fill="#0f172a"
                  stroke="#fbbf24"
                  strokeWidth="2"
                />
              </g>
            </svg>
          </div>

          <h1 className="flex flex-col items-center uppercase">
            <span className="whitespace-nowrap text-sm font-bold tracking-[0.28em] text-amber-100/90 sm:text-base">
              Quem Quer Ser
            </span>
            <span className="mt-1 bg-gradient-to-b from-white via-amber-100 to-amber-400 bg-clip-text text-4xl font-black tracking-wider text-transparent sm:text-5xl">
              Geógrafo
            </span>
          </h1>

          {/* Estatísticas pessoais + taxa de acerto por tema */}
          {(stats.gamesPlayed > 0 || hasTopicStats) && (
            <div className="mt-5 w-full overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-b from-[#0b1f4d]/80 to-[#040c21]/90 shadow-lg backdrop-blur-sm">
              <div className="grid grid-cols-3 divide-x divide-blue-800/60">
                <div className="flex flex-col items-center justify-center px-2 py-3 text-center">
                  <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-amber-400/85">
                    <Trophy className="h-3 w-3 shrink-0" />
                    <span>Recorde</span>
                  </div>
                  <p className="mt-1 w-full truncate text-xs font-black text-amber-200 sm:text-sm">
                    {stats.bestRankName}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center px-2 py-3 text-center">
                  <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    <Gamepad2 className="h-3 w-3 shrink-0 text-blue-400" />
                    <span>Partidas</span>
                  </div>
                  <p className="mt-1 text-sm font-black tabular-nums text-white sm:text-base">
                    {stats.gamesPlayed}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center px-3 py-3 text-center">
                  <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-400/85">
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                    <span>Dominadas</span>
                  </div>
                  <p className="mt-1 text-xs font-black tabular-nums text-emerald-300 sm:text-sm">
                    {stats.masteredIds.length}
                    <span className="text-[10px] font-semibold text-emerald-400/70">
                      /{QUESTIONS.length}
                    </span>
                  </p>
                  <div className="mt-1.5 h-1 w-full max-w-[84px] overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-500"
                      style={{ width: `${masteredPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Taxa de acerto por tema */}
              {hasTopicStats && (
                <div className="grid grid-cols-3 gap-2 border-t border-blue-800/50 bg-slate-950/45 px-3 py-2.5 text-center">
                  {(
                    [
                      "Relevo & Hidrografia",
                      "Energia & Geologia",
                      "Litoral & ZEE",
                    ] as TopicTag[]
                  ).map((t) => {
                    const entry = stats.byTopic[t];
                    const pct =
                      entry.total > 0
                        ? Math.round((entry.correct / entry.total) * 100)
                        : null;
                    return (
                      <div key={t} className="min-w-0">
                        <p className="truncate text-[9px] font-semibold text-slate-400">
                          {TOPIC_SHORT_LABELS[t]}
                        </p>
                        <p
                          className={`text-[11px] font-black tabular-nums ${
                            pct === null
                              ? "text-slate-600"
                              : pct >= 70
                              ? "text-emerald-300"
                              : pct >= 45
                              ? "text-amber-300"
                              : "text-rose-300"
                          }`}
                        >
                          {pct === null ? "—" : `${pct}%`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Seletor de Modo de Jogo (sempre visível primeiro) */}
          <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setGameMode("classic")}
              className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition ${
                gameMode === "classic"
                  ? "border-amber-400 bg-amber-500/15 text-white shadow-[0_0_20px_rgba(251,191,36,0.18)]"
                  : "border-blue-900/70 bg-slate-950/60 text-slate-400 hover:border-blue-700 hover:text-slate-200"
              }`}
            >
              <Layers
                className={`mb-1 h-4 w-4 ${
                  gameMode === "classic" ? "text-amber-300" : "text-slate-500"
                }`}
              />
              <span className="text-xs font-bold">Clássico</span>
              <span className="text-[10px] opacity-80">15 perguntas</span>
            </button>

            <button
              type="button"
              onClick={() => setGameMode("quick")}
              className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition ${
                gameMode === "quick"
                  ? "border-amber-400 bg-amber-500/15 text-white shadow-[0_0_20px_rgba(251,191,36,0.18)]"
                  : "border-blue-900/70 bg-slate-950/60 text-slate-400 hover:border-blue-700 hover:text-slate-200"
              }`}
            >
              <Zap
                className={`mb-1 h-4 w-4 ${
                  gameMode === "quick" ? "text-amber-300" : "text-slate-500"
                }`}
              />
              <span className="text-xs font-bold">Revisão Rápida</span>
              <span className="text-[10px] opacity-80">5 perguntas</span>
            </button>
          </div>

          {/* Filtros, Modo Desafio e Iniciar — só aparecem após escolher o modo */}
          {gameMode && (
            <div className="mt-4 w-full space-y-4">
              {/* Filtro por Subtema */}
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Filtrar por tema
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TOPIC_OPTIONS.map((t) => {
                    const active = topicFilter === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopicFilter(t)}
                        className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold transition ${
                          active
                            ? "border-amber-400 bg-amber-500/15 text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.16)]"
                            : "border-blue-900/70 bg-slate-950/60 text-slate-400 hover:border-blue-700 hover:text-slate-200"
                        }`}
                      >
                        {TOPIC_SHORT_LABELS[t]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Toggle do Temporizador (Modo Desafio) */}
              <button
                type="button"
                onClick={() => setTimerEnabled((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-xs transition ${
                  timerEnabled
                    ? "border-amber-400/60 bg-amber-500/10 text-amber-100"
                    : "border-blue-900/70 bg-slate-950/50 text-slate-400 hover:text-slate-200"
                }`}
              >
                <span className="flex items-center gap-2 font-bold">
                  <Timer
                    className={`h-4 w-4 ${
                      timerEnabled ? "text-amber-400" : "text-slate-500"
                    }`}
                  />
                  Modo Desafio ({TIMER_SECONDS}s por pergunta)
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                    timerEnabled
                      ? "bg-amber-400 text-slate-950"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {timerEnabled ? "ON" : "OFF"}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  resetGame(gameMode === "review" ? "classic" : gameMode)
                }
                className="inline-flex w-full max-w-xs items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-8 py-3.5 text-sm font-black uppercase tracking-widest text-slate-950 shadow-[0_0_35px_rgba(251,191,36,0.4)] transition hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(251,191,36,0.6)]"
              >
                Iniciar Jogo
              </button>
            </div>
          )}

          {/* Botão de limpar progresso mais expressivo, mas secundário */}
          {(stats.gamesPlayed > 0 || hasTopicStats) && (
            <button
              type="button"
              onClick={() => setShowClearModal(true)}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-4 py-1.5 text-[11px] font-semibold text-rose-300/85 transition hover:border-rose-400/60 hover:bg-rose-950/40 hover:text-rose-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Limpar progresso
            </button>
          )}
        </div>

        {/* Modal de confirmação para limpar progresso */}
        {showClearModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
            onClick={() => setShowClearModal(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl border border-rose-500/40 bg-gradient-to-b from-[#0b1f4d] to-[#040c21] p-6 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-black text-white">
                Limpar progresso?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Vais apagar o recorde, as partidas, as perguntas dominadas e as
                estatísticas por tema neste dispositivo.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowClearModal(false)}
                  className="flex h-11 items-center justify-center rounded-full border border-slate-600 bg-slate-900/80 px-4 text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleClearProgress}
                  className="flex h-11 items-center justify-center rounded-full border border-transparent bg-rose-500 px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-rose-400"
                >
                  Apagar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // === ECRÃ DE TRANSIÇÃO: SUBIDA DE NÍVEL ===
  if (phase === "levelUp") {
    const windowSize = Math.min(5, deck.length);
    const startIdx = Math.max(
      0,
      Math.min(levelUpTarget - 2, deck.length - windowSize)
    );
    const visibleSteps = deck
      .slice(startIdx, startIdx + windowSize)
      .map((q, offset) => ({ q, idx: startIdx + offset }))
      .reverse();
    const activeStep = levelUpAdvanced ? levelUpTarget : currentIdx;
    const reachedSafe = deck[currentIdx]?.safe;

    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#020617] px-5 py-8 text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.16)_0%,transparent_65%)]" />

        <div className="relative flex w-full max-w-sm flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/60 bg-amber-500/15 text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.35)]">
            <ArrowUp
              className={`h-6 w-6 transition-transform duration-500 ${
                levelUpAdvanced ? "-translate-y-0.5 scale-110" : "translate-y-1"
              }`}
            />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-amber-400">
            {reachedSafe ? "Patamar Seguro Alcançado!" : "A Subir de Nível"}
          </p>
          <h2 className="mt-1 text-2xl font-black text-white transition-all duration-500">
            {deck[activeStep]?.prize}
          </h2>

          {/* Escada animada apenas com os nomes dos níveis */}
          <div className="mt-6 w-full space-y-2.5 rounded-3xl border border-blue-800/70 bg-[#040c21]/90 p-4 shadow-2xl backdrop-blur-md">
            {visibleSteps.map(({ q, idx }) => {
              const isActive = idx === activeStep;
              const isPassed = idx < activeStep;
              return (
                <div
                  key={q.id}
                  className={`flex items-center justify-center rounded-2xl px-4 py-3 text-center text-sm transition-all duration-500 ${
                    isActive
                      ? "scale-[1.04] bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 font-black tracking-wide text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.5)]"
                      : isPassed
                      ? "border border-emerald-500/35 bg-emerald-950/40 font-semibold text-emerald-300/90"
                      : "border border-dashed border-slate-700/60 bg-slate-950/35 font-medium text-slate-500 opacity-65"
                  }`}
                >
                  <span className="truncate">{q.prize}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // === ECRÃ DE VITÓRIA / DERROTA ===
  if (phase === "won" || phase === "lost") {
    const won = phase === "won";
    const isReview = gameMode === "review";
    const finalPrize = isReview
      ? "Revisão concluída"
      : won
      ? deck[deck.length - 1].prize
      : getSafePrize(currentIdx);

    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#020617] px-5 py-10 text-slate-100">
        <div
          className={`pointer-events-none absolute inset-0 ${
            won
              ? "bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.22)_0%,transparent_65%)]"
              : "bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.16)_0%,transparent_65%)]"
          }`}
        />

        <div className="relative w-full max-w-2xl rounded-3xl border border-blue-500/35 bg-gradient-to-b from-slate-900/95 to-[#061029] p-7 text-center shadow-2xl">
          <div
            className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
              won
                ? "border-amber-400 bg-amber-500/15 text-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.35)]"
                : "border-rose-400 bg-rose-500/15 text-rose-300"
            }`}
          >
            {won ? (
              <Trophy className="h-8 w-8" />
            ) : (
              <AlertCircle className="h-8 w-8" />
            )}
          </div>

          <h2 className="text-2xl font-black uppercase tracking-wide text-white sm:text-3xl">
            {isReview
              ? "Revisão Terminada!"
              : won
              ? "Parabéns, Geógrafo!"
              : "Fim do Jogo"}
          </h2>

          {won && !isReview && (
            <p className="mt-2 text-sm text-slate-300">
              {`Acertaste as ${deck.length} perguntas do modo ${
                gameMode === "quick" ? "Revisão Rápida" : "Clássico"
              }${topicFilter !== "Todos" ? ` (${topicFilter})` : ""}!`}
            </p>
          )}

          <div className="mt-5 inline-flex items-center justify-center rounded-2xl border border-amber-400/50 bg-amber-500/10 px-6 py-3 text-lg font-black text-amber-300 sm:text-xl">
            {isReview
              ? `${deck.length - mistakes.length}/${deck.length} certas na revisão`
              : `Estatuto alcançado: ${finalPrize}`}
          </div>

          {mistakes.length > 0 && (
            <div className="mt-7 space-y-2 text-left">
              <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Para rever antes do teste:
              </h3>
              {mistakes.map((m) => (
                <div
                  key={m.question.id}
                  className="space-y-1.5 rounded-2xl border border-blue-800/60 bg-slate-950/70 p-3.5 text-xs"
                >
                  <span className="inline-block rounded-full border border-blue-500/40 bg-blue-950/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-300">
                    {m.question.topic}
                  </span>
                  <p className="font-bold text-slate-100">{m.question.prompt}</p>
                  <p className="text-rose-300">
                    A tua resposta:{" "}
                    {m.chosenIndex !== null
                      ? m.question.options[m.chosenIndex]
                      : "Tempo esgotado"}
                  </p>
                  <p className="text-emerald-300">
                    Correta: {m.question.options[m.question.correctIndex]}
                  </p>
                  <p className="pt-1 text-slate-400">{m.question.explanation}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase("intro")}
              className="rounded-full border border-slate-600 bg-slate-900/80 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-200 hover:bg-slate-800"
            >
              Menu Inicial
            </button>

            {mistakes.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  resetGame(
                    "review",
                    mistakes.map((m) => m.question)
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-blue-400/60 bg-blue-600/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-blue-200 transition hover:bg-blue-600/40"
              >
                <RefreshCw className="h-4 w-4" />
                Rever Erros ({mistakes.length})
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                resetGame(isReview || !gameMode ? "classic" : gameMode)
              }
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-xs font-black uppercase tracking-widest text-slate-950 transition hover:bg-amber-300"
            >
              <RotateCcw className="h-4 w-4" />
              Jogar Novamente
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isAnswerCorrect = !timedOut && selected === currentQ.correctIndex;

  // === PALCO PRINCIPAL ===
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#020617] text-slate-100">
      <style jsx global>{`
        @keyframes qqsg-shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-qqsg-shake {
          animation: qqsg-shake 0.4s ease-in-out;
        }
      `}</style>

      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-600/15 blur-[120px]" />

      {/* Topbar clean: Ícone + Geógrafo, Temporizador (opcional), Ajudas, Som e Abandonar */}
      <header className="relative z-10 border-b border-blue-900/50 bg-[#040c21]/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/60 bg-blue-950 text-amber-300">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-xs font-black uppercase tracking-[0.22em] text-amber-100/90">
              Geógrafo
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Indicador numérico do temporizador se ativo */}
            {timerEnabled && phase !== "revealed" && (
              <span
                className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 text-xs font-black tabular-nums transition ${
                  timeLeft <= 7
                    ? "border-rose-400 bg-rose-950/60 text-rose-300 animate-pulse"
                    : "border-blue-800 bg-slate-950 text-slate-200"
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                {timeLeft}s
              </span>
            )}

            {/* Botão único de Ajudas */}
            <button
              type="button"
              disabled={phase === "revealed"}
              onClick={() => setShowLifelinesModal(true)}
              aria-label="Abrir ajudas"
              className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition ${
                phase === "revealed"
                  ? "border-slate-800 bg-slate-900/50 text-slate-600 cursor-not-allowed"
                  : remainingLifelines > 0
                  ? "border-amber-400/55 bg-amber-950/35 text-amber-200 hover:border-amber-300 hover:bg-amber-900/45"
                  : "border-slate-700 bg-slate-900/70 text-slate-400"
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
              <span className="tabular-nums">{remainingLifelines}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-900 bg-slate-950 text-slate-300 hover:text-amber-300"
              aria-label="Alternar som"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-600" />
              )}
            </button>

            {/* Botão de abandonar / voltar ao menu */}
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-900 bg-slate-950 text-slate-300 transition hover:border-rose-400/60 hover:text-rose-300"
              aria-label="Voltar ao menu inicial"
              title="Voltar ao menu inicial"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Barra de progresso dourada (ou barra decrescente do temporizador no Modo Desafio) */}
        <div className="h-[2px] w-full bg-blue-950/90">
          {timerEnabled && phase !== "revealed" ? (
            <div
              className={`h-full transition-all duration-1000 linear ${
                timeLeft <= 7
                  ? "bg-rose-500"
                  : "bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300"
              }`}
              style={{ width: `${timerPct}%` }}
            />
          ) : (
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          )}
        </div>
      </header>

      {/* Modal das 3 Ajudas */}
      {showLifelinesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
          onClick={() => setShowLifelinesModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-amber-400/45 bg-gradient-to-b from-[#0b1f4d] to-[#040c21] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                  Ajudas disponíveis ({remainingLifelines})
                </p>
                <h3 className="text-base font-black text-white">
                  Escolhe uma ajuda
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLifelinesModal(false)}
                aria-label="Fechar janela de ajudas"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={used5050}
                onClick={trigger5050}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                  used5050
                    ? "border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed"
                    : "border-amber-400/45 bg-amber-950/25 text-slate-100 hover:border-amber-300 hover:bg-amber-900/35"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    used5050
                      ? "bg-slate-800 text-slate-600"
                      : "bg-amber-400/15 text-amber-300"
                  }`}
                >
                  <Split className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold ${
                      used5050 ? "line-through" : "text-white"
                    }`}
                  >
                    50:50
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Elimina duas opções incorretas
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={usedGlossary}
                onClick={triggerGlossary}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                  usedGlossary
                    ? "border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed"
                    : "border-amber-400/45 bg-amber-950/25 text-slate-100 hover:border-amber-300 hover:bg-amber-900/35"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    usedGlossary
                      ? "bg-slate-800 text-slate-600"
                      : "bg-amber-400/15 text-amber-300"
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold ${
                      usedGlossary ? "line-through" : "text-white"
                    }`}
                  >
                    Pista do Glossário
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Mostra a definição do conceito-chave
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={usedGeographer}
                onClick={triggerGeographer}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                  usedGeographer
                    ? "border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed"
                    : "border-amber-400/45 bg-amber-950/25 text-slate-100 hover:border-amber-300 hover:bg-amber-900/35"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    usedGeographer
                      ? "bg-slate-800 text-slate-600"
                      : "bg-amber-400/15 text-amber-300"
                  }`}
                >
                  <Compass className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold ${
                      usedGeographer ? "line-through" : "text-white"
                    }`}
                  >
                    Dica do Geógrafo
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Dá uma orientação prática para raciocinar
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmação para sair */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
          onClick={() => setShowExitModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-blue-500/40 bg-gradient-to-b from-[#0b1f4d] to-[#040c21] p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-black text-white">Abandonar jogo?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Vais regressar ao menu inicial e o progresso desta partida será
              perdido.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="flex h-11 items-center justify-center rounded-full border border-slate-600 bg-slate-900/80 px-4 text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:bg-slate-800"
              >
                Continuar
              </button>
              <button
                type="button"
                onClick={handleExitToMenu}
                className="flex h-11 items-center justify-center rounded-full border border-transparent bg-rose-500 px-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-rose-400"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corpo centrado e limpo */}
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col justify-start px-4 pt-5 pb-8 lg:justify-center lg:py-8">
        <div className="space-y-4">
          {/* Pista compacta (apenas visível enquanto se escolhe a resposta) */}
          {activeHint && phase !== "revealed" && (
            <div className="rounded-2xl border border-amber-400/45 bg-amber-950/35 px-3.5 py-2.5 text-[11px] leading-snug text-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.12)] sm:text-xs">
              <strong className="mr-1.5 uppercase tracking-wider text-amber-300">
                {activeHint.title}:
              </strong>
              {activeHint.text}
            </div>
          )}

          {/* Caixa principal da Pergunta */}
          <div className="relative rounded-3xl border-2 border-blue-400/75 bg-gradient-to-b from-[#0b2152] via-[#07153a] to-[#040c21] px-5 py-6 text-center shadow-[0_12px_45px_rgba(37,99,235,0.28)] sm:px-6 sm:py-8">
            <h2 className="text-base font-bold leading-snug text-white sm:text-xl md:text-2xl">
              {currentQ.prompt}
            </h2>
          </div>

          {/* Grelha de opções A/B/C/D OU Caixa de Explicação em destaque */}
          {phase !== "revealed" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQ.options.map((opt, i) => {
                const isElim = eliminated.includes(i);
                const isSelected = selected === i;
                const isLockedChoice = phase === "locked" && isSelected;

                let style =
                  "border-blue-400/45 bg-gradient-to-r from-[#07163b] via-[#0b2259] to-[#07163b] text-slate-100 hover:border-amber-400 hover:from-[#0c235c] hover:to-[#0c235c]";

                if (isLockedChoice) {
                  style =
                    "border-amber-300 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.45)]";
                } else if (isElim) {
                  style =
                    "border-slate-900 bg-slate-950/30 text-transparent cursor-not-allowed select-none";
                }

                return (
                  <div key={i} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      disabled={isElim}
                      onClick={() => handleSelectOption(i)}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left text-sm font-semibold transition-all duration-200 sm:px-5 sm:py-5 ${style}`}
                    >
                      <span
                        className={`shrink-0 font-black ${
                          isElim
                            ? "text-transparent"
                            : isLockedChoice
                            ? "text-slate-950"
                            : "text-amber-400"
                        }`}
                      >
                        {LETTERS[i]}:
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                    </button>

                    {/* Quadrado de confirmação à direita quando a opção está selecionada */}
                    {isLockedChoice && (
                      <button
                        type="button"
                        onClick={handleConfirm}
                        aria-label={`Confirmar opção ${LETTERS[i]}`}
                        className="flex aspect-square shrink-0 items-center justify-center rounded-2xl border-2 border-amber-200 bg-gradient-to-b from-amber-300 to-amber-500 px-3 text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.5)] transition hover:scale-105 hover:from-amber-200 hover:to-amber-400 active:scale-95"
                      >
                        <Check className="h-6 w-6 stroke-[3]" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className={`space-y-4 rounded-3xl border-2 p-5 shadow-2xl sm:p-6 ${
                isAnswerCorrect
                  ? "border-emerald-400/70 bg-gradient-to-b from-emerald-950/60 to-[#040c21]"
                  : "animate-qqsg-shake border-rose-400/70 bg-gradient-to-b from-rose-950/60 to-[#040c21]"
              }`}
            >
              {/* Estado + Etiqueta de Subtema */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {isAnswerCorrect ? (
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
                  ) : (
                    <XCircle className="h-6 w-6 shrink-0 text-rose-400" />
                  )}
                  <h3
                    className={`text-lg font-black uppercase tracking-wide ${
                      isAnswerCorrect ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {isAnswerCorrect
                      ? "Correto!"
                      : timedOut
                      ? "Tempo Esgotado!"
                      : "Incorreto"}
                  </h3>
                </div>

                <span className="rounded-full border border-blue-400/40 bg-blue-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-200">
                  {currentQ.topic}
                </span>
              </div>

              {/* Resposta correta (e resposta escolhida se errou) */}
              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/55 p-3.5 text-sm">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">
                    Resposta certa:
                  </span>
                  <span className="mt-0.5 block font-semibold text-white">
                    {LETTERS[currentQ.correctIndex]} —{" "}
                    {currentQ.options[currentQ.correctIndex]}
                  </span>
                </div>

                {!isAnswerCorrect && selected !== null && !timedOut && (
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-rose-400/90">
                      A tua resposta:
                    </span>
                    <span className="mt-0.5 block font-medium text-rose-200">
                      {LETTERS[selected]} — {currentQ.options[selected]}
                    </span>
                  </div>
                )}
              </div>

              {/* Explicação */}
              <p className="text-sm leading-relaxed text-slate-200">
                {currentQ.explanation}
              </p>

              {/* Botão de avançar */}
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-black uppercase tracking-widest text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                {gameMode === "review"
                  ? currentIdx + 1 >= deck.length
                    ? "Concluir Revisão"
                    : "Próxima"
                  : isAnswerCorrect
                  ? currentIdx + 1 >= deck.length
                    ? "Ver Estatuto"
                    : "Próxima"
                  : "Ver Resumo"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
