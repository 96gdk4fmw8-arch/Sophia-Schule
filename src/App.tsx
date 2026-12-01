import { BarChart3, Home as HomeIcon, Info, Layers3, RotateCcw } from 'lucide-react';
import { HashRouter, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import { TopicDetail, TopicList } from './pages/Topics';
import Session from './pages/Session';
import Mixed from './pages/Mixed';
import Review from './pages/Review';
import Stats from './pages/Stats';
import { CodePage, InfoPage } from './pages/Tools';
import { QUESTIONS } from './content';
import { needsReview, useProgress } from './lib/progress';

function TabBar() {
  const state = useProgress();
  const review = QUESTIONS.filter((q) => needsReview(state.questions[q.id])).length;
  const tabs = [
    { to: '/', label: 'Start', icon: HomeIcon, end: true },
    { to: '/themen', label: 'Themen', icon: Layers3 },
    { to: '/wiederholen', label: 'Wiederholen', icon: RotateCcw, badge: review },
    { to: '/statistik', label: 'Statistik', icon: BarChart3 },
    { to: '/info', label: 'Info', icon: Info }
  ];
  return (
    <div className="tabbar">
      <nav aria-label="Hauptnavigation">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}>
            <t.icon size={22} />
            {t.label}
            {!!t.badge && <span className="badge">{t.badge > 99 ? '99+' : t.badge}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

function Shell() {
  const loc = useLocation();
  const inSession = loc.pathname.startsWith('/lernen');
  useEffect(() => {
    if (!inSession) window.scrollTo({ top: 0 });
  }, [loc.pathname, inSession]);
  return (
    <div className="app">
      <main className={'main' + (inSession ? ' session' : '')}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/themen" element={<TopicList />} />
          <Route path="/themen/:topicId" element={<TopicDetail />} />
          <Route path="/lernen" element={<Session />} />
          <Route path="/gemischt" element={<Mixed />} />
          <Route path="/wiederholen" element={<Review />} />
          <Route path="/statistik" element={<Stats />} />
          <Route path="/code-sonne" element={<CodePage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!inSession && <TabBar />}
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
