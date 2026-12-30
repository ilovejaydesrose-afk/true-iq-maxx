
import React, { useEffect, useState } from "react";

const puzzles = [
  { sequence: "2, 4, 8, 16, ?", choices: [24, 30, 32, 36], answer: 32, explanation: "Each number is multiplied by 2." },
  { sequence: "3, 6, 11, 18, ?", choices: [25, 26, 27, 29], answer: 27, explanation: "The differences are +3, +5, +7, +9." },
  { sequence: "1, 1, 2, 3, 5, 8, ?", choices: [11, 12, 13, 15], answer: 13, explanation: "Each number is the sum of the previous two." },
  { sequence: "100, 90, 81, 73, ?", choices: [64, 65, 66, 67], answer: 66, explanation: "Subtract 10, then 9, then 8, then 7." },
  { sequence: "2, 6, 18, 54, ?", choices: [108, 144, 162, 216], answer: 162, explanation: "Each number is multiplied by 3." },
  { sequence: "5, 10, 20, 35, ?", choices: [45, 50, 55, 60], answer: 55, explanation: "Add 5, then 10, then 15, then 20." },
  { sequence: "81, 27, 9, 3, ?", choices: [0, 1, 2, 6], answer: 1, explanation: "Each number is divided by 3." },
  { sequence: "1, 4, 9, 16, ?", choices: [20, 24, 25, 36], answer: 25, explanation: "These are consecutive square numbers." }
];

const icons = ["🚀", "🧠", "⚡", "🎯", "🌙", "💎", "🔥", "🪐"];

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function MemoryGame() {
  const [cards, setCards] = useState(() => shuffle([...icons, ...icons]).map((v, i) => ({ id: i, value: v })));
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const reset = () => {
    setCards(shuffle([...icons, ...icons]).map((v, i) => ({ id: i, value: v })));
    setSelected([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const choose = (card) => {
    if (locked || selected.includes(card.id) || matched.includes(card.value)) return;

    const next = [...selected, card.id];
    setSelected(next);

    if (next.length === 2) {
      setMoves(m => m + 1);
      const first = cards.find(c => c.id === next[0]);
      if (first.value === card.value) {
        setMatched(m => [...m, card.value]);
        setSelected([]);
      } else {
        setLocked(true);
        setTimeout(() => {
          setSelected([]);
          setLocked(false);
        }, 800);
      }
    }
  };

  const won = matched.length === icons.length;

  return (
    <div className="game-panel">
      <div className="game-top">
        <div><span className="eyebrow">MEMORY TRAINING</span><h2>Memory Matrix</h2><p>Find all matching pairs. Train your short-term memory.</p></div>
        <button className="outline-btn" onClick={reset}>↻ Restart</button>
      </div>
      <div className="game-stats">
        <div><small>MOVES</small><strong>{moves}</strong></div>
        <div><small>PAIRS FOUND</small><strong>{matched.length}/{icons.length}</strong></div>
        <div><small>PROGRESS</small><strong>{Math.round(matched.length / icons.length * 100)}%</strong></div>
      </div>
      <div className="memory-grid">
        {cards.map(card => {
          const visible = selected.includes(card.id) || matched.includes(card.value);
          return <button key={card.id} className={`memory-card ${visible ? "flipped" : ""} ${matched.includes(card.value) ? "matched" : ""}`} onClick={() => choose(card)}>{visible ? card.value : "?"}</button>;
        })}
      </div>
      {won && <div className="success-message">🎉 Perfect! You found every pair in {moves} moves.</div>}
      <p className="game-hint">Tip: Pay attention to the position of every symbol.</p>
    </div>
  );
}

function ReactionGame() {
  const [phase, setPhase] = useState("idle");
  const [time, setTime] = useState(null);
  const [best, setBest] = useState(null);
  const [rounds, setRounds] = useState(0);
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (phase !== "waiting") return;
    const delay = 1500 + Math.random() * 3500;
    const timer = setTimeout(() => {
      setStart(performance.now());
      setPhase("ready");
    }, delay);
    return () => clearTimeout(timer);
  }, [phase]);

  const begin = () => {
    setTime(null);
    setPhase("waiting");
  };

  const clickArea = () => {
    if (phase === "idle" || phase === "result" || phase === "early") {
      begin();
    } else if (phase === "waiting") {
      setPhase("early");
    } else if (phase === "ready") {
      const result = Math.round(performance.now() - start);
      setTime(result);
      setBest(b => b === null ? result : Math.min(b, result));
      setRounds(r => r + 1);
      setPhase("result");
    }
  };

  return (
    <div className="game-panel">
      <div className="game-top"><div><span className="eyebrow">SPEED TRAINING</span><h2>Reaction Test</h2><p>Test how fast your brain responds to a visual signal.</p></div><span className="pill">Milliseconds</span></div>
      <div className="game-stats">
        <div><small>LAST RESULT</small><strong>{time === null ? "—" : `${time} ms`}</strong></div>
        <div><small>PERSONAL BEST</small><strong>{best === null ? "—" : `${best} ms`}</strong></div>
        <div><small>ROUNDS</small><strong>{rounds}</strong></div>
      </div>
      <button className={`reaction-area ${phase}`} onClick={clickArea}>
        {phase === "idle" && <><span>⚡</span><strong>CLICK TO START</strong><small>Wait for green</small></>}
        {phase === "waiting" && <><span>⌛</span><strong>WAIT FOR GREEN...</strong><small>Don't click yet!</small></>}
        {phase === "ready" && <><span>🟢</span><strong>CLICK NOW!</strong><small>As fast as you can</small></>}
        {phase === "early" && <><span>❌</span><strong>TOO EARLY!</strong><small>Click to try again</small></>}
        {phase === "result" && <><span>⚡</span><strong>{time} MS</strong><small>Click to play another round</small></>}
      </button>
      <p className="game-hint">Average human visual reaction times are often around 200–300 ms. Results vary with conditions.</p>
    </div>
  );
}

function LogicGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState(null);
  const [finished, setFinished] = useState(false);
  const question = puzzles[index];

  const answer = (value) => {
    if (choice !== null) return;
    setChoice(value);
    if (value === question.answer) setScore(s => s + 1);
  };

  const next = () => {
    if (index === puzzles.length - 1) {
      setFinished(true);
    } else {
      setIndex(i => i + 1);
      setChoice(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setChoice(null);
    setFinished(false);
  };

  return (
    <div className="game-panel">
      <div className="game-top"><div><span className="eyebrow">LOGICAL REASONING</span><h2>Logic Sequences</h2><p>Discover the hidden rule and complete each number sequence.</p></div><span className="pill">Challenge</span></div>
      <div className="game-stats">
        <div><small>QUESTION</small><strong>{finished ? puzzles.length : index + 1}/{puzzles.length}</strong></div>
        <div><small>YOUR SCORE</small><strong>{score}</strong></div>
        <div><small>ACCURACY</small><strong>{Math.round(score / (choice === null ? Math.max(index, 1) : index + 1) * 100)}%</strong></div>
      </div>
      {finished ? (
        <div className="logic-finished"><span>🏆</span><h2>Challenge complete!</h2><strong>{score} / {puzzles.length}</strong><p>{score === puzzles.length ? "Perfect score. Incredible reasoning!" : "Keep practising to improve your score."}</p><button className="primary-btn" onClick={restart}>Play again</button></div>
      ) : (
        <>
          <div className="question-card"><small>FIND THE MISSING NUMBER</small><div className="sequence">{question.sequence}</div></div>
          <div className="answer-grid">
            {question.choices.map(value => <button key={value} onClick={() => answer(value)} disabled={choice !== null} className={`answer-btn ${choice !== null && value === question.answer ? "correct" : ""} ${choice === value && value !== question.answer ? "wrong" : ""}`}>{value}</button>)}
          </div>
          {choice !== null && <div className={`feedback ${choice === question.answer ? "good" : "bad"}`}><strong>{choice === question.answer ? "Correct!" : "Not quite!"}</strong><p>{question.explanation}</p><button className="primary-btn" onClick={next}>{index === puzzles.length - 1 ? "See results" : "Next question →"}</button></div>}
        </>
      )}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const [scores, setScores] = useState({});

  const games = [
    { id: "memory", name: "Memory Matrix", icon: "🧠", description: "Train your memory", level: "Memory" },
    { id: "reaction", name: "Reaction Test", icon: "⚡", description: "Test your reflexes", level: "Speed" },
    { id: "logic", name: "Logic Sequences", icon: "🔢", description: "Challenge your reasoning", level: "Logic" }
  ];

  const currentGame = games.find(g => g.id === active);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("home")}><span className="brand-icon">N</span><span>NEURO<span className="brand-light">LAB</span><small>BRAIN PERFORMANCE</small></span></a>
        <div className="side-label">MENU</div>
        <button className={`nav-item ${active === "home" ? "selected" : ""}`} onClick={() => setActive("home")}>⌂ <span>Dashboard</span></button>
        <div className="side-label">TRAIN YOUR BRAIN</div>
        {games.map(game => <button key={game.id} className={`nav-item ${active === game.id ? "selected" : ""}`} onClick={() => setActive(game.id)}><span>{game.icon}</span><span>{game.name}</span></button>)}
        <div className="sidebar-bottom"><div className="status-dot"></div><span>All systems ready</span><small>NEUROLAB · 1.0</small></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div><span className="eyebrow">COGNITIVE PERFORMANCE PLATFORM</span><h1>{active === "home" ? "Train your mind." : currentGame?.name}</h1></div><div className="top-right"><span className="live-dot"></span> TRAINING MODE</div></header>

        {active === "home" ? (
          <>
            <section className="hero">
              <div className="hero-copy"><span className="eyebrow">WELCOME TO NEUROLAB</span><h2>Make your mind<br/>your <span>strongest asset.</span></h2><p>Challenge your memory, sharpen your reflexes and develop your logical thinking through interactive brain games.</p><button className="primary-btn" onClick={() => setActive("memory")}>Start training <span>→</span></button></div>
              <div className="brain-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="brain-core">🧠</div><div className="orbit-label label-one">FOCUS</div><div className="orbit-label label-two">THINK</div><div className="orbit-label label-three">REACT</div></div>
            </section>
            <div className="section-heading"><div><span className="eyebrow">YOUR TRAINING ARENA</span><h2>Choose your challenge</h2></div><span className="muted">3 GAMES AVAILABLE</span></div>
            <section className="game-cards">
              {games.map((game, i) => <button className="game-card" key={game.id} onClick={() => setActive(game.id)}><div className="card-top"><span className="card-icon">{game.icon}</span><span className="card-number">0{i + 1}</span></div><span className="card-type">{game.level} TRAINING</span><h3>{game.name}</h3><p>{game.description}. Improve through practice and challenge yourself.</p><div className="card-bottom"><span>PLAY NOW</span><span>↗</span></div></button>)}
            </section>
            <section className="bottom-note"><span>✦</span><div><strong>Consistency beats intensity.</strong><p>Short, regular training sessions can help you practise specific cognitive skills.</p></div></section>
            <footer>NEUROLAB © 2026 <span>BUILT FOR CURIOUS MINDS</span></footer>
          </>
        ) : (
          <section className="game-view">
            <button className="back-btn" onClick={() => setActive("home")}>← Back to dashboard</button>
            {active === "memory" && <MemoryGame />}
            {active === "reaction" && <ReactionGame />}
            {active === "logic" && <LogicGame />}
            <footer>NEUROLAB © 2026 <span>BUILT FOR CURIOUS MINDS</span></footer>
          </section>
        )}
      </main>
    </div>
  );
}
