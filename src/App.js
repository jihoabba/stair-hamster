import { useState, useEffect } from 'react';
import './App.css';

// Stage 1: 볼살 햄찌 — 볼 빵빵, 졸린 눈, 씨앗 쥐고 앉아있음
const SvgStage1 = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="char-svg">
    {/* 귀 */}
    <ellipse cx="27" cy="18" rx="8" ry="7" strokeWidth="2"/>
    <path d="M24 19 Q27 15 30 19" strokeWidth="1"/>
    <ellipse cx="53" cy="18" rx="8" ry="7" strokeWidth="2"/>
    <path d="M50 19 Q53 15 56 19" strokeWidth="1"/>
    {/* 머리 */}
    <circle cx="40" cy="35" r="19" strokeWidth="2.5"/>
    {/* 빵빵한 볼 (씨앗 가득) */}
    <ellipse cx="18" cy="40" rx="13" ry="10" strokeWidth="2"/>
    <ellipse cx="62" cy="40" rx="13" ry="10" strokeWidth="2"/>
    {/* 졸린 눈 */}
    <path d="M32 32 Q35 29 38 32" strokeWidth="2"/>
    <path d="M42 32 Q45 29 48 32" strokeWidth="2"/>
    {/* 코 */}
    <ellipse cx="40" cy="40" rx="2.5" ry="2" fill="currentColor" stroke="none"/>
    {/* 흐뭇한 입 */}
    <path d="M37 44 Q40 48 43 44" strokeWidth="1.5"/>
    {/* 몸통 */}
    <ellipse cx="40" cy="75" rx="20" ry="18" strokeWidth="2.5"/>
    {/* 왼쪽 앞발 */}
    <path d="M20 67 Q12 74 16 83" strokeWidth="2"/>
    <ellipse cx="15" cy="84" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 오른쪽 앞발 */}
    <path d="M60 67 Q68 74 64 83" strokeWidth="2"/>
    <ellipse cx="65" cy="84" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 무릎 위 씨앗 */}
    <ellipse cx="40" cy="78" rx="8" ry="5" strokeWidth="1.5"/>
    <path d="M37 76 Q40 73 43 76" strokeWidth="1"/>
    {/* 뒷발 */}
    <ellipse cx="29" cy="92" rx="9" ry="4" strokeWidth="2"/>
    <ellipse cx="51" cy="92" rx="9" ry="4" strokeWidth="2"/>
  </svg>
);

// Stage 2: 굴러보는 햄찌 — 쳇바퀴 앞에서 멈칫, 한 발 들고 고민 중
const SvgStage2 = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="char-svg">
    {/* 쳇바퀴 (U자 아치) */}
    <path d="M6 94 Q6 48 40 44 Q74 48 74 94" strokeWidth="2"/>
    <line x1="6" y1="94" x2="74" y2="94" strokeWidth="2"/>
    {/* 바퀴살 */}
    <line x1="40" y1="44" x2="40" y2="94" strokeWidth="1"/>
    <line x1="22" y1="50" x2="58" y2="88" strokeWidth="1"/>
    <line x1="58" y1="50" x2="22" y2="88" strokeWidth="1"/>
    {/* 귀 */}
    <ellipse cx="28" cy="20" rx="7" ry="6" strokeWidth="2"/>
    <path d="M25 21 Q28 17 31 21" strokeWidth="1"/>
    <ellipse cx="52" cy="20" rx="7" ry="6" strokeWidth="2"/>
    <path d="M49 21 Q52 17 55 21" strokeWidth="1"/>
    {/* 머리 */}
    <circle cx="40" cy="36" r="17" strokeWidth="2.5"/>
    {/* 볼 */}
    <ellipse cx="22" cy="41" rx="10" ry="8" strokeWidth="2"/>
    <ellipse cx="58" cy="41" rx="10" ry="8" strokeWidth="2"/>
    {/* 눈 (한쪽 눈썹 올라감) */}
    <circle cx="36" cy="33" r="2" fill="currentColor" stroke="none"/>
    <circle cx="44" cy="33" r="2" fill="currentColor" stroke="none"/>
    <path d="M33 29 Q36 27 39 29" strokeWidth="1.5"/>
    {/* 코 */}
    <ellipse cx="40" cy="39" rx="2" ry="1.5" fill="currentColor" stroke="none"/>
    {/* 고민 중인 입 */}
    <path d="M37 43 L43 43" strokeWidth="1.5"/>
    {/* 몸통 */}
    <ellipse cx="40" cy="73" rx="16" ry="15" strokeWidth="2.5"/>
    {/* 왼쪽 발 번쩍 (의문) */}
    <path d="M24 65 Q14 57 12 46" strokeWidth="2"/>
    <ellipse cx="12" cy="44" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 오른쪽 발 (땅) */}
    <path d="M56 65 Q64 71 62 80" strokeWidth="2"/>
    <ellipse cx="62" cy="81" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 뒷발 */}
    <ellipse cx="30" cy="87" rx="8" ry="4" strokeWidth="2"/>
    <ellipse cx="50" cy="87" rx="8" ry="4" strokeWidth="2"/>
  </svg>
);

// Stage 3: 달리는 햄찌 — 쳇바퀴 안에서 전력질주, 땀방울
const SvgStage3 = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="char-svg">
    {/* 쳇바퀴 원 */}
    <circle cx="40" cy="72" r="25" strokeWidth="2"/>
    {/* 바퀴살 */}
    <line x1="40" y1="47" x2="40" y2="97" strokeWidth="1"/>
    <line x1="15" y1="72" x2="65" y2="72" strokeWidth="1"/>
    <line x1="22" y1="54" x2="58" y2="90" strokeWidth="1"/>
    <line x1="58" y1="54" x2="22" y2="90" strokeWidth="1"/>
    {/* 귀 */}
    <ellipse cx="29" cy="18" rx="7" ry="6" strokeWidth="2"/>
    <path d="M26 19 Q29 16 32 19" strokeWidth="1"/>
    <ellipse cx="51" cy="18" rx="7" ry="6" strokeWidth="2"/>
    <path d="M48 19 Q51 16 54 19" strokeWidth="1"/>
    {/* 머리 */}
    <circle cx="40" cy="34" r="16" strokeWidth="2.5"/>
    {/* 볼 */}
    <ellipse cx="23" cy="39" rx="9" ry="7" strokeWidth="2"/>
    <ellipse cx="57" cy="39" rx="9" ry="7" strokeWidth="2"/>
    {/* 부릅뜬 눈 + 찡그린 눈썹 */}
    <path d="M31 29 L35 27" strokeWidth="2"/>
    <path d="M45 27 L49 29" strokeWidth="2"/>
    <circle cx="35" cy="32" r="2.5" fill="currentColor" stroke="none"/>
    <circle cx="45" cy="32" r="2.5" fill="currentColor" stroke="none"/>
    {/* 코 */}
    <ellipse cx="40" cy="38" rx="2" ry="1.5" fill="currentColor" stroke="none"/>
    {/* 헉헉 열린 입 */}
    <path d="M36 41 Q40 46 44 41" strokeWidth="1.5"/>
    <line x1="38" y1="42" x2="42" y2="42" strokeWidth="1"/>
    {/* 몸통 */}
    <ellipse cx="40" cy="72" rx="14" ry="13" strokeWidth="2.5"/>
    {/* 앞발 앞으로 */}
    <path d="M26 64 Q18 57 16 47" strokeWidth="2"/>
    <ellipse cx="16" cy="45" rx="4" ry="3" strokeWidth="1.5"/>
    {/* 뒷발 뒤로 */}
    <path d="M54 64 Q62 70 62 80" strokeWidth="2"/>
    <ellipse cx="62" cy="81" rx="4" ry="3" strokeWidth="1.5"/>
    {/* 달리는 발 */}
    <path d="M30 83 Q25 88 33 90" strokeWidth="2"/>
    <path d="M50 80 Q55 83 51 89" strokeWidth="2"/>
    {/* 속도선 */}
    <line x1="3" y1="50" x2="12" y2="50" strokeWidth="1.5"/>
    <line x1="1" y1="57" x2="10" y2="57" strokeWidth="1"/>
    <line x1="3" y1="64" x2="12" y2="64" strokeWidth="1.5"/>
    {/* 땀방울 */}
    <path d="M58 18 Q60 14 62 18 Q62 22 60 22 Q58 22 58 18" strokeWidth="1.5"/>
  </svg>
);

// Stage 4: 근육 햄찌 — 머리띠, 불끈 양팔, 자신만만
const SvgStage4 = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="char-svg">
    {/* 귀 */}
    <ellipse cx="27" cy="19" rx="7" ry="6" strokeWidth="2"/>
    <path d="M24 20 Q27 17 30 20" strokeWidth="1"/>
    <ellipse cx="53" cy="19" rx="7" ry="6" strokeWidth="2"/>
    <path d="M50 20 Q53 17 56 20" strokeWidth="1"/>
    {/* 머리 */}
    <circle cx="40" cy="35" r="17" strokeWidth="2.5"/>
    {/* 머리띠 */}
    <path d="M23 29 Q40 24 57 29" strokeWidth="3"/>
    {/* 볼 (조금 슬림해짐) */}
    <ellipse cx="22" cy="40" rx="9" ry="7" strokeWidth="2"/>
    <ellipse cx="58" cy="40" rx="9" ry="7" strokeWidth="2"/>
    {/* 강렬한 눈썹 + 눈 */}
    <path d="M31 31 L35 29" strokeWidth="2"/>
    <circle cx="35" cy="33" r="2" fill="currentColor" stroke="none"/>
    <path d="M45 29 L49 31" strokeWidth="2"/>
    <circle cx="45" cy="33" r="2" fill="currentColor" stroke="none"/>
    {/* 코 */}
    <ellipse cx="40" cy="39" rx="2" ry="1.5" fill="currentColor" stroke="none"/>
    {/* 굳게 다문 입 */}
    <line x1="37" y1="43" x2="43" y2="43" strokeWidth="1.5"/>
    {/* 몸통 (넓고 당당) */}
    <ellipse cx="40" cy="73" rx="21" ry="18" strokeWidth="2.5"/>
    {/* 왼팔 들어올리기 */}
    <path d="M19 63 Q8 55 10 43" strokeWidth="2.5"/>
    {/* 왼팔 근육 혹 */}
    <path d="M10 49 Q5 45 11 42 Q18 40 16 47 Q14 52 10 49" strokeWidth="2"/>
    <ellipse cx="10" cy="41" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 오른팔 들어올리기 */}
    <path d="M61 63 Q72 55 70 43" strokeWidth="2.5"/>
    {/* 오른팔 근육 혹 */}
    <path d="M70 49 Q75 45 69 42 Q62 40 64 47 Q66 52 70 49" strokeWidth="2"/>
    <ellipse cx="70" cy="41" rx="5" ry="3" strokeWidth="1.5"/>
    {/* 땀방울 */}
    <path d="M60 16 Q62 12 64 16 Q64 20 62 20 Q60 20 60 16" strokeWidth="1.5"/>
    {/* 넓은 뒷발 */}
    <ellipse cx="28" cy="90" rx="10" ry="5" strokeWidth="2"/>
    <ellipse cx="52" cy="90" rx="10" ry="5" strokeWidth="2"/>
  </svg>
);

// Stage 5: 전설의 햄찌 — 왕관, 망토, 홀, 부서진 쳇바퀴
const SvgStage5 = () => (
  <svg viewBox="0 0 80 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="char-svg">
    {/* 망토 */}
    <path d="M24 50 Q8 68 10 92 Q18 96 24 92" strokeWidth="1.5"/>
    <path d="M56 50 Q72 68 70 92 Q62 96 56 92" strokeWidth="1.5"/>
    {/* 부서진 쳇바퀴 조각 */}
    <path d="M4 74 Q8 68 14 74" strokeWidth="1.5"/>
    <line x1="6" y1="80" x2="14" y2="76" strokeWidth="1.5"/>
    <path d="M66 74 Q72 68 76 74" strokeWidth="1.5"/>
    {/* 왕관 */}
    <path d="M26 20 L26 12 L32 16 L40 8 L48 16 L54 12 L54 20" strokeWidth="2.5"/>
    <line x1="24" y1="20" x2="56" y2="20" strokeWidth="2.5"/>
    {/* 왕관 보석 */}
    <circle cx="32" cy="15" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="40" cy="11" r="2" fill="currentColor" stroke="none"/>
    <circle cx="48" cy="15" r="1.5" fill="currentColor" stroke="none"/>
    {/* 귀 */}
    <ellipse cx="27" cy="24" rx="7" ry="6" strokeWidth="2"/>
    <path d="M24 25 Q27 22 30 25" strokeWidth="1"/>
    <ellipse cx="53" cy="24" rx="7" ry="6" strokeWidth="2"/>
    <path d="M50 25 Q53 22 56 25" strokeWidth="1"/>
    {/* 머리 */}
    <circle cx="40" cy="39" r="17" strokeWidth="2.5"/>
    {/* 볼 */}
    <ellipse cx="22" cy="44" rx="10" ry="8" strokeWidth="2"/>
    <ellipse cx="58" cy="44" rx="10" ry="8" strokeWidth="2"/>
    {/* 행복한 눈 (초승달) */}
    <path d="M32 37 Q35 34 38 37" strokeWidth="2"/>
    <path d="M42 37 Q45 34 48 37" strokeWidth="2"/>
    {/* 코 */}
    <ellipse cx="40" cy="43" rx="2" ry="1.5" fill="currentColor" stroke="none"/>
    {/* 큰 미소 */}
    <path d="M35 47 Q40 53 45 47" strokeWidth="2"/>
    {/* 몸통 */}
    <ellipse cx="40" cy="75" rx="18" ry="16" strokeWidth="2.5"/>
    {/* 왼발 번쩍 (만세) */}
    <path d="M22 65 Q12 57 10 45" strokeWidth="2.5"/>
    <ellipse cx="10" cy="43" rx="5" ry="4" strokeWidth="1.5"/>
    {/* 오른손 홀 */}
    <path d="M58 65 Q66 59 68 45" strokeWidth="2.5"/>
    {/* 홀 */}
    <line x1="68" y1="10" x2="68" y2="47" strokeWidth="2.5"/>
    <circle cx="68" cy="10" r="5" strokeWidth="2"/>
    {/* 반짝이 */}
    <path d="M4 30 L6 26 L8 30 L6 34 Z" strokeWidth="1"/>
    <path d="M70 40 L72 36 L74 40 L72 44 Z" strokeWidth="1"/>
    <path d="M5 54 L7 51 L9 54 L7 57 Z" strokeWidth="1"/>
    {/* 뒷발 */}
    <ellipse cx="30" cy="90" rx="9" ry="4" strokeWidth="2"/>
    <ellipse cx="50" cy="90" rx="9" ry="4" strokeWidth="2"/>
  </svg>
);

const STAGES = [
  {
    minStairs: 0,
    title: '볼살 햄찌',
    subtitle: '쳇바퀴는 장식이야',
    stageLabel: 'STAGE 1',
    luTitle: '쳇바퀴 앞에 섰다!',
    luDesc: '드디어 쳇바퀴 앞에 섰다',
    Svg: SvgStage1
  },
  {
    minStairs: 100,
    title: '굴러보는 햄찌',
    subtitle: '일단 굴러봄',
    stageLabel: 'STAGE 2',
    luTitle: '일단 굴러봄!',
    luDesc: '볼이 오른쪽으로 굴러감',
    Svg: SvgStage2
  },
  {
    minStairs: 300,
    title: '달리는 햄찌',
    subtitle: '쳇바퀴 속도 올림',
    stageLabel: 'STAGE 3',
    luTitle: '속도가 붙었다!',
    luDesc: '쳇바퀴가 점점 빨라진다',
    Svg: SvgStage3
  },
  {
    minStairs: 700,
    title: '근육 햄찌',
    subtitle: '멈출 수가 없어',
    stageLabel: 'STAGE 4',
    luTitle: '근육이 생겼다!',
    luDesc: '배가 쏙 들어갔다',
    Svg: SvgStage4
  },
  {
    minStairs: 1500,
    title: '전설의 햄찌',
    subtitle: '쳇바퀴를 부숨',
    stageLabel: 'FINAL',
    luTitle: '전설 달성!!',
    luDesc: '쳇바퀴를 때려부숨!',
    Svg: SvgStage5
  }
];

const MILESTONES = [
  { name: '우리 집 5층', stairs: 60, icon: '🏠' },
  { name: '경복궁 근정전', stairs: 63, icon: '🏯' },
  { name: '에펠탑', stairs: 1665, icon: '🗼' },
  { name: '남산타워', stairs: 1860, icon: '📡' },
  { name: '롯데월드타워', stairs: 2917, icon: '🏙️' },
  { name: '에베레스트 BC', stairs: 18000, icon: '🏔️' },
];

function getCurrentStage(stairs) {
  for (let i = STAGES.length - 1; i >= 0; i--) {
    if (stairs >= STAGES[i].minStairs) return STAGES[i];
  }
  return STAGES[0];
}

const FINAL_MAX = 3000;

function getNextThreshold(stairs) {
  for (let i = 0; i < STAGES.length; i++) {
    if (stairs < STAGES[i].minStairs) return STAGES[i].minStairs;
  }
  return FINAL_MAX;
}

function calcLevel(stairs) {
  if (stairs < 100)  return Math.max(1, Math.floor(stairs / 20) + 1);   // LV 1-5
  if (stairs < 300)  return Math.floor(6  + (stairs - 100)  / 20);       // LV 6-15
  if (stairs < 700)  return Math.floor(16 + (stairs - 300)  / 40);       // LV 16-25
  if (stairs < 1500) return Math.floor(26 + (stairs - 700)  / 80);       // LV 26-35
  if (stairs < 3000) return Math.floor(36 + (stairs - 1500) / 150);      // LV 36-45
  return 50;
}

function App() {
  const [totalStairs, setTotalStairs] = useState(0);
  const [streak, setStreak] = useState(0);
  const [weekLog, setWeekLog] = useState([false,false,false,false,false,false,false]);
  const [lastLogDate, setLastLogDate] = useState(null);
  const [input, setInput] = useState('');
  const [toast, setToast] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [levelUpStage, setLevelUpStage] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('stairHeroV2');
    if (saved) {
      const s = JSON.parse(saved);
      setTotalStairs(s.totalStairs || 0);
      setStreak(s.streak || 0);
      setWeekLog(s.weekLog || [false,false,false,false,false,false,false]);
      setLastLogDate(s.lastLogDate || null);
    }
  }, []);

  const saveState = (state) => {
    localStorage.setItem('stairHeroV2', JSON.stringify(state));
  };

  const triggerToast = (msg) => {
    setToast(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const addStairs = () => {
    const val = parseInt(input);
    if (!val || val <= 0) { triggerToast('계단 수를 입력해!'); return; }

    const prevStage = getCurrentStage(totalStairs);
    let bonus = streak >= 7 ? 2 : streak >= 3 ? 1.5 : 1;
    const earned = Math.floor(val * bonus);
    const newTotal = totalStairs + earned;

    const today = new Date().toDateString();
    const todayIdx = (new Date().getDay() + 6) % 7;
    let newStreak = streak;
    let newWeekLog = [...weekLog];
    let newLastLogDate = lastLogDate;

    if (lastLogDate !== today) {
      newWeekLog[todayIdx] = true;
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      newStreak = lastLogDate === yesterday ? streak + 1 : 1;
      newLastLogDate = today;
    }

    const newState = { totalStairs: newTotal, streak: newStreak, weekLog: newWeekLog, lastLogDate: newLastLogDate };
    setTotalStairs(newTotal);
    setStreak(newStreak);
    setWeekLog(newWeekLog);
    setLastLogDate(newLastLogDate);
    saveState(newState);
    setInput('');

    const newStage = getCurrentStage(newTotal);
    if (newStage.minStairs > prevStage.minStairs) {
      setTimeout(() => setLevelUpStage(newStage), 600);
    } else {
      const msg = bonus > 1 ? `🔥 ${val}계단 + 보너스! 총 ${earned}계단` : `✓ ${val}계단 기록!`;
      triggerToast(msg);
    }
  };

  const resetGame = () => {
    if (!window.confirm('정말 처음부터?')) return;
    const init = { totalStairs: 0, streak: 0, weekLog: [false,false,false,false,false,false,false], lastLogDate: null };
    setTotalStairs(0); setStreak(0);
    setWeekLog([false,false,false,false,false,false,false]);
    setLastLogDate(null);
    saveState(init);
    triggerToast('리셋 완료. 다시 볼살 햄찌로...');
  };

  const stage = getCurrentStage(totalStairs);
  const level = calcLevel(totalStairs);
  const nextThreshold = getNextThreshold(totalStairs);
  const isMax = totalStairs >= FINAL_MAX;
  const prevThreshold = stage.minStairs;
  const range = nextThreshold - prevThreshold;
  const pct = Math.min(100, (totalStairs - prevThreshold) / range * 100);
  const todayIdx = (new Date().getDay() + 6) % 7;
  const days = ['월','화','수','목','금','토','일'];
  const sortedMilestones = [...MILESTONES].sort((a,b) => a.stairs - b.stairs);
  const nextMilestone = sortedMilestones.find(m => totalStairs < m.stairs);

  return (
    <div className="app">
      <div className="header">
        <div className="game-title">햄찌 <span>계단</span></div>
        <div className="game-subtitle">HAMZY STAIR LOG</div>
      </div>

      <div className="char-card">
        <div className="char-display">
          <stage.Svg />
          <div className="char-stage-label">{stage.stageLabel}</div>
        </div>
        <div className="char-info">
          <div className="char-title">{stage.title}</div>
          <div className="char-subtitle">{stage.subtitle}</div>
          <div className="level-row">
            <div className="lv-badge">LV</div>
            <div className="lv-num">{level}</div>
          </div>
          <div className="xp-section">
            <div className="xp-label">
              <span>NEXT STAGE</span>
              <span>{totalStairs.toLocaleString()} / {isMax ? 'MAX' : nextThreshold.toLocaleString()}</span>
            </div>
            <div className="xp-track">
              <div className="xp-fill" style={{width: pct + '%'}}></div>
            </div>
          </div>
          <div className="stat-row">
            <div className="stat-chip">누적 <strong>{totalStairs.toLocaleString()}</strong>계단</div>
            <div className="stat-chip">스트릭 <strong>{streak}</strong>일</div>
            {streak >= 3 && <div className="stat-chip">🔥 <strong>{streak >= 7 ? 'x2.0' : 'x1.5'}</strong></div>}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-label">이번 주 스트릭</div>
        <div className="streak-row">
          {days.map((d, i) => (
            <div key={i} className={`streak-day ${i === todayIdx ? 'today' : weekLog[i] ? 'active' : ''}`}>{d}</div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="section-label">높이 달성 기록</div>
        <div className="milestone-list">
          {sortedMilestones.map((m, i) => {
            const done = totalStairs >= m.stairs;
            const isCurrent = m === nextMilestone;
            return (
              <div key={i} className="milestone">
                <div className={`milestone-dot ${done ? 'done' : isCurrent ? 'current' : ''}`}></div>
                <span className="milestone-name">{m.icon} {m.name}</span>
                <span className="milestone-stairs">{m.stairs.toLocaleString()}계단</span>
                {done && <span className="milestone-done-tag">✓ 달성</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel">
        <div className="section-label">오늘의 계단 기록</div>
        <div className="input-row">
          <input
            className="stair-input"
            type="number"
            placeholder="오늘 오른 계단 수"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addStairs()}
          />
          <button className="submit-btn" onClick={addStairs}>기록</button>
        </div>
        <div className="input-hint">
          📱 애플워치 → 건강 앱 → 계단 오른 횟수 확인 후 입력<br/>
          🔥 3일 연속 x1.5배 / 7일 연속 x2.0배 보너스
        </div>
        <button className="reset-btn" onClick={resetGame}>처음부터 다시</button>
      </div>

      {showToast && <div className="toast show">{toast}</div>}

      {levelUpStage && (
        <div className="levelup-overlay show">
          <div className="levelup-box">
            <div className="levelup-label">— STAGE UP! —</div>
            <div className="levelup-svg-wrap"><levelUpStage.Svg /></div>
            <div className="levelup-title">{levelUpStage.luTitle}</div>
            <div className="levelup-desc">{levelUpStage.luDesc}</div>
            <button className="levelup-btn" onClick={() => setLevelUpStage(null)}>계속하기 →</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;