'use client';

import { useEffect, useMemo, useState } from 'react';

const games = [
  { id: 'symbols', name: 'Symbol Match', tag: 'Puzzle', icon: '✦', desc: 'Temukan pasangan simbol secepat mungkin.' },
  { id: 'sequence', name: 'Color Sequence', tag: 'Memory', icon: '◉', desc: 'Ingat dan ulangi urutan warna.' },
  { id: 'twentyone', name: 'Twenty-One Math', tag: 'Math', icon: '21', desc: 'Dekati angka 21 dengan kartu matematika.' },
  { id: 'cards', name: 'Card Memory', tag: 'Memory', icon: '♠', desc: 'Cocokkan semua kartu yang tersembunyi.' },
  { id: 'dice', name: 'Dice Logic', tag: 'Logic', icon: '⚄', desc: 'Pecahkan tantangan jumlah dadu.' },
  { id: 'reaction', name: 'Reaction Rush', tag: 'Reflex', icon: '⚡', desc: 'Uji kecepatan reaksimu.' },
];

function loadScores() {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem('nova-scores') || '[]'); } catch { return []; }
}

export default function Home() {
  const [active, setActive] = useState(null);
  const [nickname, setNickname] = useState('Player');
  const [scores, setScores] = useState([]);
  const [notice, setNotice] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    setScores(loadScores());
    const saved = localStorage.getItem('nova-nickname');
    if (saved) setNickname(saved);
    fetch('/api/scores').then(r => r.ok ? r.json() : null).then(d => {
      if (d?.scores) setLeaderboard(d.scores);
    }).catch(() => {});
  }, []);

  const total = scores.reduce((a, b) => a + b.points, 0);
  const best = scores.reduce((a, b) => Math.max(a, b.points), 0);

  function saveScore(game, points) {
    const entry = { game, points, date: new Date().toISOString() };
    const next = [entry, ...loadScores()].slice(0, 40);
    localStorage.setItem('nova-scores', JSON.stringify(next));
    setScores(next);
    fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname, game, points }),
    }).catch(() => {});
    setNotice(`Skor ${points} berhasil dicatat!`);
    setTimeout(() => setNotice(''), 2600);
  }

  function updateNickname(value) {
    setNickname(value.slice(0, 18));
    localStorage.setItem('nova-nickname', value.slice(0, 18));
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">N</span><span>NOVA<span className="gold"> ARCADE</span><small>VIRTUAL GAMING LOUNGE</small></span></a>
        <nav><a href="#games">Games</a><a href="#leaderboard">Leaderboard</a><a href="#about">About</a></nav>
        <div className="profile"><span className="avatar">✦</span><span>{nickname || 'Player'}</span></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> YOUR SKILL. YOUR SCORE. YOUR PLAYGROUND.</div>
          <h1>ENTER THE<br/><em>NOVA</em> ARCADE.</h1>
          <p>Jelajahi mini-game, asah kemampuan, kumpulkan skor, dan tantang rekor terbaikmu. Semua gratis untuk dimainkan.</p>
          <a className="primary-btn" href="#games">EXPLORE GAMES <span>↗</span></a>
          <div className="hero-note">✧ No deposits · No betting · Just games</div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="gem">✦</div><div className="gem-shadow"></div>
          <div className="floating f-one">✧ <b>PLAY</b></div><div className="floating f-two">SCORE <b>UP</b></div>
          <div className="hero-art-caption">THE NEXT LEVEL<br/><b>STARTS HERE</b></div>
        </div>
      </section>

      <section className="stats">
        <div><span className="stat-icon">◈</span><div><strong>{total.toLocaleString('id-ID')}</strong><small>TOTAL SCORE</small></div></div>
        <div><span className="stat-icon">♛</span><div><strong>{best.toLocaleString('id-ID')}</strong><small>PERSONAL BEST</small></div></div>
        <div><span className="stat-icon">▦</span><div><strong>{scores.length}</strong><small>GAMES PLAYED</small></div></div>
        <div className="stats-note">POINTS ARE SCORES ONLY<br/><b>NOT MONEY OR PRIZES</b></div>
      </section>

      <section className="section" id="games">
        <div className="section-head"><div><div className="eyebrow">CHOOSE YOUR CHALLENGE</div><h2>Featured <em>Games</em></h2></div><span className="section-count">06 EXPERIENCES</span></div>
        <div className="game-grid">
          {games.map((g, i) => <button className={`game-card card-${i}`} key={g.id} onClick={() => setActive(g)}>
            <div className="game-top"><span className="game-tag">{g.tag}</span><span className="arrow">↗</span></div>
            <div className="game-icon">{g.icon}</div><h3>{g.name}</h3><p>{g.desc}</p><div className="play-link">PLAY NOW <span>→</span></div>
          </button>)}
        </div>
      </section>

      <section className="lower-grid">
        <div className="panel" id="leaderboard">
          <div className="section-head compact"><div><div className="eyebrow">TOP PLAYERS</div><h2>Hall of <em>Fame</em></h2></div><span className="trophy">♛</span></div>
          {leaderboard.length ? leaderboard.slice(0,5).map((p,i) => <div className="rank-row" key={i}><span className="rank">{String(i+1).padStart(2,'0')}</span><b>{p.nickname}</b><span>{p.points} pts</span></div>) : <div className="empty">Leaderboard online akan muncul setelah skor pertama tersimpan.</div>}
          <p className="muted tiny">Peringkat online memerlukan konfigurasi Supabase. Skor lokal tetap tersimpan di perangkat ini.</p>
        </div>
        <div className="panel profile-panel">
          <div className="eyebrow">PLAYER SETTINGS</div><h2>Your <em>Profile</em></h2>
          <label htmlFor="nickname">NICKNAME</label><input id="nickname" value={nickname} onChange={e => updateNickname(e.target.value)} maxLength={18} placeholder="Masukkan nickname"/>
          <p className="muted">Nickname akan digunakan pada leaderboard jika koneksi database sudah diatur.</p>
          <div className="profile-badge">✦ ARCADE PLAYER</div>
        </div>
      </section>

      <section className="about" id="about"><span>✧</span><div><h2>Play for the <em>experience.</em></h2><p>NOVA ARCADE adalah ruang bermain virtual berbasis keterampilan. Tidak ada taruhan, pembelian koin, deposit, penarikan, atau hadiah bernilai uang.</p></div></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">N</span><span>NOVA<span className="gold"> ARCADE</span><small>VIRTUAL GAMING LOUNGE</small></span></a><span>© 2026 NOVA ARCADE · PLAY FAIR, HAVE FUN.</span></footer>

      {notice && <div className="toast">{notice}</div>}
      {active && <GameModal game={active} onClose={() => setActive(null)} onScore={saveScore}/>}
    </main>
  );
}

function GameModal({ game, onClose, onScore }) {
  const [result, setResult] = useState(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(0);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [sequence, setSequence] = useState([]);
  const [answer, setAnswer] = useState([]);
  const [reactionReady, setReactionReady] = useState(false);
  const [reactionStart, setReactionStart] = useState(0);

  function finish(points) {
    setResult(points);
    onScore(game.id, points);
  }
  function start() {
    setStarted(true); setResult(null); setCount(0); setFlipped([]); setMatched([]); setAnswer([]);
    if (game.id === 'cards') setCards(['✦','◈','☼','♢','✿','☾','✦','◈','☼','♢','✿','☾'].sort(() => Math.random()-.5));
    if (game.id === 'dice') setTarget(5 + Math.floor(Math.random()*8));
    if (game.id === 'sequence') {
      const seq = Array.from({length:4}, () => Math.floor(Math.random()*4));
      setSequence(seq);
    }
    if (game.id === 'reaction') {
      setReactionReady(false);
      setTimeout(() => { setReactionReady(true); setReactionStart(Date.now()); }, 1400 + Math.random()*2200);
    }
  }
  function pickCard(i) {
    if (flipped.includes(i) || matched.includes(i) || flipped.length >= 2) return;
    const next = [...flipped, i]; setFlipped(next);
    if (next.length === 2) {
      if (cards[next[0]] === cards[next[1]]) {
        const m = [...matched, ...next]; setMatched(m); setFlipped([]);
        if (m.length === cards.length) finish(Math.max(10, 120 - count*3));
      } else setTimeout(() => setFlipped([]), 650);
      setCount(c => c+1);
    }
  }
  const title = game.name;
  return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e => e.stopPropagation()}>
    <button className="close" onClick={onClose}>×</button><div className="eyebrow">NOVA ARCADE / GAME ROOM</div><h2>{title}</h2><p className="muted">{game.desc}</p>
    {!started ? <div className="game-intro"><div className="big-symbol">{game.icon}</div><p>Siap menguji kemampuanmu? Selesaikan tantangan untuk mendapatkan skor.</p><button className="primary-btn" onClick={start}>START CHALLENGE →</button></div> :
      <div className="game-area">
        {game.id === 'symbols' && <SymbolGame finish={finish}/>}
        {game.id === 'sequence' && <div><p>Hafalkan urutan ini, lalu pilih warna yang sama.</p><div className="sequence-display">{sequence.map((n,i)=><span key={i}>{['🔴','🔵','🟡','🟢'][n]}</span>)}</div><div className="color-buttons">{['🔴','🔵','🟡','🟢'].map((c,i)=><button key={c} onClick={()=>{const a=[...answer,i];setAnswer(a);if(a.length===sequence.length)finish(a.every((v,j)=>v===sequence[j])?100:20);}}>{c}</button>)}</div><small>{answer.length}/{sequence.length} pilihan</small></div>}
        {game.id === 'twentyone' && <MathGame finish={finish}/>}
        {game.id === 'cards' && <div><p>Cocokkan seluruh pasangan kartu. Setiap percobaan dihitung.</p><div className="memory-grid">{cards.map((c,i)=><button key={i} className={flipped.includes(i)||matched.includes(i)?'revealed':''} onClick={()=>pickCard(i)}>{flipped.includes(i)||matched.includes(i)?c:'?'}</button>)}</div><small>Pasangan ditemukan: {matched.length/2}/6</small></div>}
        {game.id === 'dice' && <DiceGame target={target} finish={finish}/>}
        {game.id === 'reaction' && <div className="reaction-box"><p>{!reactionReady?'Tunggu sampai tombol berubah hijau...':'SEKARANG! KLIK SECEPATNYA!'}</p><button className={reactionReady?'go':''} onClick={()=>{if(reactionReady)finish(Math.max(1,Math.round(1000/(Date.now()-reactionStart)*100)));}} disabled={!reactionReady}>{reactionReady?'CLICK!':'WAIT...'}</button></div>}
      </div>}
    {result !== null && <div className="result"><div className="eyebrow">CHALLENGE COMPLETE</div><strong>{result} <small>POINTS</small></strong><p>Skor tersimpan sebagai catatan permainan, bukan saldo uang.</p><button className="primary-btn" onClick={start}>PLAY AGAIN ↻</button></div>}
    <div className="modal-foot">✧ FREE PLAY · NO BETTING · SCORE ONLY</div>
  </div></div>;
}

function SymbolGame({ finish }) {
  const [items] = useState(() => Array.from({length:12},()=>Math.floor(Math.random()*6)));
  const [selected,setSelected] = useState([]);
  const [done,setDone] = useState([]);
  return <div><p>Pilih dua simbol yang sama. Temukan sebanyak mungkin pasangan.</p><div className="symbol-grid">{items.map((v,i)=><button key={i} disabled={done.includes(i)} className={selected.includes(i)?'revealed':''} onClick={()=>{
    if(selected.includes(i)||selected.length===2)return;
    const next=[...selected,i];setSelected(next);
    if(next.length===2){if(items[next[0]]===items[next[1]]){const d=[...done,...next];setDone(d);if(d.length===items.length)finish(100);}setTimeout(()=>setSelected([]),500);}
  }}>{selected.includes(i)||done.includes(i)?['✦','◈','☼','♢','✿','☾'][v]:'?'}</button>)}</div><small>Pasangan: {done.length/2}/6</small></div>;
}
function MathGame({ finish }) {
  const [nums,setNums] = useState([4,7,10]);
  const [answer,setAnswer] = useState('');
  return <div><p>Jumlahkan ketiga angka untuk menemukan hasil yang tepat.</p><div className="math-numbers">{nums.join('  ·  ')}</div><div className="math-controls"><input value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Masukkan hasil hitung"/><button className="primary-btn" onClick={()=>finish(Number(answer)===21?100:25)}>CHECK</button></div><small>Masukkan hasil penjumlahan ketiga angka.</small></div>;
}
function DiceGame({ target, finish }) {
  const [rolls,setRolls] = useState([]);
  return <div><p>Capai jumlah target dengan memilih nilai dadu. Ini latihan berhitung, bukan taruhan.</p><div className="target">TARGET <b>{target}</b></div><div className="dice-buttons">{[1,2,3,4,5,6].map(n=><button key={n} onClick={()=>{const a=[...rolls,n];setRolls(a);if(a.reduce((x,y)=>x+y,0)>=target)finish(a.reduce((x,y)=>x+y,0)===target?100:40);}}>{n}</button>)}</div><p>Total pilihan: {rolls.reduce((a,b)=>a+b,0)}</p><button className="text-btn" onClick={()=>setRolls([])}>RESET</button></div>;
}
