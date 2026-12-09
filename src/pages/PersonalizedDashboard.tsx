import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Brain, CalendarDays, Check, ChevronRight, Compass, Gamepad2, Heart, MessageCircle, Settings2, Shield, Star, Target, Trophy, Volume2, X } from 'lucide-react';
import { getCurrentUser } from '../utils/userProfile';
import { getBandCopy, getLearningBand, getSubjects, saveStudentPreferences, type LearningBand, type StudentPreferences } from '../data/classLearning';

const PROGRESS_KEY = 'eduroute:learning-activity-progress:v1';
const readProgress = () => { try { const user = JSON.parse(localStorage.getItem('eduroute:auth-user') || '{}'); return JSON.parse(localStorage.getItem(`${PROGRESS_KEY}:${user.id || user.email || 'guest'}`) || '{}') as Record<string, boolean>; } catch { return {}; } };
const writeProgress = (value: Record<string, boolean>) => { try { const user = JSON.parse(localStorage.getItem('eduroute:auth-user') || '{}'); localStorage.setItem(`${PROGRESS_KEY}:${user.id || user.email || 'guest'}`, JSON.stringify(value)); } catch { /* storage unavailable */ } };

type Tile = { title: string; subtitle: string; icon: string; tone: string; kind?: 'activity' | 'link'; href?: string; };
const PLAY_TILES: Tile[] = [
  { title: 'Alphabet garden', subtitle: 'A–Z sounds & phonics', icon: '🍎', tone: 'rose' }, { title: 'Number safari', subtitle: 'Count, trace & explore', icon: '🦒', tone: 'amber' },
  { title: 'Colours & shapes', subtitle: 'Spot the shape', icon: '🎨', tone: 'violet' }, { title: 'Animal friends', subtitle: 'Listen and match', icon: '🐼', tone: 'emerald' },
  { title: 'Hindi ki duniya', subtitle: 'Letters & simple words', icon: '🪷', tone: 'orange' }, { title: 'Story & rhyme time', subtitle: 'Listen, imagine, smile', icon: '📖', tone: 'sky' },
  { title: 'Draw & colour', subtitle: 'A little creative break', icon: '🖍️', tone: 'pink' }, { title: 'Memory match', subtitle: 'Find the friendly pairs', icon: '🧠', tone: 'blue' },
];
const JUNIOR_TILES: Tile[] = [
  { title: 'Maths mountain', subtitle: 'Solve your way to the summit', icon: '🧮', tone: 'amber' }, { title: 'English quest', subtitle: 'Reading, words & stories', icon: '📚', tone: 'sky' },
  { title: 'Hindi wordsmith', subtitle: 'Build language confidence', icon: '🪷', tone: 'rose' }, { title: 'Nature detectives', subtitle: 'EVS & science basics', icon: '🔍', tone: 'emerald' },
  { title: 'World explorers', subtitle: 'People, places & history', icon: '🌍', tone: 'violet' }, { title: 'Creative studio', subtitle: 'Puzzles, art & making', icon: '✂️', tone: 'pink' },
];
const ICONS = ['📐','⚗️','📘','🪷','🌏','💻'];
const TONES: Record<string,string> = { rose:'bg-rose-50 border-rose-100', amber:'bg-amber-50 border-amber-100', violet:'bg-violet-50 border-violet-100', emerald:'bg-emerald-50 border-emerald-100', orange:'bg-orange-50 border-orange-100', sky:'bg-sky-50 border-sky-100', pink:'bg-pink-50 border-pink-100', blue:'bg-blue-50 border-blue-100' };

export function PersonalizedDashboard({ profile, onChangeClass }: { profile: StudentPreferences; onChangeClass: () => void }) {
  const band = getLearningBand(profile.className) as LearningBand;
  const copy = getBandCopy(band);
  const user = getCurrentUser();
  const firstName = user.name?.split(/\s+/)[0] || 'Learner';
  const subjects = getSubjects(profile);
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState<Record<string,boolean>>(readProgress);
  const [active, setActive] = useState<Tile | null>(null);
  const [parentOpen, setParentOpen] = useState(false);
  const [favoriteSubjects, setFavoriteSubjects] = useState(profile.favoriteSubjects || []);
  const [editFavorites, setEditFavorites] = useState(false);
  const completed = Object.values(progress).filter(Boolean).length;
  const play = band === 'play';
  const junior = band === 'adventure';
  const tiles: Tile[] = play ? PLAY_TILES : junior ? JUNIOR_TILES : subjects.map((subject, i) => ({ title: subject, subtitle: band === 'board' || band === 'senior' ? 'Syllabus, revision & practice' : 'Learn · practise · master', icon: ICONS[i % ICONS.length], tone: ['violet','sky','amber','emerald','rose','blue'][i % 6] }));
  const features = band === 'play'
    ? [{ label:'Play & learn', icon:Gamepad2, href:'#activities' }, { label:'My stars', icon:Star, href:'#rewards' }, { label:'Parent corner', icon:Shield, href:'#parents' }]
    : junior ? [{ label:'Adventure map', icon:Compass, href:'#activities' }, { label:'My achievements', icon:Trophy, href:'#rewards' }, { label:'Homework', icon:BookOpen, href:'/courses' }]
      : [{ label:'Study planner', icon:CalendarDays, href:'#planner' }, { label:'Practice & tests', icon:Target, href:'/assessments' }, { label:'Learning paths', icon:Compass, href:'/paths' }];

  useEffect(() => { const update = () => setProgress(readProgress()); window.addEventListener('storage', update); return () => window.removeEventListener('storage', update); }, []);
  const markDone = (tile: Tile) => { const next = { ...progress, [tile.title]: true }; setProgress(next); writeProgress(next); setActive(null); };
  const toggleFavorite = (subject: string) => { const next = favoriteSubjects.includes(subject) ? favoriteSubjects.filter((s) => s !== subject) : [...favoriteSubjects, subject]; setFavoriteSubjects(next); saveStudentPreferences({ ...profile, favoriteSubjects: next, updatedAt: new Date().toISOString() }); };
  const speak = (text: string) => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(text)); } };

  return <main className={`personalized-dashboard band-${band} er-page`} style={{ '--band-accent': copy.accent } as React.CSSProperties}>
    {(play || junior) && <div className="dash-decor decor-one" aria-hidden="true">✦</div>}{(play || junior) && <div className="dash-decor decor-two" aria-hidden="true">☁</div>}
    <header className={`personal-hero hero-${band}`}>
      <div className="hero-copy">
        <div className="flex flex-wrap items-center gap-2"><span className="band-pill">{play ? '🌈' : junior ? '🗺️' : band === 'explorer' ? '🧭' : band === 'board' ? '✦' : '↗'} {copy.label}</span>{profile.board && <span className="board-pill">{profile.board}{profile.stream ? ` · ${profile.stream}` : ''}</span>}</div>
        <h1>{play ? `Hi ${firstName}! Ready to play?` : `${copy.title} ${junior ? '🌟' : ''}`}</h1>
        <p>{play ? 'Your learning playground is ready. What shall we discover together?' : copy.note}</p>
        {!play && <div className="mt-5 flex flex-wrap gap-3"><Link to={band === 'board' || band === 'senior' ? '/assessments' : '/paths'} className="dash-primary">{band === 'board' ? 'Continue preparation' : band === 'senior' ? 'Explore my learning path' : 'Continue learning'} <ArrowRight size={16}/></Link><Link to="/buddy" className="dash-secondary"><MessageCircle size={16}/> Ask Buddy</Link></div>}
        {play && <button className="dash-primary mt-5" onClick={() => speak(`Hello ${firstName}! I'm your learning buddy. Let's explore something fun together!`)}><Volume2 size={17}/> Say hello, buddy!</button>}
      </div>
      <motion.div className={`hero-mascot mascot-${band}`} animate={reduceMotion ? undefined : { y: [0,-8,0], rotate: band === 'play' ? [0,3,-2,0] : 0 }} transition={{ repeat: Infinity, duration: 4, ease:'easeInOut' }} aria-label="EduRoute learning buddy">{copy.mascot}<span className="mascot-sparkle">✦</span></motion.div>
      {play && <div className="hero-cloud cloud-a">☁</div>}{junior && <div className="hero-cloud cloud-a">✧</div>}
    </header>

    <section className="quick-strip" aria-label="Quick navigation">{features.map(({label, icon: Icon, href}) => <a key={label} href={href} className="quick-chip"><span><Icon size={17}/></span>{label}<ChevronRight size={15}/></a>)}<button onClick={onChangeClass} className="quick-chip"><span><Settings2 size={17}/></span>Change class<ChevronRight size={15}/></button></section>

    <div className="dashboard-grid">
      <section className="main-column">
        <div className="section-heading" id="activities"><div><p className="eyebrow">{play ? 'Choose a little adventure' : junior ? 'Your adventure map' : band === 'board' ? 'Your exam toolkit' : band === 'senior' ? 'Your learning studio' : 'Explore your subjects'}</p><h2>{play ? 'What would you like to explore?' : junior ? 'Pick your next mission' : 'Your subjects & learning'}</h2></div><span className="section-hint">{play ? 'Tap a card to begin ✨' : 'Made for your learning journey'}</span></div>
        <div className={`subject-grid grid-${band}`}>
          {tiles.map((tile) => <motion.button key={tile.title} whileHover={reduceMotion ? undefined : { y:-4 }} whileTap={reduceMotion ? undefined : { scale:.98 }} onClick={() => setActive(tile)} className={`subject-tile ${TONES[tile.tone] || ''} ${progress[tile.title] ? 'tile-done' : ''}`}>
            <span className="tile-emoji">{tile.icon}</span>{progress[tile.title] && <span className="done-mark"><Check size={13}/></span>}
            <span className="tile-title">{tile.title}</span><span className="tile-subtitle">{tile.subtitle}</span><span className="tile-action">{progress[tile.title] ? 'Play again' : play ? 'Let’s go' : 'Open activity'} <ArrowRight size={14}/></span>
          </motion.button>)}
        </div>
        {(band === 'board' || band === 'senior') && <div className="exam-tools" id="planner"><div className="exam-top"><div><p className="eyebrow">Your study toolkit</p><h3>{band === 'board' ? 'Prepare with purpose' : 'Plan, practice, progress'}</h3></div><span className="tool-icon">📈</span></div><div className="tool-links">{[{label:'Assessments & mock tests',href:'/assessments',icon:'📝'},{label:'Learning paths',href:'/paths',icon:'🧭'},{label:band === 'senior' ? 'Career exploration' : 'Notes & courses',href:band === 'senior'?'/roadmaps':'/courses',icon:band === 'senior'?'🚀':'📒'}].map(item=><Link key={item.label} to={item.href}><span>{item.icon}</span>{item.label}<ArrowRight size={15}/></Link>)}</div><p className="tool-note">Your syllabus, mock exams and lesson library depend on available course content. Existing EduRoute courses and assessments are linked here.</p></div>}
        {band === 'explorer' && <div className="explorer-challenge"><span className="challenge-icon">⚡</span><div><b>Today’s curiosity challenge</b><p>Pick one subject, learn one new idea, then teach it back to Buddy.</p></div><Link to="/buddy" aria-label="Tell Buddy"><ArrowRight size={18}/></Link></div>}
      </section>

      <aside className="side-column">
        <section className="progress-card"><div className="card-heading"><div><p className="eyebrow">Your momentum</p><h3>{play || junior ? 'Stars collected' : 'Activity completed'}</h3></div><span className="progress-icon">{play || junior ? '⭐' : '✦'}</span></div><div className="progress-number">{completed}<small> / {tiles.length}</small></div><div className="meter"><span style={{ width:`${Math.min(100, completed / Math.max(tiles.length,1) * 100)}%` }}/></div><p className="muted-copy">{completed ? 'Nice work! Keep adding to your learning streak.' : 'Your progress grows every time you finish an activity.'}</p><div className="streak-line"><span>🔥</span> {completed ? `${completed} learning ${completed === 1 ? 'activity' : 'activities'} completed` : 'A fresh start is a great start'}</div></section>
        <section className="buddy-card"><div className="buddy-avatar">🤖</div><div className="buddy-content"><div className="flex items-center gap-2"><span className="eyebrow">EduRoute AI Buddy</span><span className="online-dot"/></div><h3>{play ? 'Your friendly learning pal' : junior ? 'A guide for every mission' : 'Your personal study companion'}</h3><p>{play ? 'Ask me to explain a word, practise a sound or play a quick game.' : junior ? 'Get hints, practise questions and study ideas whenever you need.' : `Ask for ${profile.className}${profile.stream ? ` ${profile.stream}` : ''} explanations, practice questions or a study plan.`}</p><Link to="/buddy" className="buddy-link">{play ? 'Talk to Buddy' : 'Open AI Buddy'} <ArrowRight size={15}/></Link></div></section>
        <section className="today-card"><div className="card-heading"><div><p className="eyebrow">Today</p><h3>Your learning goals</h3></div><span className="goal-icon">🎯</span></div><ul><li><span className="goal-bullet">1</span><span>{play ? 'Try one fun learning activity' : 'Complete one learning activity'}</span></li><li><span className="goal-bullet">2</span><span>{play ? 'Share what you learned with a grown-up' : 'Ask Buddy one question'}</span></li></ul><Link to="/assessments" className="today-link">{play ? 'Explore more' : 'View assessments'} <ArrowRight size={14}/></Link></section>
        {(play || junior) && <section className="parent-card" id="parents"><div className="parent-top"><span>🛡️</span><div><p className="eyebrow">Grown-up corner</p><h3>Parent progress view</h3></div><button aria-label="Toggle parent view" onClick={() => setParentOpen(!parentOpen)}>{parentOpen ? <X size={16}/> : <ChevronRight size={17}/>}</button></div>{parentOpen ? <div className="parent-details"><p>Completed activities: <b>{completed}</b></p><p>Learning goal: <b>{play ? 'Explore and enjoy' : 'One focused session today'}</b></p><p className="parent-disclaimer">This progress is saved on this device. Parent account controls and cross-device reporting need backend support.</p></div> : <p>See completed activities and celebrate every new skill.</p>}</section>}
        {band === 'senior' && <section className="career-card"><span>🧑‍🚀</span><div><p className="eyebrow">Beyond the classroom</p><h3>Career discovery</h3><p>Explore pathways that connect your interests to your next step.</p><Link to="/roadmaps">Explore career paths <ArrowRight size={14}/></Link></div></section>}
      </aside>
    </div>
    <section className="favorite-area"><div><p className="eyebrow">Make it yours</p><h2>Your favourite subjects</h2><p>Pin the subjects you want to keep close.</p></div><button className="favorite-edit" onClick={() => setEditFavorites(!editFavorites)}><Heart size={16}/>{editFavorites ? 'Done' : 'Choose favourites'}</button><div className="favorite-list">{subjects.map((subject, i) => <button key={subject} onClick={() => toggleFavorite(subject)} className={`favorite-tag ${favoriteSubjects.includes(subject) ? 'fav-selected' : ''}`}><span>{ICONS[i % ICONS.length]}</span>{subject}{favoriteSubjects.includes(subject) && <Check size={13}/>}</button>)}</div>{editFavorites && <p className="favorite-note">Tap subjects to pin or unpin them.</p>}</section>
    <footer className="dashboard-footer"><span>{profile.className}{profile.board ? ` · ${profile.board}` : ''}{profile.stream ? ` · ${profile.stream}` : ''}</span><button onClick={onChangeClass}>Update learning profile <ArrowRight size={14}/></button><Link to="/profile">Profile & account</Link></footer>

    {active && <div className="activity-overlay" role="dialog" aria-modal="true" aria-label={active.title} onMouseDown={(e) => { if(e.target === e.currentTarget) setActive(null); }}><motion.section initial={{ opacity:0, scale:.94, y:12 }} animate={{ opacity:1, scale:1, y:0 }} className={`activity-modal ${play ? 'activity-kids' : ''}`}><button className="modal-close" onClick={() => setActive(null)} aria-label="Close"><X size={18}/></button><div className="activity-big-icon">{active.icon}</div><p className="eyebrow">{play ? 'Learning playground' : 'Learning activity'}</p><h2>{active.title}</h2><p className="modal-intro">{active.subtitle}. Let’s make this a great learning moment.</p>{play ? <div className="mini-activity"><p>{active.title.includes('Alphabet') ? 'A is for 🍎 apple! Can you say “A, apple” out loud?' : active.title.includes('Number') ? 'Let’s count together: 1, 2, 3… how many stars can you see? ⭐ ⭐ ⭐' : active.title.includes('Colours') ? 'Find something around you that is the colour blue!' : 'Look, listen, and tell someone what you notice!'}</p><button onClick={() => speak(active.title.includes('Alphabet') ? 'A is for apple. A, apple. Can you say it too?' : active.title.includes('Number') ? 'Let us count together. One, two, three!' : `Let's explore ${active.title}!`)}><Volume2 size={16}/> Hear a friendly hint</button></div> : <div className="mini-activity"><div className="mini-progress"><span>✨</span><p>Start with a short focus session. Then reflect on what you learned.</p></div><Link to={band === 'board' || band === 'senior' ? '/assessments' : '/buddy'} className="modal-ai-link"><Brain size={16}/> Ask Buddy for a hint <ArrowRight size={14}/></Link></div>}<div className="modal-actions"><button className="modal-complete" onClick={() => markDone(active)}><Check size={17}/> {progress[active.title] ? 'Mark complete again' : 'I finished this activity'}</button><button className="modal-later" onClick={() => setActive(null)}>Maybe later</button></div><p className="activity-save-note">Activity completion is stored on this device and stays with this signed-in profile.</p></motion.section></div>}
  </main>;
}
