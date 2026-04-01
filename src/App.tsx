import { useState } from 'react';
import LandingPage from './components/LandingPage';
import PublicApp from './components/PublicApp';
import ProDashboard from './components/ProDashboard';
import KPIDashboard from './components/KPIDashboard';
import ScalingRoadmap from './components/ScalingRoadmap';

export default function App() {
  const [view, setView] = useState<'landing' | 'public' | 'pro' | 'kpi' | 'roadmap'>('landing');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {view === 'landing' && <LandingPage onNavigate={setView} />}
      {view === 'public' && <PublicApp onNavigate={setView} />}
      {view === 'pro' && <ProDashboard onNavigate={setView} />}
      {view === 'kpi' && <KPIDashboard onNavigate={setView} />}
      {view === 'roadmap' && <ScalingRoadmap onNavigate={setView} />}
    </div>
  );
}
