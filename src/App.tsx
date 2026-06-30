import { useState, useEffect, useRef, ReactNode } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  Send, 
  RefreshCw, 
  Check, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Download, 
  Copy, 
  HelpCircle, 
  Key, 
  ShieldAlert, 
  Layers, 
  UserCheck, 
  FileText, 
  Map, 
  FileQuestion,
  Terminal,
  MessageSquare,
  Play,
  Lightbulb,
  AlertCircle
} from "lucide-react";
import { ALL_QUESTIONS, Question } from "./questions";
import { RAW_HTML_QUIZ } from "./rawHtml";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

export default function App() {
  // Quiz State
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // -1 means skipped, or option index
  const [showResults, setShowResults] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [isShuffled, setIsShuffled] = useState<boolean>(true);
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);
  const [showConfirmReset, setShowConfirmReset] = useState<boolean>(false);

  // Assistant State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hallo! Ich bin dein Wirtschaftsakademie-Wien Lernassistent für den Kurs „Business Intelligence – Teil 3: Organisation, Strategie und Governance“.\n\n" +
            "Hier kannst du das Quiz direkt spielen, oder mir Fragen zu anspruchsvollen Begriffen stellen wie:\n" +
            "• **RBAC** (Rollenbasierte Zugriffskontrolle) & Role Explosion\n" +
            "• **BICC** (Business Intelligence Competency Center)\n" +
            "• **Self-Service-BI** & Governance\n" +
            "• **Augmented Analytics** & Explainable AI\n" +
            "• **K-Anonymität** & differenzielle Privatsphäre\n" +
            "• **Data Literacy** und historische Meilensteine (John Snow Cholera-Karte 1854)\n\n" +
            "Klicke auf eine Schnellfrage unten, oder tippe deine Frage ein!"
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isLoadingChat, setIsLoadingChat] = useState<boolean>(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Shuffle Helper
  const shuffleArray = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Initialize Quiz
  const initQuiz = (shuffle = isShuffled) => {
    let preparedQuestions = [...ALL_QUESTIONS];
    if (shuffle) {
      preparedQuestions = shuffleArray(ALL_QUESTIONS).map((q) => {
        // Shuffle options but keep track of correct answer
        const optionsWithMetadata = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correct,
        }));
        const shuffledOpts = shuffleArray(optionsWithMetadata);
        const correctIdx = shuffledOpts.findIndex((o) => o.isCorrect);
        return {
          ...q,
          options: shuffledOpts.map((o) => o.text),
          correct: correctIdx,
        };
      });
    }
    setQuestions(preparedQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setShowResults(false);
    setShowReview(false);
  };

  // Run on mount
  useEffect(() => {
    initQuiz(isShuffled);
  }, []);

  // Keyboard Shortcuts for Quiz
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in chat input or any other inputs
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }

      if (showResults) return;

      const isAnswered = currentIdx in answers;

      if (!isAnswered) {
        if (e.key === "a" || e.key === "A") selectAnswer(0);
        else if (e.key === "b" || e.key === "B") selectAnswer(1);
        else if (e.key === "c" || e.key === "C") selectAnswer(2);
        else if (e.key === "d" || e.key === "D") selectAnswer(3);
        else if (e.key === "s" || e.key === "S") skipQuestion();
      }

      if (e.key === "ArrowRight") {
        navigate(1);
      } else if (e.key === "ArrowLeft") {
        navigate(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIdx, answers, showResults, questions]);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const selectAnswer = (optionIdx: number) => {
    if (currentIdx in answers) return; // already answered
    setAnswers({
      ...answers,
      [currentIdx]: optionIdx,
    });
  };

  const skipQuestion = () => {
    if (currentIdx in answers) return;
    setAnswers({
      ...answers,
      [currentIdx]: -1, // -1 represents skipped
    });
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const navigate = (direction: number) => {
    const nextIdx = currentIdx + direction;
    if (nextIdx >= 0 && nextIdx < questions.length) {
      setCurrentIdx(nextIdx);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([RAW_HTML_QUIZ], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "BI_Quiz_Teil_3_Organisation_Strategie_Governance.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(RAW_HTML_QUIZ);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const handleRestartQuiz = () => {
    const hasProgress = Object.keys(answers).length > 0;
    if (hasProgress) {
      setShowConfirmReset(true);
    } else {
      initQuiz(isShuffled);
    }
  };

  const confirmReset = () => {
    initQuiz(isShuffled);
    setShowConfirmReset(false);
  };

  // Scoring Metrics
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(
    ([idxStr, ansIdx]) => ansIdx !== -1 && questions[Number(idxStr)]?.correct === ansIdx
  ).length;
  const wrongCount = Object.entries(answers).filter(
    ([idxStr, ansIdx]) => ansIdx !== -1 && questions[Number(idxStr)]?.correct !== ansIdx
  ).length;
  const skippedCount = Object.values(answers).filter((val) => val === -1).length;
  const openCount = totalQuestions - answeredCount;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Austrian Grading Scale logic
  const getAustrianGrade = (pct: number) => {
    if (pct >= 90) return { number: 1, text: "Sehr gut", comment: "🏆 Ausgezeichnet! Du bist perfekt prüfungsfit.", color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    if (pct >= 75) return { number: 2, text: "Gut", comment: "👍 Gut gemacht! Noch etwas üben für das perfekte Ergebnis.", color: "text-emerald-600 bg-emerald-50 border-emerald-100" };
    if (pct >= 60) return { number: 3, text: "Befriedigend", comment: "📚 Bestanden. Schwachstellen gezielt mit dem Lernassistenten wiederholen.", color: "text-amber-700 bg-amber-50 border-amber-200" };
    if (pct >= 50) return { number: 4, text: "Genügend", comment: "⚠️ Knapp bestanden. Nutze den Chat für offene Begriffserklärungen.", color: "text-amber-600 bg-amber-50 border-amber-100" };
    return { number: 5, text: "Nicht genügend", comment: "❌ Leider nicht bestanden. Lernstoff nochmals intensiv durcharbeiten.", color: "text-red-700 bg-red-50 border-red-200" };
  };

  const grade = getAustrianGrade(scorePercent);

  // Chat Submission
  const handleSendChat = async (textToSend?: string) => {
    const promptText = textToSend || chatInput;
    if (!promptText.trim()) return;

    // Add user message
    const updatedMessages = [...chatMessages, { role: "user" as const, text: promptText }];
    setChatMessages(updatedMessages);
    if (!textToSend) setChatInput("");
    setIsLoadingChat(true);
    setChatError(null);

    try {
      // Map history for API
      const history = updatedMessages.slice(1, -1).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: promptText,
          history,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Fehler beim Laden der Antwort.");
      }

      const data = await res.json();
      setChatMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setChatError(err.message || "Es konnte keine Verbindung zum Lernassistenten hergestellt werden.");
    } finally {
      setIsLoadingChat(false);
    }
  };

  // Helper to format assistant response simple bold/bullets
  const formatText = (text: string) => {
    return text.split("\n").map((line, i) => {
      // Simple bold formatting
      let formattedLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      const matches = [...line.matchAll(boldRegex)];
      
      let elements: ReactNode[] = [];
      let lastIndex = 0;
      
      if (matches.length > 0) {
        matches.forEach((match, midx) => {
          const index = match.index!;
          if (index > lastIndex) {
            elements.push(line.substring(lastIndex, index));
          }
          elements.push(
            <strong key={midx} className="font-semibold text-slate-950">
              {match[1]}
            </strong>
          );
          lastIndex = index + match[0].length;
        });
        if (lastIndex < line.length) {
          elements.push(line.substring(lastIndex));
        }
      }

      // Handle Bullet points
      const isBullet = line.trim().startsWith("•") || line.trim().startsWith("-");
      const cleanLine = isBullet ? line.trim().substring(1).trim() : line;

      if (isBullet) {
        return (
          <li key={i} className="ml-4 list-disc text-slate-700 py-1 leading-relaxed">
            {elements.length > 0 ? elements : cleanLine}
          </li>
        );
      }

      return (
        <p key={i} className="text-slate-700 leading-relaxed py-1 min-h-[1rem]">
          {elements.length > 0 ? elements : line}
        </p>
      );
    });
  };

  const SUGGESTED_CHIPS = [
    { label: "BICC erklären", text: "Erkläre mir die Rolle und Aufgaben eines Business Intelligence Competency Center (BICC) im hybriden BI-Modell." },
    { label: "K-Anonymität vs. Rauschen", text: "Was ist der Unterschied zwischen K-Anonymität und differenzieller Privatsphäre (Rauschen) laut dem Kurs?" },
    { label: "Role Explosion", text: "Was genau versteht man unter 'Role Explosion' bei RBAC und wie verhindert man sie?" },
    { label: "John Snow Karte 1854", text: "Erzähle mir die historische Anekdote zu Dr. John Snows Cholera-Karte von 1854 und was moderne Dashboards daraus lernen." },
    { label: "Self-Service Gefahren", text: "Welche Gefahren entstehen bei reinem dezentralen Self-Service-BI ohne Governance?" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      {/* Top Navigation Banner */}
      <header className="bg-slate-900 text-white shadow-md border-b border-slate-800 shrink-0">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <GraduationCap className="h-6 w-6" id="header-logo-icon" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-400">Wirtschaftsakademie Wien</div>
              <h1 className="text-lg font-bold tracking-tight">BI-Kurs Teil 3: Organisation, Strategie &amp; Governance</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleCopyHtml}
              className={`flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg transition-colors border ${
                copiedHtml 
                  ? "bg-emerald-600 border-emerald-500 text-white" 
                  : "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white"
              }`}
              title="Kopiert den vollständigen Standalone-HTML Code in deine Zwischenablage"
              id="btn-copy-raw-html"
            >
              <Copy className="h-3.5 w-3.5" />
              {copiedHtml ? "Code kopiert!" : "HTML Code kopieren"}
            </button>
            <button
              onClick={handleDownloadHtml}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-2 bg-blue-600 border border-blue-500 hover:bg-blue-500 text-white rounded-lg transition-colors"
              title="Lädt die Quiz-App als eigenständige HTML-Datei für das Offline-Lernen herunter"
              id="btn-download-raw-html"
            >
              <Download className="h-3.5 w-3.5" />
              Offline-HTML laden
            </button>
            
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-2 bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white rounded-lg transition-colors md:hidden"
              id="btn-toggle-assistant-sidebar"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Assistent {sidebarOpen ? "schließen" : "öffnen"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <div className="grow max-w-7xl w-full mx-auto p-3 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Interactive Quiz Panel (8 columns on desktop) */}
        <main className={`flex flex-col h-full ${sidebarOpen ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12"} transition-all duration-300`}>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 flex flex-col grow justify-between">
            
            {/* Quiz Setup Controls & Title */}
            <div>
              <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-4 mb-4 gap-4">
                <div className="flex items-center gap-2">
                  <FileQuestion className="h-5 w-5 text-blue-600" />
                  <h2 className="font-bold text-slate-800 text-md sm:text-lg">Interaktiver Prüfungsmodus</h2>
                </div>
                
                {/* Options toggle */}
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-500 font-medium flex items-center gap-1.5 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      checked={isShuffled} 
                      onChange={(e) => {
                        setIsShuffled(e.target.checked);
                        initQuiz(e.target.checked);
                      }}
                      className="rounded text-blue-600 focus:ring-blue-500 h-3.5 w-3.5"
                    />
                    Fragen mischen
                  </label>
                  <button 
                    onClick={handleRestartQuiz}
                    className="flex items-center gap-1 text-xs font-semibold px-2 py-1.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
                    id="btn-restart-quiz"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>

              {/* Progress and Stats Row */}
              {!showResults && questions.length > 0 && (
                <div className="mb-6">
                  {/* Progress Line */}
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
                    <span>Frage {currentIdx + 1} von {questions.length}</span>
                    <span>{Math.round((answeredCount / totalQuestions) * 100)}% Abgeschlossen</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full transition-all duration-300 rounded-full"
                      style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                    />
                  </div>

                  {/* Micro pill statistics */}
                  <div className="flex items-center gap-2 mt-4 flex-wrap">
                    <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{correctCount} Richtig</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span>{wrongCount} Falsch</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                      <span>{openCount} Offen</span>
                    </div>
                    {skippedCount > 0 && (
                      <div className="flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100">
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span>{skippedCount} Übersprungen</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* MAIN CARD VIEW OR RESULTS */}
            {!showResults ? (
              questions.length > 0 ? (
                <div className="flex flex-col grow justify-between" id="active-quiz-container">
                  {/* Question Content */}
                  <div className="my-2 grow">
                    <div className="text-xs uppercase font-extrabold tracking-wider text-blue-600 mb-1">
                      Themenbereich: {questions[currentIdx].topic}
                    </div>
                    <h3 className="text-md sm:text-lg font-bold text-slate-950 leading-snug">
                      {questions[currentIdx].text}
                    </h3>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 gap-2.5 mt-4">
                      {questions[currentIdx].options.map((opt, oIdx) => {
                        const isAnswered = currentIdx in answers;
                        const chosenIdx = answers[currentIdx];
                        const isCorrectOption = oIdx === questions[currentIdx].correct;
                        const isChosenOption = oIdx === chosenIdx;

                        let btnStyle = "border-slate-200 hover:border-blue-500 hover:bg-blue-50 bg-white text-slate-800";
                        let pillStyle = "bg-slate-100 text-slate-500";
                        let statusIcon = null;

                        if (isAnswered) {
                          if (isCorrectOption) {
                            btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-medium";
                            pillStyle = "bg-emerald-500 text-white";
                            statusIcon = <Check className="h-4 w-4 text-emerald-600 ml-auto flex-shrink-0" />;
                          } else if (isChosenOption) {
                            btnStyle = "border-red-500 bg-red-50 text-red-950";
                            pillStyle = "bg-red-500 text-white";
                            statusIcon = <X className="h-4 w-4 text-red-600 ml-auto flex-shrink-0" />;
                          } else {
                            btnStyle = "border-slate-100 bg-slate-50 opacity-60 text-slate-400";
                            pillStyle = "bg-slate-200 text-slate-400";
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={isAnswered}
                            onClick={() => selectAnswer(oIdx)}
                            className={`flex items-start gap-3 p-3.5 text-left text-sm rounded-lg border-2 transition-all ${btnStyle}`}
                            id={`option-btn-${oIdx}`}
                          >
                            <span className={`inline-flex items-center justify-center font-bold text-xs w-6 h-6 rounded-md shrink-0 mt-0.5 ${pillStyle}`}>
                              {LETTERS[oIdx]}
                            </span>
                            <span className="grow leading-relaxed">{opt}</span>
                            {statusIcon}
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback box */}
                    {currentIdx in answers && (
                      <div className={`mt-4 p-4 rounded-lg border flex items-start gap-2.5 ${
                        answers[currentIdx] === -1
                          ? "bg-slate-50 border-slate-200 text-slate-700"
                          : answers[currentIdx] === questions[currentIdx].correct
                          ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                          : "bg-red-50 border-red-200 text-red-900"
                      }`}>
                        <Lightbulb className="h-5 w-5 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm">
                          {answers[currentIdx] === -1 ? (
                            <p>
                              ⏭️ <strong>Übersprungen.</strong> Die korrekte Antwort lautet: <strong className="text-emerald-700">{LETTERS[questions[currentIdx].correct]}) {questions[currentIdx].options[questions[currentIdx].correct]}</strong>
                            </p>
                          ) : answers[currentIdx] === questions[currentIdx].correct ? (
                            <p>
                              🎉 <strong>Richtig!</strong> Hervorragend gelöst. Du hast die korrekte Aussage identifiziert.
                            </p>
                          ) : (
                            <p>
                              ❌ <strong>Nicht ganz richtig.</strong> Deine Wahl war unvollständig oder fehlerhaft. Die richtige Antwort ist: <strong className="text-emerald-700">{LETTERS[questions[currentIdx].correct]}) {questions[currentIdx].options[questions[currentIdx].correct]}</strong>
                            </p>
                          )}
                          <p className="mt-1 text-slate-500 text-[11px] leading-relaxed">
                            Tipp: Frage den KI-Lernassistenten rechts einfach nach <em>"Erkläre Frage {currentIdx + 1}"</em> für detaillierten Hintergrund!
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Navigation Buttons Row */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 gap-2 flex-wrap">
                    <button
                      disabled={currentIdx === 0}
                      onClick={() => navigate(-1)}
                      className="flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-all cursor-pointer"
                      id="btn-nav-prev"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Zurück
                    </button>

                    <div className="flex items-center gap-2">
                      {!(currentIdx in answers) && (
                        <button
                          onClick={skipQuestion}
                          className="px-3 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                          id="btn-nav-skip"
                        >
                          Überspringen
                        </button>
                      )}

                      {currentIdx < questions.length - 1 ? (
                        <button
                          onClick={() => navigate(1)}
                          className="flex items-center gap-1 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition-all cursor-pointer"
                          id="btn-nav-next"
                        >
                          Weiter
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      ) : answeredCount === totalQuestions ? (
                        <button
                          onClick={() => setShowResults(true)}
                          className="flex items-center gap-1 px-5 py-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-md transition-all cursor-pointer animate-pulse"
                          id="btn-nav-finish"
                        >
                          Auswertung anzeigen
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Beantworte alle Fragen für das Endergebnis</span>
                      )}
                    </div>
                  </div>

                  {/* Keyboard hints footer */}
                  <div className="text-center text-[11px] text-slate-400 mt-4 hidden sm:block">
                    Tastatur-Kurzbefehle: &nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">A</kbd> &nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">B</kbd> &nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">C</kbd> &nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">D</kbd> zum Antworten &nbsp;·&nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">S</kbd> zum Überspringen &nbsp;·&nbsp;
                    <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">←</kbd> / <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded font-semibold">→</kbd> Blättern
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 font-medium">Lade Fragen...</div>
              )
            ) : (
              /* RESULTS SCREEN */
              <div className="flex flex-col grow justify-between py-2" id="results-screen-container">
                <div>
                  <div className="text-center mb-6">
                    {/* Score Ring SVG */}
                    <div className="relative w-28 h-28 mx-auto mb-3">
                      <svg width="112" height="112" viewBox="0 0 112 112" className="transform -rotate-90">
                        <circle cx="56" cy="56" r="48" className="stroke-slate-100" strokeWidth="8" fill="none" />
                        <circle 
                          cx="56" cy="56" r="48" 
                          stroke={scorePercent >= 85 ? "#059669" : scorePercent >= 60 ? "#d97706" : "#dc2626"} 
                          strokeWidth="8" 
                          fill="none" 
                          strokeDasharray="301.6" 
                          strokeDashoffset={301.6 - (301.6 * scorePercent) / 100}
                          className="transition-all duration-1000 ease-out"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-black text-slate-900">{scorePercent}%</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Erreicht</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">Dein Prüfungsergebnis</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Du hast {correctCount} von {totalQuestions} Fragen richtig beantwortet.
                    </p>
                  </div>

                  {/* Austrian School Grade Card */}
                  <div className={`p-4 rounded-xl border text-center mb-6 ${grade.color}`}>
                    <div className="text-xs font-extrabold uppercase tracking-widest opacity-80">Österreichische Schulnote</div>
                    <div className="text-3xl font-black my-1">
                      {grade.text} ({grade.number})
                    </div>
                    <div className="text-xs font-semibold max-w-md mx-auto">{grade.comment}</div>
                  </div>

                  {/* Statistics Metrics Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-center">
                      <span className="block text-xl font-bold text-emerald-600">{correctCount}</span>
                      <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Richtig</span>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-center">
                      <span className="block text-xl font-bold text-red-600">{wrongCount}</span>
                      <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Falsch</span>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-center">
                      <span className="block text-xl font-bold text-slate-500">{skippedCount}</span>
                      <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Übersprungen</span>
                    </div>
                  </div>

                  {/* Result Actions */}
                  <div className="flex gap-2 justify-center flex-wrap mb-6">
                    <button
                      onClick={() => initQuiz(isShuffled)}
                      className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-sm transition-all cursor-pointer"
                      id="btn-result-restart"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Quiz neu starten
                    </button>
                    <button
                      onClick={() => setShowReview(!showReview)}
                      className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold rounded-lg border border-slate-200 transition-all cursor-pointer"
                      id="btn-result-review"
                    >
                      <FileText className="h-4 w-4" />
                      {showReview ? "Detailauswertung verbergen" : "Detailauswertung einblenden"}
                    </button>
                  </div>

                  {/* Review Detail List */}
                  {showReview && (
                    <div className="border-t border-slate-100 pt-4" id="review-questions-list">
                      <h4 className="font-bold text-sm text-slate-900 mb-3">Detaillierte Fragen-Review</h4>
                      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                        {questions.map((q, idx) => {
                          const chosen = answers[idx];
                          const ok = chosen !== undefined && chosen !== -1 && chosen === q.correct;
                          const isSkipped = chosen === -1;

                          return (
                            <div 
                              key={idx} 
                              className={`p-3 rounded-lg border text-xs leading-relaxed ${
                                ok 
                                  ? "border-emerald-200 bg-emerald-50/50" 
                                  : isSkipped 
                                  ? "border-slate-200 bg-slate-50/50" 
                                  : "border-red-200 bg-red-50/50"
                              }`}
                            >
                              <div className="font-bold text-slate-800 mb-1">
                                Frage {idx + 1}: {q.text}
                              </div>
                              <div className="mt-1 space-y-0.5">
                                {isSkipped ? (
                                  <div className="text-slate-500 font-semibold">⏭️ Übersprungen</div>
                                ) : ok ? (
                                  <div className="text-emerald-700 font-semibold flex items-center gap-1">
                                    <Check className="h-3.5 w-3.5 shrink-0" />
                                    Deine Antwort: {LETTERS[chosen]}) {q.options[chosen]}
                                  </div>
                                ) : (
                                  <>
                                    <div className="text-red-700 font-semibold flex items-center gap-1">
                                      <X className="h-3.5 w-3.5 shrink-0" />
                                      Deine Antwort: {LETTERS[chosen]}) {q.options[chosen]}
                                    </div>
                                    <div className="text-emerald-700 font-semibold mt-1">
                                      Richtige Antwort: {LETTERS[q.correct]}) {q.options[q.correct]}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Right Side: AI Assistant Sidebar (4 columns on desktop, hidden on mobile depending on state) */}
        <aside className={`${sidebarOpen ? "block" : "hidden"} lg:block lg:col-span-5 xl:col-span-4 flex flex-col h-[calc(100vh-140px)] lg:h-full`}>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col h-full grow justify-between">
            
            {/* Sidebar Header */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-100 rounded-md text-blue-600">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-md">AI Lernassistent (WAW)</h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="grow overflow-y-auto space-y-3 mb-3 pr-1 text-xs" style={{ maxHeight: "400px" }}>
              {chatMessages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div className={`max-w-[85%] rounded-lg px-3 py-2 ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200"
                  }`}>
                    <div className="prose prose-sm break-words">
                      {formatText(msg.text)}
                    </div>
                  </div>
                </div>
              ))}
              {isLoadingChat && (
                <div className="flex items-center gap-2 text-slate-400 font-semibold p-2 bg-slate-50 rounded-lg animate-pulse">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  Assistent überlegt...
                </div>
              )}
              {chatError && (
                <div className="flex items-start gap-2 text-red-700 bg-red-50 p-2.5 rounded-lg border border-red-100">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Verbindungsfehler</span>
                    <p className="text-[10px] mt-0.5 leading-relaxed">{chatError}</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips & Chat Input controls */}
            <div className="border-t border-slate-100 pt-3">
              <div className="mb-3">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block mb-1">
                  Häufige Fragen zum Kurs:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {SUGGESTED_CHIPS.map((chip, idx) => (
                    <button
                      key={idx}
                      disabled={isLoadingChat}
                      onClick={() => handleSendChat(chip.text)}
                      className="text-[10px] font-semibold px-2 py-1 bg-slate-50 border border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 rounded-md transition-all cursor-pointer text-left"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Send Input Box */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Frage stellen..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendChat();
                  }}
                  disabled={isLoadingChat}
                  className="grow text-xs rounded-lg border border-slate-200 px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-50"
                  id="chat-user-input"
                />
                <button
                  onClick={() => handleSendChat()}
                  disabled={isLoadingChat || !chatInput.trim()}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-lg p-2 transition-all cursor-pointer"
                  id="chat-send-btn"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </aside>

      </div>

      {showConfirmReset && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="confirm-reset-modal">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-scale-up">
            <div className="flex items-center gap-3 text-amber-600 mb-3">
              <AlertCircle className="h-6 w-6" />
              <h3 className="text-lg font-bold text-slate-900">Quiz neu starten?</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed font-sans">
              Möchtest du das Quiz wirklich neu starten? Dein aktueller Fortschritt geht dabei verloren.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                id="btn-confirm-reset-cancel"
              >
                Abbrechen
              </button>
              <button
                onClick={confirmReset}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition-colors cursor-pointer"
                id="btn-confirm-reset-ok"
              >
                Ja, neu starten
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

const LETTERS = ["A", "B", "C", "D"];
