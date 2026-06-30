export const RAW_HTML_QUIZ = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Business Intelligence Quiz – Teil 3</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --primary: #1a56db;
    --primary-light: #e8f0fe;
    --success: #0f6e56;
    --success-light: #e1f5ee;
    --danger: #a32d2d;
    --danger-light: #fcebeb;
    --warning: #ba7517;
    --warning-light: #faeeda;
    --text: #1a1a1a;
    --text-muted: #555;
    --border: #d1d5db;
    --bg: #f9fafb;
    --card: #ffffff;
    --radius: 10px;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    padding: 2rem 1rem;
    line-height: 1.6;
  }

  .container { max-width: 760px; margin: 0 auto; }

  .header { text-align: center; margin-bottom: 2rem; }
  .badge {
    display: inline-block;
    background: var(--primary-light);
    color: var(--primary);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 4px 12px;
    border-radius: 99px;
    margin-bottom: 0.75rem;
  }
  .header h1 { font-size: 1.8rem; font-weight: 700; color: var(--text); margin-bottom: 0.25rem; }
  .header p  { color: var(--text-muted); font-size: 0.95rem; }

  .progress-wrap {
    background: #e5e7eb;
    border-radius: 99px;
    height: 8px;
    margin-bottom: 0.5rem;
    overflow: hidden;
  }
  .progress-bar {
    height: 100%;
    background: var(--primary);
    border-radius: 99px;
    transition: width 0.4s ease;
  }
  .progress-info {
    font-size: 13px;
    color: var(--text-muted);
    margin-bottom: 1.5rem;
  }

  .stats-row { display: flex; gap: 10px; margin-bottom: 1.5rem; flex-wrap: wrap; }
  .stat-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
  }
  .stat-pill.correct { background: var(--success-light); color: var(--success); }
  .stat-pill.wrong   { background: var(--danger-light);  color: var(--danger); }
  .stat-pill.skip    { background: #f3f4f6; color: #555; }
  .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .dot.green { background: var(--success); }
  .dot.red   { background: var(--danger); }
  .dot.gray  { background: #9ca3af; }

  .question-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.75rem;
    margin-bottom: 1.25rem;
  }
  .question-label {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--primary);
    margin-bottom: 0.6rem;
  }
  .question-text { font-size: 1.05rem; font-weight: 600; color: var(--text); line-height: 1.5; }

  .options { display: flex; flex-direction: column; gap: 10px; margin-top: 1.25rem; }

  .option-btn {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 0.85rem 1rem;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    background: white;
    cursor: pointer;
    text-align: left;
    font-size: 0.95rem;
    color: var(--text);
    transition: all 0.15s ease;
  }
  .option-btn:hover:not(:disabled) { border-color: var(--primary); background: var(--primary-light); }
  .option-btn:disabled { cursor: default; }

  .option-letter {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    min-width: 26px;
    border-radius: 6px;
    background: #f3f4f6;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
    transition: all 0.15s;
  }
  .option-btn:hover:not(:disabled) .option-letter { background: var(--primary); color: white; }

  .option-btn.correct { border-color: var(--success); background: var(--success-light); }
  .option-btn.correct .option-letter { background: var(--success); color: white; }
  .option-btn.wrong   { border-color: var(--danger);  background: var(--danger-light); }
  .option-btn.wrong .option-letter   { background: var(--danger);  color: white; }
  .option-btn.revealed-correct { border-color: var(--success); background: var(--success-light); opacity: 0.7; }
  .option-btn.revealed-correct .option-letter { background: var(--success); color: white; }

  .check-icon { margin-left: auto; font-size: 16px; flex-shrink: 0; align-self: center; }

  .feedback {
    display: none;
    padding: 0.9rem 1rem;
    border-radius: 8px;
    margin-top: 0.75rem;
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .feedback.show { display: flex; align-items: flex-start; gap: 8px; }
  .feedback.correct-fb { background: var(--success-light); color: var(--success); border: 1px solid #9fe1cb; }
  .feedback.wrong-fb   { background: var(--danger-light);  color: var(--danger);  border: 1px solid #f7c1c1; }
  .feedback.skip-fb    { background: #f3f4f6; color: #555; border: 1px solid #e5e7eb; }

  .nav-row { display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap; }
  .btn {
    padding: 0.65rem 1.4rem;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
  }
  .btn-primary { background: var(--primary); color: white; }
  .btn-primary:hover { background: #1448b8; }
  .btn-outline { background: white; color: var(--text); border: 1.5px solid var(--border); }
  .btn-outline:hover { background: #f3f4f6; }
  .btn-finish  { background: var(--success); color: white; }
  .btn-finish:hover  { background: #0a5540; }

  #result-screen { display: none; }

  .result-card {
    background: white;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 2.5rem 2rem;
    text-align: center;
    margin-bottom: 1.5rem;
  }
  .score-ring { width: 120px; height: 120px; margin: 0 auto 1.25rem; position: relative; }
  .score-ring svg { transform: rotate(-90deg); }
  .ring-bg   { fill: none; stroke: #e5e7eb; stroke-width: 10; }
  .ring-fill { fill: none; stroke-width: 10; stroke-linecap: round; transition: stroke-dashoffset 1s ease; }
  .score-label {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1.5rem; font-weight: 700;
  }
  .result-title { font-size: 1.5rem; font-weight: 700; margin-bottom: 0.4rem; }
  .result-sub   { color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem; }

  .result-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
  .result-metric { padding: 1rem; border-radius: 8px; }
  .result-metric .num { font-size: 1.5rem; font-weight: 700; }
  .result-metric .lbl { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
  .result-metric.g { background: var(--success-light); }
  .result-metric.g .num { color: var(--success); }
  .result-metric.r { background: var(--danger-light); }
  .result-metric.r .num { color: var(--danger); }
  .result-metric.b { background: var(--primary-light); }
  .result-metric.b .num { color: var(--primary); }

  .grade-bar {
    margin: 1.5rem 0 0;
    padding: 1rem;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
  }

  .result-btns { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem; }

  .review-section { margin-top: 2rem; }
  .review-section h2 { font-size: 1rem; font-weight: 700; margin-bottom: 1rem; }
  .review-item {
    background: white;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 0.75rem;
    font-size: 0.88rem;
  }
  .review-item.ok  { border-left: 4px solid var(--success); }
  .review-item.nok { border-left: 4px solid var(--danger); }
  .review-q { font-weight: 600; margin-bottom: 0.4rem; }
  .review-a { color: var(--text-muted); }
  .ok-txt  { color: var(--success); font-weight: 600; }
  .nok-txt { color: var(--danger);  font-weight: 600; }

  .kb-hint { text-align: center; font-size: 12px; color: #9ca3af; margin-top: 1rem; }

  @media (max-width: 500px) {
    .result-grid { grid-template-columns: repeat(2,1fr); }
    .header h1  { font-size: 1.4rem; }
  }
</style>
</head>
<body>
<div class="container">

  <div class="header">
    <div class="badge">Wirtschaftsakademie Wien · BI Kurs Teil 3</div>
    <h1>Business Intelligence</h1>
    <p>40 Multiple-Choice-Fragen · Organisation, Strategie &amp; Governance</p>
    <button class="btn btn-outline" id="btn-restart-top" onclick="confirmRestart()" style="margin-top:1rem">🔄 Quiz neu starten</button>
  </div>

  <div id="quiz-screen">
    <div class="progress-wrap">
      <div class="progress-bar" id="progress-bar" style="width:0%"></div>
    </div>
    <div class="progress-info">
      <span id="progress-pct">0 % abgeschlossen</span>
    </div>

    <div class="stats-row">
      <div class="stat-pill correct"><span class="dot green"></span><span id="stat-correct">0</span> Richtig</div>
      <div class="stat-pill wrong"><span class="dot red"></span><span id="stat-wrong">0</span> Falsch</div>
      <div class="stat-pill skip"><span class="dot gray"></span><span id="stat-skip">40</span> Offen</div>
    </div>

    <div class="question-card">
      <div class="question-label" id="q-label">Themenbereich</div>
      <div class="question-text" id="q-text"></div>
      <div class="options" id="options-container"></div>
      <div class="feedback" id="feedback"></div>
    </div>

    <div class="nav-row">
      <button class="btn btn-outline" id="btn-prev" onclick="navigate(-1)">← Zurück</button>
      <button class="btn btn-outline" id="btn-skip" onclick="skipQuestion()">Überspringen</button>
      <button class="btn btn-primary" id="btn-next" onclick="navigate(1)">Weiter →</button>
      <button class="btn btn-finish" id="btn-finish" onclick="finishQuiz()" style="display:none">Auswertung anzeigen</button>
    </div>

    <div class="kb-hint">Tastatur: A B C D zum Antworten &nbsp;·&nbsp; → Weiter &nbsp;·&nbsp; ← Zurück &nbsp;·&nbsp; S Überspringen</div>
  </div>

  <div id="result-screen">
    <div class="result-card">
      <div class="score-ring">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle class="ring-bg"   cx="60" cy="60" r="50"></circle>
          <circle class="ring-fill" id="ring-fill" cx="60" cy="60" r="50"
            stroke-dasharray="314" stroke-dashoffset="314"></circle>
        </svg>
        <div class="score-label" id="score-pct-label">0%</div>
      </div>
      <div class="result-title" id="result-title">Ergebnis</div>
      <div class="result-sub"   id="result-sub"></div>
      <div class="result-grid">
        <div class="result-metric g"><div class="num" id="r-correct">0</div><div class="lbl">Richtig</div></div>
        <div class="result-metric r"><div class="num" id="r-wrong">0</div><div class="lbl">Falsch</div></div>
        <div class="result-metric b"><div class="num" id="r-skip">0</div><div class="lbl">Übersprungen</div></div>
      </div>
      <div class="grade-bar" id="grade-bar"></div>
    </div>

    <div class="result-btns">
      <button class="btn btn-primary" onclick="restartQuiz()">Quiz neu starten 🔄</button>
      <button class="btn btn-outline" onclick="toggleReview()">Alle Fragen ansehen</button>
    </div>

    <div class="review-section" id="review-section" style="display:none">
      <h2>Detailauswertung</h2>
      <div id="review-list"></div>
    </div>
  </div>

</div>
<script>
// ... Quiz logic here ...
</script>
</body>
</html>`;
