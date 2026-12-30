
import React, { useEffect, useRef, useState } from "react";
import {
  Brain, Zap, Grid3X3, Target, Puzzle, Trophy, ArrowLeft,
  Play, RotateCcw, ChevronRight, Sparkles, Clock, Star,
  Activity, Gamepad2, Shield, Flame
} from "lucide-react";
import "./style.css";

const games = [
  {
    id: "memory",
    name: "Memory Matrix",
    category: "MEMORY",
    description: "Train your memory by matching hidden pairs.",
    icon: Grid3X3,
    color: "purple",
    difficulty: "Easy – Medium",
    duration: "2–5 min"
  },
  {
    id: "reaction",
    name: "Reaction Test",
    category: "REFLEXES",
    description: "Test how quickly your brain reacts to visual signals.",
    icon: Zap,
    color: "orange",
    difficulty: "Easy",
    duration: "1–2 min"
  },
  {
    id: "logic",
    name: "Logic Sequences",
    category: "LOGIC",
    description: "Discover patterns and solve challenging number sequences.",
    icon: Puzzle,
    color: "blue",
    difficulty: "Medium – Hard",
    duration: "3–5 min"
  },
  {
    id: "dodge",
    name: "Neuro Dodge",
    category: "FOCUS",
    description: "Avoid obstacles and test your concentration.",
    icon: Target,
    color: "green",
    difficulty: "Medium",
    duration: "Endless"
  }
];

function App() {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="nav-brand" onClick={() => setActiveGame(null)}>
          <div className="brand-icon"><Brain size={23} /></div>
          <span>NEURO<span className="brand-accent">LAB</span></span>
        </div>

        <nav className="nav-links">
          <button className={!activeGame ? "nav-link active" : "nav-link"} onClick={() => setActiveGame(null)}>Explore</button>
          <a className="nav-link" href="#games" onClick={() => setActiveGame(null)}>Games</a>
          <a className="nav-link" href="#about" onClick={() => setActiveGame(null)}>About</a>
        </nav>

        <div className="nav-status">
          <span className="status-dot" />
          BRAIN TRAINING
        </div>
      </header>

      {activeGame ? (
        <main className="game-page">
          <button className="back-button" onClick={() => setActiveGame(null)}>
            <ArrowLeft size={17} /> Back to games
          </button>

          {activeGame === "memory" && <MemoryGame />}
          {activeGame === "reaction" && <ReactionGame />}
          {activeGame === "logic" && <LogicGame />}
          {activeGame === "dodge" && <DodgeGame />}
        </main>
      ) : (
        <Home onPlay={setActiveGame} />
      )}

      <footer className="footer">
        <div className="footer-brand"><Brain size={18} /> NEUROLAB</div>
        <span>Train your mind. Challenge your limits.</span>
        <span>© 2026 NEUROLAB</span>
      </footer>
    </div>
  );
}

function Home({ onPlay }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />

        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={14} /> YOUR MIND IS YOUR GREATEST TOOL</div>
          <h1>Unlock your<br /><span>mental potential.</span></h1>
          <p className="hero-description">
            Challenge your brain with interactive games designed to train
            memory, reaction speed, logic and concentration.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => onPlay("memory")}>
              Start training <ChevronRight size={18} />
            </button>
            <a className="secondary-button" href="#games">Explore games</a>
          </div>
          <div className="hero-trust">
            <div className="trust-item"><Shield size={15} /> Free to play</div>
            <div className="trust-item"><Activity size={15} /> Four brain challenges</div>
            <div className="trust-item"><Flame size={15} /> Build your skills</div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="brain-glow" />
          <div className="brain-card">
            <div className="brain-card-top">
              <span>NEURAL ACTIVITY</span><span className="live-tag">● LIVE</span>
            </div>
            <div className="brain-art"><Brain size={112} strokeWidth={1.1} /></div>
            <div className="brain-wave">
              {[25, 42, 30, 65, 38, 78, 48, 90, 43, 62, 32, 70, 45, 85, 35, 57, 28, 72].map((h, i) =>
                <span key={i} style={{ height: `${h}%` }} />
              )}
            </div>
            <div className="brain-card-bottom">
              <span>FOCUS MODE</span><strong>ACTIVATED</strong>
            </div>
          </div>
          <div className="floating-chip chip-top"><Zap size={15} /> Reaction</div>
          <div className="floating-chip chip-bottom"><Puzzle size={15} /> Logic</div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="stat-block"><span className="stat-number">04</span><span className="stat-label">BRAIN GAMES</span></div>
        <div className="stat-block"><span className="stat-number">∞</span><span className="stat-label">WAYS TO IMPROVE</span></div>
        <div className="stat-block"><span className="stat-number">01</span><span className="stat-label">GOAL: YOUR BEST</span></div>
      </section>

      <section className="games-section" id="games">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> THE TRAINING PROGRAM</div>
            <h2>Choose your <span>challenge.</span></h2>
            <p>Four ways to put your mind to the test.</p>
          </div>
          <div className="section-count">01 — 04 <Grid3X3 size={17} /></div>
        </div>

        <div className="games-grid">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <button className={`game-card ${game.color}`} key={game.id} onClick={() => onPlay(game.id)}>
                <div className="game-card-top">
                  <div className="game-icon"><Icon size={24} /></div>
                  <span className="game-number">0{index + 1}</span>
                </div>
                <div className="game-category">{game.category}</div>
                <h3>{game.name}</h3>
                <p>{game.description}</p>
                <div className="game-card-meta">
                  <span>{game.difficulty}</span><span><Clock size={13} /> {game.duration}</span>
                </div>
                <div className="game-card-bottom">
                  <span>Play game</span><span className="card-arrow"><ChevronRight size={17} /></span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-icon"><Brain size={30} /></div>
        <div>
          <div className="eyebrow">THE NEUROLAB METHOD</div>
          <h2>Challenge yourself. <span>Every day.</span></h2>
          <p>Practice different mental skills through short, interactive challenges. Track your own progress and aim to beat your personal best.</p>
        </div>
      </section>
    </main>
  );
}

function GameHeader({ icon: Icon, category, title, description }) {
  return (
    <div className="game-heading">
      <div className="game-heading-icon"><Icon size={26} /></div>
      <div>
        <div className="eyebrow">{category}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

function GamePanel({ children }) {
  return <div className="game-panel">{children}</div>;
}

function GameStats({ items }) {
  return (
    <div className="game-stats">
      {items.map((item, i) => (
        <div className="game-stat" key={i}>
          <span>{item.label}</span><strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

function MemoryGame() {
  const symbols = ["🧠", "⚡", "🎯", "🔮", "💎", "🚀", "🌙", "🔥"];
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);

  const reset = () => {
    const shuffled = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setSelected([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(true);
    setLocked(false);
  };

  useEffect(() => {
    if (!started || matched.length === 16) return;
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [started, matched.length]);

  const choose = (index) => {
    if (!started || locked || selected.includes(index) || matched.includes(index)) return;
    if (selected.length === 0) {
      setSelected([index]);
      return;
    }

    const first = selected[0];
    setSelected([first, index]);
    setMoves(m => m + 1);
    setLocked(true);

    if (cards[first] === cards[index]) {
      setTimeout(() => {
        setMatched(prev => [...prev, first, index]);
        setSelected([]);
        setLocked(false);
      }, 450);
    } else {
      setTimeout(() => {
        setSelected([]);
        setLocked(false);
      }, 850);
    }
  };

  return (
    <>
      <GameHeader icon={Grid3X3} category="MEMORY TRAINING" title="Memory Matrix" description="Find all matching pairs. How well can you remember?" />
      <GameStats items={[{label:"MOVES",value:moves},{label:"MATCHED",value:`${matched.length / 2}/8`},{label:"TIME",value:`${seconds}s` }]} />
      <GamePanel>
        {!started ? (
          <div className="game-start">
            <div className="start-symbol">🧠</div>
            <h2>Ready to test your memory?</h2>
            <p>Memorize the cards and find all eight matching pairs.</p>
            <button className="primary-button" onClick={reset}><Play size={17} /> Start game</button>
          </div>
        ) : matched.length === 16 ? (
          <div className="game-start">
            <div className="start-symbol">🏆</div>
            <h2>Memory mastered!</h2>
            <p>You found every pair in {moves} moves and {seconds} seconds.</p>
            <button className="primary-button" onClick={reset}><RotateCcw size={17} /> Play again</button>
          </div>
        ) : (
          <div className="memory-grid">
            {cards.map((symbol, i) => (
              <button key={i} className={`memory-card ${selected.includes(i) || matched.includes(i) ? "revealed" : ""} ${matched.includes(i) ? "matched" : ""}`} onClick={() => choose(i)}>
                {selected.includes(i) || matched.includes(i) ? symbol : <span>✦</span>}
              </button>
            ))}
          </div>
        )}
      </GamePanel>
      <div className="game-tip"><Sparkles size={16} /> Tip: Try to remember the positions of cards you have already revealed.</div>
    </>
  );
}

function ReactionGame() {
  const [phase, setPhase] = useState("idle");
  const [reaction, setReaction] = useState(null);
  const [best, setBest] = useState(null);
  const startTime = useRef(0);
  const timeout = useRef(null);

  useEffect(() => () => clearTimeout(timeout.current), []);

  const start = () => {
    clearTimeout(timeout.current);
    setReaction(null);
    setPhase("waiting");
    timeout.current = setTimeout(() => {
      startTime.current = Date.now();
      setPhase("ready");
    }, 1800 + Math.random() * 3200);
  };

  const click = () => {
    if (phase === "waiting") {
      clearTimeout(timeout.current);
      setPhase("early");
    } else if (phase === "ready") {
      const result = Date.now() - startTime.current;
      setReaction(result);
      setBest(prev => prev === null ? result : Math.min(prev, result));
      setPhase("result");
    }
  };

  return (
    <>
      <GameHeader icon={Zap} category="REFLEX TRAINING" title="Reaction Test" description="Wait for the green signal. React as quickly as you can." />
      <GameStats items={[{label:"LAST RESULT",value:reaction === null ? "—" : `${reaction} ms`},{label:"PERSONAL BEST",value:best === null ? "—" : `${best} ms`},{label:"STATUS",value:phase === "ready" ? "GO!" : "READY"}]} />
      <GamePanel>
        <button className={`reaction-zone ${phase}`} onClick={click}>
          {phase === "idle" && <><Target size={48} /><strong>Ready?</strong><span>Press start to begin</span></>}
          {phase === "waiting" && <><Clock size={48} /><strong>Wait for green...</strong><span>Don't click too early!</span></>}
          {phase === "ready" && <><Zap size={55} /><strong>CLICK NOW!</strong><span>React as fast as possible</span></>}
          {phase === "early" && <><span className="reaction-emoji">✕</span><strong>Too early!</strong><span>Wait until the screen turns green.</span></>}
          {phase === "result" && <><Trophy size={48} /><strong>{reaction} ms</strong><span>{reaction < 200 ? "Incredible reflexes!" : reaction < 300 ? "Great reaction!" : "Keep practising!"}</span></>}
        </button>
        <div className="game-actions">
          <button className="primary-button" onClick={start}><Play size={17} /> {phase === "idle" ? "Start test" : "Try again"}</button>
        </div>
      </GamePanel>
      <div className="game-tip"><Sparkles size={16} /> Tip: Stay relaxed and keep your eyes on the signal.</div>
    </>
  );
}

const questions = [
  {q:"2, 4, 8, 16, ?", a:["24","30","32","36"], correct:2, explanation:"Each number is multiplied by 2."},
  {q:"3, 6, 11, 18, 27, ?", a:["36","38","40","42"], correct:1, explanation:"The differences are 3, 5, 7, 9 and then 11."},
  {q:"1, 1, 2, 3, 5, 8, ?", a:["11","12","13","15"], correct:2, explanation:"Each number is the sum of the previous two."},
  {q:"100, 90, 81, 73, 66, ?", a:["58","60","61","62"], correct:2, explanation:"Subtract 10, 9, 8, 7, then 6."},
  {q:"2, 6, 18, 54, ?", a:["108","126","162","216"], correct:2, explanation:"Each number is multiplied by 3."},
  {q:"1, 4, 9, 16, 25, ?", a:["30","32","36","49"], correct:2, explanation:"These are square numbers: 1², 2², 3² and so on."},
  {q:"5, 10, 8, 16, 14, 28, ?", a:["24","26","30","32"], correct:1, explanation:"Multiply by 2, then subtract 2."},
  {q:"81, 27, 9, 3, ?", a:["0","1","2","6"], correct:1, explanation:"Each number is divided by 3."}
];

function LogicGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState(null);
  const [finished, setFinished] = useState(false);

  const answer = (i) => {
    if (choice !== null) return;
    setChoice(i);
    if (i === questions[index].correct) setScore(s => s + 1);
  };

  const next = () => {
    if (index === questions.length - 1) setFinished(true);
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
    <>
      <GameHeader icon={Puzzle} category="LOGIC TRAINING" title="Logic Sequences" description="Find the hidden patterns and complete each sequence." />
      <GameStats items={[{label:"QUESTION",value:`${finished ? 8 : index + 1}/8`},{label:"CORRECT",value:score},{label:"PROGRESS",value:`${Math.round((finished ? 8 : index) / 8 * 100)}%`}]} />
      <GamePanel>
        {finished ? (
          <div className="game-start">
            <div className="start-symbol">🧩</div>
            <h2>Challenge complete!</h2>
            <p>You answered {score} out of 8 questions correctly.</p>
            <div className="result-score">{Math.round(score / 8 * 100)}%</div>
            <button className="primary-button" onClick={restart}><RotateCcw size={17} /> Try again</button>
          </div>
        ) : (
          <div className="logic-content">
            <div className="progress-track"><div style={{width:`${(index + 1) / 8 * 100}%`}} /></div>
            <div className="question-label">COMPLETE THE SEQUENCE</div>
            <h2 className="sequence">{questions[index].q.split(", ").map((n, i) => <span key={i} className={i === 0 ? "first-number" : ""}>{n}{i < 5 ? "," : ""} </span>)}<span className="question-mark">?</span></h2>
            <div className="answer-grid">
              {questions[index].a.map((a, i) => (
                <button key={i} className={`answer-option ${choice !== null && i === questions[index].correct ? "correct" : ""} ${choice === i && i !== questions[index].correct ? "incorrect" : ""}`} onClick={() => answer(i)}>{a}</button>
              ))}
            </div>
            {choice !== null && (
              <div className="answer-feedback">
                <strong>{choice === questions[index].correct ? "Correct!" : "Not quite!"}</strong>
                <p>{questions[index].explanation}</p>
                <button className="primary-button" onClick={next}>{index === 7 ? "See results" : "Next question"} <ChevronRight size={17} /></button>
              </div>
            )}
          </div>
        )}
      </GamePanel>
      <div className="game-tip"><Sparkles size={16} /> Tip: Look for multiplication, addition and alternating patterns.</div>
    </>
  );
}

function DodgeGame() {
  const [running, setRunning] = useState(false);
  const [lane, setLane] = useState(2);
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const laneRef = useRef(2);
  const obstacleRef = useRef([]);
  const scoreRef = useRef(0);

  const move = (direction) => {
    if (!running) return;
    const next = Math.max(0, Math.min(4, laneRef.current + direction));
    laneRef.current = next;
    setLane(next);
  };

  useEffect(() => {
    const keyHandler = (e) => {
      if (["ArrowLeft", "a", "A"].includes(e.key)) { e.preventDefault(); move(-1); }
      if (["ArrowRight", "d", "D"].includes(e.key)) { e.preventDefault(); move(1); }
    };
    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  });

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      let next = obstacleRef.current.map(o => ({...o, y:o.y + 5}));
      if (Math.random() < 0.12) next.push({id:Date.now(), lane:Math.floor(Math.random() * 5), y:0});
      if (next.some(o => o.y > 78 && o.y < 94 && o.lane === laneRef.current)) {
        setRunning(false);
        setGameOver(true);
      }
      next = next.filter(o => o.y < 105);
      obstacleRef.current = next;
      setObstacles(next);
      scoreRef.current += 1;
      setScore(Math.floor(scoreRef.current / 4));
    }, 100);
    return () => clearInterval(interval);
  }, [running]);

  const start = () => {
    laneRef.current = 2;
    obstacleRef.current = [];
    scoreRef.current = 0;
    setLane(2);
    setObstacles([]);
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  return (
    <>
      <GameHeader icon={Target} category="FOCUS TRAINING" title="Neuro Dodge" description="Avoid incoming obstacles. Stay focused for as long as possible." />
      <GameStats items={[{label:"SCORE",value:score},{label:"LANE",value:lane + 1},{label:"STATUS",value:running ? "ACTIVE" : gameOver ? "FINISHED" : "READY"}]} />
      <GamePanel>
        <div className="dodge-game">
          <div className="dodge-topline"><span>NEURAL ARENA</span><span>← → MOVE</span></div>
          <div className="dodge-track">
            {[0,1,2,3,4].map(i => <div className="dodge-lane" key={i} />)}
            {obstacles.map(o => <div key={o.id} className="obstacle" style={{left:`${o.lane * 20 + 10}%`,top:`${o.y}%`}} />)}
            <div className="player" style={{left:`${lane * 20 + 10}%`}}><Brain size={23} /></div>
            {!running && (
              <div className="dodge-overlay">
                <div className="start-symbol">{gameOver ? "💥" : "🎮"}</div>
                <h2>{gameOver ? "Game over!" : "Ready to dodge?"}</h2>
                <p>{gameOver ? `You scored ${score} points.` : "Use the arrow keys or buttons to move."}</p>
                <button className="primary-button" onClick={start}><Play size={17} /> {gameOver ? "Play again" : "Start game"}</button>
              </div>
            )}
          </div>
          <div className="dodge-controls">
            <button onClick={() => move(-1)} disabled={!running}>←</button>
            <span>MOVE</span>
            <button onClick={() => move(1)} disabled={!running}>→</button>
          </div>
        </div>
      </GamePanel>
      <div className="game-tip"><Sparkles size={16} /> Tip: Keep your eyes ahead and move early to avoid obstacles.</div>
    </>
  );
}

export default App;
