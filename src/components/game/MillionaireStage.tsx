"use client";

import { useMemo, useState } from "react";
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
} from "lucide-react";
import { QUESTIONS, Question } from "@/data/questions";
import { sfx } from "@/lib/sound";

type Phase = "intro" | "playing" | "locked" | "revealed" | "won" | "lost";
type GameMode = "classic" | "quick";

const LETTERS = ["A", "B", "C", "D"] as const;

export function MillionaireStage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [gameMode, setGameMode] = useState<GameMode>("classic");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [used5050, setUsed5050] = useState(false);
  const [usedGlossary, setUsedGlossary] = useState(false);
  const [usedGeographer, setUsedGeographer] = useState(false);
  const [activeHint, setActiveHint] = useState<{
    title: string;
    text: string;
  } | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [mistakes, setMistakes] = useState<
    { question: Question; chosenIndex: number }[]
  >([]);

  const deck = useMemo(() => {
    if (gameMode === "quick") {
      return [
        QUESTIONS[0],
        QUESTIONS[3],
        QUESTIONS[4],
        QUESTIONS[6],
        QUESTIONS[14],
      ];
    }
    return QUESTIONS;
  }, [gameMode]);

  const currentQ = deck[currentIdx] ?? deck[0];
  const progressPct = Math.round(((currentIdx + 1) / deck.length) * 100);

  const getSafePrize = (idx: number) => {
    let safe = "Iniciante";
    for (let i = 0; i < idx; i++) {
      if (deck[i]?.safe) safe = deck[i].prize;
    }
    return safe;
  };

  const resetGame = (targetMode: GameMode = gameMode) => {
    setGameMode(targetMode);
    setCurrentIdx(0);
    setSelected(null);
    setEliminated([]);
    setUsed5050(false);
    setUsedGlossary(false);
    setUsedGeographer(false);
    setActiveHint(null);
    setMistakes([]);
    setPhase("playing");
  };

  const handleSelectOption = (i: number) => {
    if (
      (phase !== "playing" && phase !== "locked") ||
      eliminated.includes(i)
    ) {
      return;
    }
    if (soundOn) sfx.select();
    setSelected(i);
    setPhase("locked");
  };

  const handleConfirm = () => {
    if (phase !== "locked" || selected === null) return;
    if (soundOn) sfx.lock();

    window.setTimeout(() => {
      const isRight = selected === currentQ.correctIndex;
      if (isRight) {
        if (soundOn) sfx.correct();
      } else {
        if (soundOn) sfx.wrong();
        setMistakes((prev) => [
          ...prev,
          { question: currentQ, chosenIndex: selected },
        ]);
      }
      setPhase("revealed");
    }, 550);
  };

  const handleNext = () => {
    if (selected === currentQ.correctIndex) {
      if (currentIdx + 1 >= deck.length) {
        setPhase("won");
      } else {
        setCurrentIdx((i) => i + 1);
        setSelected(null);
        setEliminated([]);
        setActiveHint(null);
        setPhase("playing");
      }
    } else {
      setPhase("lost");
    }
  };

  const trigger5050 = () => {
    if (used5050 || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQ.correctIndex);
    const shuffled = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminated(shuffled);
    if (selected !== null && shuffled.includes(selected)) {
      setSelected(null);
      setPhase("playing");
    }
    setUsed5050(true);
  };

  const triggerGlossary = () => {
    if (usedGlossary || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    setUsedGlossary(true);
    setActiveHint({
      title: "Pista do Glossário",
      text: currentQ.glossaryHint,
    });
  };

  const triggerGeographer = () => {
    if (usedGeographer || (phase !== "playing" && phase !== "locked")) return;
    if (soundOn) sfx.lifeline();
    setUsedGeographer(true);
    setActiveHint({
      title: "Dica do Geógrafo",
      text: currentQ.geographerTip,
    });
  };

  // === ECRÃ INICIAL ===
  if (phase === "intro") {
    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#020617] px-5 py-8 text-slate-100">
        {/* Spotlights de palco */}
        <div className="pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-blue-600/25 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,64,175,0.22)_0%,transparent_65%)]" />

        <div className="relative flex w-full max-w-xl flex-col items-center text-center">
          {/* Logo Bússola Dinâmica Animada */}
          <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
            <div className="absolute inset-2 rounded-full bg-amber-400/15 blur-xl animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-dashed border-amber-400/40 animate-[spin_22s_linear_infinite]" />
            <div className="absolute inset-2.5 rounded-full border border-blue-400/35 animate-[spin_16s_linear_infinite_reverse]" />

            <svg
              viewBox="0 0 120 120"
              className="relative h-24 w-24 drop-shadow-[0_0_24px_rgba(251,191,36,0.45)]"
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

          <h1 className="bg-gradient-to-b from-white via-amber-100 to-amber-400 bg-clip-text text-4xl font-black uppercase tracking-wider text-transparent sm:text-5xl">
            Quem Quer Ser Geógrafo
          </h1>

          {/* Seletor de Modo de Jogo */}
          <div className="mt-8 grid w-full grid-cols-2 gap-2.5">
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

          <button
            type="button"
            onClick={() => resetGame(gameMode)}
            className="mt-7 inline-flex w-full max-w-xs items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-8 py-3.5 text-sm font-black uppercase tracking-widest text-slate-950 shadow-[0_0_35px_rgba(251,191,36,0.4)] transition hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(251,191,36,0.6)]"
          >
            Iniciar Jogo
          </button>
        </div>
      </div>
    );
  }

  // === ECRÃ DE VITÓRIA / DERROTA ===
  if (phase === "won" || phase === "lost") {
    const won = phase === "won";
    const finalPrize = won ? deck[deck.length - 1].prize : getSafePrize(currentIdx);

    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#020617] px-5 py-10 text-slate-100">
        <div
          className={`pointer-events-none absolute inset-0 ${
            won
              ? "bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.2)_0%,transparent_65%)]"
              : "bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.16)_0%,transparent_65%)]"
          }`}
        />

        <div className="relative w-full max-w-2xl rounded-3xl border border-blue-500/35 bg-gradient-to-b from-slate-900/95 to-[#061029] p-7 text-center shadow-2xl">
          <div
            className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
              won
                ? "border-amber-400 bg-amber-500/15 text-amber-300"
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
            {won ? "Parabéns, Geógrafo!" : "Fim do Jogo"}
          </h2>

          {won && (
            <p className="mt-2 text-sm text-slate-300">
              {`Acertaste as ${deck.length} perguntas do modo ${
                gameMode === "quick" ? "Revisão Rápida" : "Clássico"
              }!`}
            </p>
          )}

          <div className="mt-5 inline-flex items-center justify-center rounded-2xl border border-amber-400/50 bg-amber-500/10 px-6 py-3 text-lg font-black text-amber-300 sm:text-xl">
            Estatuto alcançado: {finalPrize}
          </div>

          {mistakes.length > 0 && (
            <div className="mt-7 space-y-2 text-left">
              <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Para rever antes do teste:
              </h3>
              {mistakes.map((m) => (
                <div
                  key={m.question.id}
                  className="space-y-1 rounded-2xl border border-blue-800/60 bg-slate-950/70 p-3.5 text-xs"
                >
                  <p className="font-bold text-slate-100">{m.question.prompt}</p>
                  <p className="text-rose-300">
                    A tua resposta: {m.question.options[m.chosenIndex]}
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
              Mudar Modo
            </button>
            <button
              type="button"
              onClick={() => resetGame(gameMode)}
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

  // === PALCO PRINCIPAL ===
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#020617] text-slate-100">
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-600/15 blur-[120px]" />

      {/* Topbar: Progresso, Estatuto, Som e barra fina de progresso */}
      <header className="relative z-10 border-b border-blue-900/50 bg-[#040c21]/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/60 bg-blue-950 text-amber-300">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 tabular-nums">
                Questão {currentIdx + 1}/{deck.length}
              </p>
              <p className="text-xs font-bold text-slate-100">
                {currentQ.prize}
              </p>
            </div>
          </div>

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
        </div>

        {/* Barra de progresso dourada */}
        <div className="h-[2px] w-full bg-blue-950/90">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Corpo: alinhado ao topo no telemóvel e centrado no PC */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-start gap-5 px-4 pt-4 pb-8 lg:grid-cols-[1fr_240px] lg:items-center lg:py-6">
        <div className="space-y-3.5 sm:space-y-4">
          {/* Barra simétrica das 3 Ajudas */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={used5050 || (phase !== "playing" && phase !== "locked")}
              onClick={trigger5050}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                used5050
                  ? "border-slate-800 bg-slate-900/50 text-slate-600 line-through"
                  : "border-blue-400/60 bg-blue-950/80 text-blue-100 hover:border-amber-400 hover:text-amber-300"
              }`}
            >
              <Split className="h-3.5 w-3.5 shrink-0" />
              <span>50:50</span>
            </button>

            <button
              type="button"
              disabled={
                usedGlossary || (phase !== "playing" && phase !== "locked")
              }
              onClick={triggerGlossary}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                usedGlossary
                  ? "border-slate-800 bg-slate-900/50 text-slate-600 line-through"
                  : "border-blue-400/60 bg-blue-950/80 text-blue-100 hover:border-amber-400 hover:text-amber-300"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>Glossário</span>
            </button>

            <button
              type="button"
              disabled={
                usedGeographer || (phase !== "playing" && phase !== "locked")
              }
              onClick={triggerGeographer}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                usedGeographer
                  ? "border-slate-800 bg-slate-900/50 text-slate-600 line-through"
                  : "border-blue-400/60 bg-blue-950/80 text-blue-100 hover:border-amber-400 hover:text-amber-300"
              }`}
            >
              <Compass className="h-3.5 w-3.5 shrink-0" />
              <span>Geógrafo</span>
            </button>
          </div>

          {/* Pista compacta */}
          {activeHint && (
            <div className="rounded-2xl border border-amber-400/45 bg-amber-950/35 px-3.5 py-2.5 text-[11px] leading-snug text-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.12)] sm:text-xs">
              <strong className="mr-1.5 uppercase tracking-wider text-amber-300">
                {activeHint.title}:
              </strong>
              {activeHint.text}
            </div>
          )}

          {/* Caixa principal da Pergunta */}
          <div className="relative rounded-3xl border-2 border-blue-400/60 bg-gradient-to-b from-[#0a1d4a] via-[#061233] to-[#040c21] px-5 py-5 text-center shadow-[0_0_45px_rgba(37,99,235,0.22)] sm:px-6 sm:py-7">
            <h2 className="text-base font-bold leading-snug text-white sm:text-xl md:text-2xl">
              {currentQ.prompt}
            </h2>
          </div>

          {/* Grelha de opções A/B/C/D — com fracionamento e quadrado de confirmação */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt, i) => {
              const isElim = eliminated.includes(i);
              const isSelected = selected === i;
              const isCorrect = i === currentQ.correctIndex;
              const isLockedChoice = phase === "locked" && isSelected;

              let style =
                "border-blue-400/50 bg-gradient-to-r from-[#07163b] via-[#0b2259] to-[#07163b] text-slate-100 hover:border-amber-400 hover:from-[#0c235c] hover:to-[#0c235c]";

              if (isLockedChoice) {
                style =
                  "border-amber-300 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.45)]";
              } else if (phase === "revealed") {
                if (isCorrect) {
                  style =
                    "border-emerald-300 bg-gradient-to-r from-emerald-700 via-emerald-500 to-emerald-700 text-slate-950 shadow-[0_0_30px_rgba(16,185,129,0.5)]";
                } else if (isSelected && !isCorrect) {
                  style =
                    "border-rose-300 bg-gradient-to-r from-rose-800 via-rose-600 to-rose-800 text-white shadow-[0_0_28px_rgba(244,63,94,0.45)]";
                } else {
                  style = "border-blue-950/70 bg-slate-950/40 text-slate-500";
                }
              } else if (isElim) {
                style =
                  "border-slate-900 bg-slate-950/30 text-transparent cursor-not-allowed select-none";
              }

              return (
                <div key={i} className="flex items-stretch gap-2">
                  <button
                    type="button"
                    disabled={phase === "revealed" || isElim}
                    onClick={() => handleSelectOption(i)}
                    className={`flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left text-sm font-semibold transition-all duration-200 sm:px-5 sm:py-5 ${style}`}
                  >
                    <span
                      className={`shrink-0 font-black ${
                        isElim
                          ? "text-transparent"
                          : isLockedChoice
                          ? "text-slate-950"
                          : phase === "revealed" && isCorrect
                          ? "text-slate-950"
                          : "text-amber-400"
                      }`}
                    >
                      {LETTERS[i]}:
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {phase === "revealed" && isCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-950" />
                    )}
                    {phase === "revealed" && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-white" />
                    )}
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

          {phase === "revealed" && (
            <div
              className={`flex flex-col gap-3 rounded-2xl border p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4 ${
                selected === currentQ.correctIndex
                  ? "border-emerald-500/50 bg-emerald-950/35 text-emerald-100"
                  : "border-rose-500/50 bg-rose-950/35 text-rose-100"
              }`}
            >
              <p className="text-xs leading-relaxed">
                <strong className="mr-1.5 uppercase tracking-wider">
                  {selected === currentQ.correctIndex
                    ? "Correto!"
                    : "Incorreto:"}
                </strong>
                {currentQ.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-black uppercase tracking-wider text-slate-950 hover:bg-amber-300"
              >
                {selected === currentQ.correctIndex
                  ? currentIdx + 1 >= deck.length
                    ? "Ver Estatuto"
                    : "Próxima"
                  : "Ver Resumo"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Escada de Títulos (desktop) */}
        <aside className="hidden flex-col gap-1 rounded-3xl border border-blue-900/60 bg-[#040c21]/80 p-3.5 backdrop-blur-md lg:flex">
          {[...deck].reverse().map((q, revIdx) => {
            const origIdx = deck.length - 1 - revIdx;
            const isCurrent = origIdx === currentIdx;
            const isPassed = origIdx < currentIdx;
            return (
              <div
                key={q.id}
                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-1 text-xs tabular-nums transition ${
                  isCurrent
                    ? "bg-amber-400 font-black text-slate-950 shadow-[0_0_16px_rgba(251,191,36,0.45)]"
                    : q.safe
                    ? "font-bold text-white"
                    : isPassed
                    ? "text-emerald-400/80"
                    : "text-blue-300/60"
                }`}
              >
                <span className="shrink-0">{origIdx + 1}</span>
                <span className="truncate text-right">{q.prize}</span>
              </div>
            );
          })}
        </aside>
      </main>
    </div>
  );
}
