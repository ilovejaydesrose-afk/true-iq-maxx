
import React, { useState } from 'react';
import {
  Gamepad2, Home, Trophy, Users, Compass, MessageCircle,
  Search, Bell, Settings, Plus, Flame, Star, ChevronRight,
  Crown, Zap, Target, Menu, X, Play, Clock, TrendingUp
} from 'lucide-react';

const games = [
  { name: 'Fortnite', category: 'Battle Royale', players: '245K', rating: '4.9', color: '#7658ff', emoji: '🎯' },
  { name: 'Roblox', category: 'Sandbox', players: '182K', rating: '4.8', color: '#e64b58', emoji: '🎮' },
  { name: 'Minecraft', category: 'Survival', players: '126K', rating: '4.9', color: '#48a66a', emoji: '⛏️' },
  { name: 'Valorant', category: 'FPS', players: '98K', rating: '4.7', color: '#e85a68', emoji: '⚔️' },
  { name: 'Counter-Strike 2', category: 'FPS', players: '87K', rating: '4.8', color: '#d49b48', emoji: '💥' },
  { name: 'Rocket League', category: 'Sports', players: '64K', rating: '4.6', color: '#398edb', emoji: '🚀' }
];

const players = [
  { name: 'ShadowX', tag: 'Top 1 Global', score: '24,850', level: 99, avatar: '🌑' },
  { name: 'NovaPrime', tag: 'Legend', score: '23,420', level: 94, avatar: '⚡' },
  { name: 'VoidWalker', tag: 'Elite', score: '21,890', level: 91, avatar: '👾' },
  { name: 'PixelGhost', tag: 'Diamond', score: '20,450', level: 87, avatar: '👻' },
  { name: 'FrostByte', tag: 'Diamond', score: '19,780', level: 83, avatar: '❄️' }
];

export default function App() {
  const [page, setPage] = useState('Overview');
  const [search, setSearch] = useState('');
  const [menu, setMenu] = useState(false);

  const navigation = [
    { label: 'Overview', icon: Home },
    { label: 'Discover', icon: Compass },
    { label: 'Leaderboards', icon: Trophy },
    { label: 'Community', icon: Users },
    { label: 'Messages', icon: MessageCircle }
  ];

  const filteredGames = games.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menu ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><Gamepad2 size={23}/></div>
          <span>true-iq<span className="purple">-maxx</span></span>
          <button className="mobile-close" onClick={() => setMenu(false)}><X/></button>
        </div>

        <div className="side-label">MENU</div>
        <nav>
          {navigation.map(item => (
            <button key={item.label}
              className={`nav-item ${page === item.label ? 'active' : ''}`}
              onClick={() => {setPage(item.label); setMenu(false);}}>
              <item.icon size={19}/><span>{item.label}</span>
              {item.label === 'Messages' && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>

        <div className="side-label games-label">YOUR GAMES</div>
        {games.slice(0, 4).map(game => (
          <button className="game-nav" key={game.name} onClick={() => setPage(game.name)}>
            <span>{game.emoji}</span>{game.name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Crown size={20}/>
            <strong>Unlock your potential</strong>
            <p>Discover the premium gaming experience.</p>
            <button onClick={() => setPage('Premium')}>Explore Premium <ChevronRight size={15}/></button>
          </div>
          <div className="user-mini">
            <div className="avatar">👤</div>
            <div><strong>Guest Player</strong><small>Level 1 · Newcomer</small></div>
            <Settings size={17} className="settings-icon"/>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenu(true)}><Menu/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17}/>
              <input placeholder="Search games, players..." value={search} onChange={e => setSearch(e.target.value)}/>
              <kbd>⌘ K</kbd>
            </div>
            <button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button>
            <div className="top-avatar">👤</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot"/> YOUR GAMING UNIVERSE</div>
              <h1>{page === 'Overview' ? 'Level up your game.' : page}</h1>
              <p className="subtitle">Your games. Your community. Your legacy.</p>
            </div>
            <button className="primary-button" onClick={() => setPage('Discover')}><Plus size={18}/> Explore games</button>
          </div>

          {page === 'Overview' && <>
            <section className="hero-card">
              <div className="hero-content">
                <div className="hero-tag"><Flame size={14}/> THE NEXT LEVEL STARTS HERE</div>
                <h2>Play together.<br/><span>Rise above.</span></h2>
                <p>Connect with gamers, track your progress and compete for the top spot.</p>
                <button className="hero-button" onClick={() => setPage('Discover')}>Explore your universe <ChevronRight size={17}/></button>
              </div>
              <div className="hero-art">
                <div className="orb orb-one"/><div className="orb orb-two"/>
                <div className="hero-controller">🎮</div>
                <div className="floating-stat stat-one"><Trophy size={17}/> Top rankings</div>
                <div className="floating-stat stat-two"><Zap size={17}/> New challenges</div>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card"><div className="stat-top"><span>COMMUNITY PLAYERS</span><Users size={18}/></div><strong>128.4K</strong><small><TrendingUp size={13}/> Growing community</small></div>
              <div className="stat-card"><div className="stat-top"><span>GAMES DISCOVERED</span><Gamepad2 size={18}/></div><strong>2,450+</strong><small>Explore something new</small></div>
              <div className="stat-card"><div className="stat-top"><span>ACTIVE COMPETITIONS</span><Trophy size={18}/></div><strong>36</strong><small>Find your next challenge</small></div>
              <div className="stat-card"><div className="stat-top"><span>ACHIEVEMENTS</span><Star size={18}/></div><strong>850+</strong><small>Earn your recognition</small></div>
            </section>

            <div className="section-heading"><div><h2>Popular games</h2><p>Discover what everyone is playing</p></div><button onClick={() => setPage('Discover')}>View all <ChevronRight size={16}/></button></div>
            <section className="game-grid">
              {games.slice(0, 4).map((game, i) => <GameCard key={game.name} game={game} index={i} onClick={() => setPage(game.name)}/>)}
            </section>

            <div className="bottom-grid">
              <section className="panel">
                <div className="section-heading compact"><div><h2>Global leaderboard</h2><p>The community's best players</p></div><button onClick={() => setPage('Leaderboards')}>Full ranking <ChevronRight size={15}/></button></div>
                {players.slice(0, 4).map((player, i) => <div className="player-row" key={player.name}><span className={`rank rank-${i+1}`}>{i+1}</span><div className="player-avatar">{player.avatar}</div><div className="player-info"><strong>{player.name}</strong><small>{player.tag}</small></div><strong className="player-score">{player.score}</strong></div>)}
              </section>
              <section className="panel activity-panel">
                <div className="section-heading compact"><div><h2>Community activity</h2><p>What's happening right now</p></div></div>
                <div className="activity-item"><div className="activity-icon purple-bg">🏆</div><div><strong>New tournament announced</strong><p>Community Championship · Just now</p></div></div>
                <div className="activity-item"><div className="activity-icon blue-bg">🎮</div><div><strong>New games trending</strong><p>Discover the latest favorites · 5m ago</p></div></div>
                <div className="activity-item"><div className="activity-icon green-bg">👥</div><div><strong>Community growing</strong><p>New players joined today · 12m ago</p></div></div>
              </section>
            </div>
          </>}

          {page !== 'Overview' && <>
            <section className="panel page-panel">
              {page === 'Discover' ? <>
                <div className="section-heading"><div><h2>Discover games</h2><p>Find your next obsession.</p></div></div>
                <div className="game-grid">{filteredGames.map((game, i) => <GameCard key={game.name} game={game} index={i} onClick={() => setPage(game.name)}/>)}</div>
              </> : page === 'Leaderboards' ? <>
                <h2>Global Leaderboard</h2><p>Top community players (demo data)</p>
                {players.map((player, i) => <div className="player-row" key={player.name}><span className={`rank rank-${i+1}`}>{i+1}</span><div className="player-avatar">{player.avatar}</div><div className="player-info"><strong>{player.name}</strong><small>{player.tag} · Level {player.level}</small></div><strong className="player-score">{player.score}</strong></div>)}
              </> : page === 'Community' ? <><h2>Community</h2><p>Meet gamers, find teammates and build your crew.</p><div className="empty-state">👥<strong>Your community starts here.</strong><span>Community features are coming soon.</span></div></>
              : page === 'Messages' ? <><h2>Messages</h2><p>Stay connected with your gaming friends.</p><div className="empty-state">💬<strong>Your inbox is waiting.</strong><span>Messaging will be available when accounts are connected.</span></div></>
              : page === 'Premium' ? <><h2>Premium experience</h2><p>More ways to play, compete and connect.</p><div className="empty-state">👑<strong>Premium is coming soon.</strong><span>Stay tuned for exclusive features.</span></div></>
              : <><h2>{page}</h2><p>Game details and community hub.</p><div className="empty-state">🎮<strong>Game hub coming soon.</strong><span>Discover players and stats for {page}.</span></div></>}
            </section>
          </>}
          <footer>© 2026 true-iq-maxx <span>Built for gamers, by gamers.</span></footer>
        </div>
      </main>
    </div>
  );
}

function GameCard({ game, index, onClick }) {
  return <button className="game-card" onClick={onClick}>
    <div className="game-art" style={{'--game-color': game.color}}>
      <span className="game-emoji">{game.emoji}</span><span className="game-number">0{index+1}</span>
      <span className="game-play"><Play size={16} fill="currentColor"/></span>
    </div>
    <div className="game-details"><div><strong>{game.name}</strong><small>{game.category}</small></div><div className="game-rating"><Star size={13} fill="currentColor"/> {game.rating}</div></div>
    <div className="game-players"><span><i/> {game.players} players</span><ChevronRight size={15}/></div>
  </button>;
}
