
import React, { useEffect, useRef, useState } from "react";

const icons = ["🚀", "🧠", "⚡", "🎯", "🌙", "💎", "🔥", "🪐"];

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

const shuffle = array => [...array].sort(() => Math.random() - 0.5);

function MemoryGame() {
  const createCards = () => shuffle([...icons, ...icons]).map((value, id) => ({ id, value }));
  const [cards, setCards] = useState(createCards);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const reset = () => {
    setCards(createCards());
    setSelected([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const choose = card => {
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

  return (
    <GamePanel eyebrow="MEMORY TRAINING" title="Memory Matrix" description="Find matching pairs and train your short-term memory.">
      <GameStats items={[
        ["MOVES", moves],
        ["PAIRS FOUND", `${matched.length}/8`],
        ["PROGRESS", `${matched.length * 12.5}%`]
      ]} />
      <div className="memory-grid">
        {cards.map(card => {
          const visible = selected.includes(card.id) || matched.includes(card.value);
          return (
            <button key={card.id}
              className={`memory-card ${visible ? "flipped" : ""} ${matched.includes(card.value) ? "matched" : ""}`}
              onClick={() => choose(card)}>
              {visible ? card.value : "?"}
            </button>
          );
        })}
      </div>
      {matched.length === 8 && <div className="success-message">🎉 You found every pair in {moves} moves!</div>}
      <GameHint text="Remember the position of every symbol." />
      <button className="outline-btn" onClick={reset}>↻ Restart game</button>
    </GamePanel>
  );
}

function ReactionGame() {
  const [phase, setPhase] = useState("idle");
  const [time, setTime] = useState(null);
  const [best, setBest] = useState(null);
  const [rounds, setRounds] = useState(0);
  const startTime = useRef(0);

  useEffect(() => {
    if (phase !== "waiting") return;
    const timer = setTimeout(() => {
      startTime.current = performance.now();
      setPhase("ready");
    }, 1500 + Math.random() * 3500);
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
      const result = Math.round(performance.now() - startTime.current);
      setTime(result);
      setBest(b => b === null ? result : Math.min(b, result));
      setRounds(r => r + 1);
      setPhase("result");
    }
  };

  return (
    <GamePanel eyebrow="SPEED TRAINING" title="Reaction Test" description="Wait for green and click as quickly as possible.">
      <GameStats items={[
        ["LAST RESULT", time === null ? "—" : `${time} ms`],
        ["PERSONAL BEST", best === null ? "—" : `${best} ms`],
        ["ROUNDS", rounds]
      ]} />
      <button className={`reaction-area ${phase}`} onClick={clickArea}>
        {phase === "idle" && <><span>⚡</span><strong>CLICK TO START</strong><small>Wait for green</small></>}
        {phase === "waiting" && <><span>⌛</span><strong>WAIT FOR GREEN...</strong><small>Don't click yet!</small></>}
        {phase === "ready" && <><span>🟢</span><strong>CLICK NOW!</strong><small>As fast as you can</small></>}
        {phase === "early" && <><span>❌</span><strong>TOO EARLY!</strong><small>Click to try again</small></>}
        {phase === "result" && <><span>⚡</span><strong>{time} MS</strong><small>Click to play another round</small></>}
      </button>
      <GameHint text="Visual reaction times often fall around 200–300 ms, but vary between people and conditions." />
    </GamePanel>
  );
}

function LogicGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState(null);
  const [finished, setFinished] = useState(false);
  const question = puzzles[index];

  const answer = value => {
    if (choice !== null) return;
    setChoice(value);
    if (value === question.answer) setScore(s => s + 1);
  };

  const next = () => {
    if (index === puzzles.length - 1) setFinished(true);
    else {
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
    <GamePanel eyebrow="LOGICAL REASONING" title="Logic Sequences" description="Discover the hidden rule and complete each sequence.">
      <GameStats items={[
        ["QUESTION", `${finished ? 8 : index + 1}/8`],
        ["YOUR SCORE", score],
        ["ACCURACY", `${Math.round(score / (choice === null ? Math.max(index, 1) : index + 1) * 100)}%`]
      ]} />
      {finished ? (
        <div className="logic-finished">
          <span>🏆</span>
          <h2>Challenge complete!</h2>
          <strong>{score}/8</strong>
          <p>Keep practising your logical reasoning.</p>
          <button className="primary-btn" onClick={restart}>Play again</button>
        </div>
      ) : (
        <>
          <div className="question-card">
            <small>FIND THE MISSING NUMBER</small>
            <div className="sequence">{question.sequence}</div>
          </div>
          <div className="answer-grid">
            {question.choices.map(value => (
              <button key={value} disabled={choice !== null}
                className={`answer-btn ${choice !== null && value === question.answer ? "correct" : ""} ${choice === value && value !== question.answer ? "wrong" : ""}`}
                onClick={() => answer(value)}>
                {value}
              </button>
            ))}
          </div>
          {choice !== null && (
            <div className={`feedback ${choice === question.answer ? "good" : "bad"}`}>
              <strong>{choice === question.answer ? "Correct!" : "Not quite!"}</strong>
              <p>{question.explanation}</p>
              <button className="primary-btn" onClick={next}>
                {index === 7 ? "See results" : "Next question →"}
              </button>
            </div>
          )}
        </>
      )}
    </GamePanel>
  );
}

function DodgeGame() {
  const [lane, setLane] = useState(2);
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const laneRef = useRef(2);
  const scoreRef = useRef(0);
  const endedRef = useRef(false);

  const move = direction => {
    if (!running) return;
    setLane(current => {
      const next = Math.max(0, Math.min(4, current + direction));
      laneRef.current = next;
      return next;
    });
  };

  const start = () => {
    laneRef.current = 2;
    scoreRef.current = 0;
    endedRef.current = false;
    setLane(2);
    setScore(0);
    setObstacles([]);
    setGameOver(false);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;

    const handleKey = event => {
      if (["ArrowLeft", "a", "A"].includes(event.key)) {
        event.preventDefault();
        move(-1);
      }
      if (["ArrowRight", "d", "D"].includes(event.key)) {
        event.preventDefault();
        move(1);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [running]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      if (endedRef.current) return;

      setObstacles(previous => {
        const moved = previous
          .map(item => ({ ...item, y: item.y + 1 }))
          .filter(item => item.y <= 5);

        const collision = moved.some(item => item.y >= 5 && item.lane === laneRef.current);

        if (collision) {
          endedRef.current = true;
          setRunning(false);
          setGameOver(true);
          return moved;
        }

        const passed = previous.filter(item => item.y === 4 && item.lane !== laneRef.current).length;
        if (passed) {
          scoreRef.current += passed;
          setScore(scoreRef.current);
        }

        if (Math.random() < 0.65) {
          moved.push({
            lane: Math.floor(Math.random() * 5),
            y: 0,
            id: Math.random()
          });
        }

        return moved;
      });
    }, Math.max(170, 480 - scoreRef.current * 8));

    return () => clearInterval(timer);
  }, [running, score]);

  return (
    <GamePanel eyebrow="VISUAL REACTION TRAINING" title="Neuro Dodge" description="Avoid incoming obstacles. Survive as long as possible.">
      <GameStats items={[
        ["SCORE", score],
        ["STATUS", gameOver ? "CRASHED" : running ? "ACTIVE" : "READY"],
        ["SPEED", `${Math.min(10, 1 + Math.floor(score / 5))}/10`]
      ]} />
      <div className="dodge-board">
        {Array.from({ length: 5 }, (_, i) => (
          <div className="dodge-lane" key={i}>
            {obstacles.filter(o => o.lane === i).map(o => (
              <div key={o.id} className="dodge-obstacle" style={{ top: `${o.y * 16.66}%` }}>✕</div>
            ))}
            {lane === i && <div className="dodge-player">▲</div>}
          </div>
        ))}
      </div>
      {gameOver && <div className="success-message">Game over! Your score: {score}</div>}
      <div className="dodge-controls">
        <button className="outline-btn" disabled={!running} onClick={() => move(-1)}>← LEFT</button>
        <button className="primary-btn" onClick={start}>{running ? "RESTART" : "START GAME"}</button>
        <button className="outline-btn" disabled={!running} onClick={() => move(1)}>RIGHT →</button>
      </div>
      <GameHint text="Use ← → or A / D on your keyboard. You can also use the buttons." />
    </GamePanel>
  );
}

function GamePanel({ eyebrow, title, description, children }) {
  return (
    <div className="game-panel">
      <div className="game-top">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function GameStats({ items }) {
  return (
    <div className="game-stats">
      {items.map(([label, value]) => (
        <div key={label}>
          <small>{label}</small>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function GameHint({ text }) {
  return <p className="game-hint">{text}</p>;
}

export default function App() {
  const [active, setActive] = useState("home");

  const games = [
    { id: "memory", name: "Memory Matrix", icon: "🧠", description: "Train your memory", level: "MEMORY" },
    { id: "reaction", name: "Reaction Test", icon: "⚡", description: "Test your reflexes", level: "SPEED" },
    { id: "logic", name: "Logic Sequences", icon: "🔢", description: "Challenge your reasoning", level: "LOGIC" },
    { id: "dodge", name: "Neuro Dodge", icon: "🎮", description: "Dodge obstacles and train your reflexes", level: "FOCUS" }
  ];

  const currentGame = games.find(game => game.id === active);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); setActive("home"); }}>
          <span className="brand-icon">N</span>
          <span>NEURO<span className="brand-light">LAB</span><small>BRAIN PERFORMANCE</small></span>
        </a>
        <div className="side-label">MENU</div>
        <button className={`nav-item ${active === "home" ? "selected" : ""}`} onClick={() => setActive("home")}>⌂ <span>Dashboard</span></button>
        <div className="side-label">TRAIN YOUR BRAIN</div>
        {games.map(game => (
          <button key={game.id} className={`nav-item ${active === game.id ? "selected" : ""}`} onClick={() => setActive(game.id)}>
            <span>{game.icon}</span><span>{game.name}</span>
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          <span>All systems ready</span>
          <small>NEUROLAB · 1.0</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">COGNITIVE PERFORMANCE PLATFORM</span>
            <h1>{active === "home" ? "Train your mind." : currentGame?.name}</h1>
          </div>
          <div className="top-right"><span className="live-dot"></span> TRAINING MODE</div>
        </header>

        {active === "home" ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">WELCOME TO NEUROLAB</span>
                <h2>Make your mind<br />your <span>strongest asset.</span></h2>
                <p>Challenge your memory, sharpen your reflexes and develop your logical thinking through interactive brain games.</p>
                <button className="primary-btn" onClick={() => setActive("memory")}>Start training <span>→</span></button>
              </div>
              <div className="brain-art">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="brain-core">🧠</div>
                <div className="orbit-label label-one">FOCUS</div>
                <div className="orbit-label label-two">THINK</div>
                <div className="orbit-label label-three">REACT</div>
              </div>
            </section>

            <div className="section-heading">
              <div><span className="eyebrow">YOUR TRAINING ARENA</span><h2>Choose your challenge</h2></div>
              <span className="muted">4 GAMES AVAILABLE</span>
            </div>

            <section className="game-cards">
              {games.map((game, i) => (
                <button className="game-card" key={game.id} onClick={() => setActive(game.id)}>
                  <div className="card-top">
                    <span className="card-icon">{game.icon}</span>
                    <span className="card-number">0{i + 1}</span>
                  </div>
                  <span className="card-type">{game.level} TRAINING</span>
                  <h3>{game.name}</h3>
                  <p>{game.description}. Improve through practice and challenge yourself.</p>
                  <div className="card-bottom"><span>PLAY NOW</span><span>↗</span></div>
                </button>
              ))}
            </section>

            <section className="bottom-note">
              <span>✦</span>
              <div><strong>Consistency beats intensity.</strong><p>Short, regular training sessions can help you practise specific cognitive skills.</p></div>
            </section>
            <footer>NEUROLAB © 2026 <span>BUILT FOR CURIOUS MINDS</span></footer>
          </>
        ) : (
          <section className="game-view">
            <button className="back-btn" onClick={() => setActive("home")}>← Back to dashboard</button>
            {active === "memory" && <MemoryGame />}
            {active === "reaction" && <ReactionGame />}
            {active === "logic" && <LogicGame />}
            {active === "dodge" && <DodgeGame />}
            <footer>NEUROLAB © 2026 <span>BUILT FOR CURIOUS MINDS</span></footer>
          </section>
        )}
      </main>
    </div>
  );
}
