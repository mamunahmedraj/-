import { useState } from 'react';
import { ShieldCheck, Users, Activity, FileText, TrendingUp, Plus, Link, LogOut } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const progressData = [
  { name: 'Week 1', score: 40 },
  { name: 'Week 2', score: 55 },
  { name: 'Week 3', score: 68 },
  { name: 'Week 4', score: 82 },
];

export default function ProDashboard({ onNavigate }: { onNavigate: (view: 'landing') => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'patients' | 'library'>('overview');

  return (
    <div className="flex h-screen bg-slate-900 text-slate-300 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
        <div className="p-6 flex items-center gap-3 text-cyan-400 cursor-pointer" onClick={() => onNavigate('landing')}>
          <ShieldCheck className="w-8 h-8" />
          <span className="font-bold text-lg leading-tight text-white">BHA Pro<br/><span className="text-sm font-normal text-cyan-500">Dashboard</span></span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'overview' ? 'bg-cyan-900/50 text-cyan-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <Activity className="w-5 h-5" /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('patients')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'patients' ? 'bg-cyan-900/50 text-cyan-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <Users className="w-5 h-5" /> Patients
          </button>
          <button 
            onClick={() => setActiveTab('library')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'library' ? 'bg-cyan-900/50 text-cyan-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <FileText className="w-5 h-5" /> Clinical Library
          </button>
        </nav>
        
        <div className="p-4 border-t border-slate-800">
          <button onClick={() => onNavigate('landing')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-400 hover:bg-slate-900 hover:text-slate-200 transition">
            <LogOut className="w-5 h-5" /> Exit Pro
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 bg-[#0a0f1c]">
        {activeTab === 'overview' && (
          <div className="max-w-5xl mx-auto space-y-8">
            <header className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-bold text-white">Dr. Rahman's Dashboard</h1>
                <p className="text-slate-400 mt-1">Your patients' neuroplasticity progress at a glance.</p>
              </div>
              <button className="bg-cyan-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-cyan-500 transition">
                <Link className="w-4 h-4" /> Copy Referral Link
              </button>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 text-cyan-400 mb-2">
                  <Users className="w-5 h-5" />
                  <h3 className="font-medium">Active Patients</h3>
                </div>
                <p className="text-4xl font-bold text-white">42</p>
                <p className="text-sm text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp className="w-4 h-4" /> +5 this week</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 text-purple-400 mb-2">
                  <Activity className="w-5 h-5" />
                  <h3 className="font-medium">Avg. Gym Minutes</h3>
                </div>
                <p className="text-4xl font-bold text-white">18m</p>
                <p className="text-sm text-slate-400 mt-2">Per patient / week</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center gap-3 text-emerald-400 mb-2">
                  <ShieldCheck className="w-5 h-5" />
                  <h3 className="font-medium">Muscle Score Impr.</h3>
                </div>
                <p className="text-4xl font-bold text-white">+42%</p>
                <p className="text-sm text-slate-400 mt-2">Over 30 days</p>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-6">Cohort Emotional Muscle Progress (30 Days)</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#22d3ee' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={3} dot={{r: 6, fill: '#06b6d4', strokeWidth: 2, stroke: '#1e293b'}} activeDot={{r: 8}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="max-w-5xl mx-auto space-y-8">
            <header className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-bold text-white">Patient Cohort</h1>
                <p className="text-slate-400 mt-1">Anonymized tracking for privacy compliance.</p>
              </div>
              <button className="bg-slate-800 text-white px-5 py-2.5 rounded-lg font-medium border border-slate-700 hover:bg-slate-700 transition">
                Export Report (PDF)
              </button>
            </header>

            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-800/80 border-b border-slate-700 text-slate-400 text-sm">
                  <tr>
                    <th className="p-4 font-medium">Patient ID</th>
                    <th className="p-4 font-medium">Current State</th>
                    <th className="p-4 font-medium">Gym Streak</th>
                    <th className="p-4 font-medium">Muscle Score</th>
                    <th className="p-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {[
                    { id: 'PT-8492', state: 'Blurry', streak: 5, score: 65, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
                    { id: 'PT-1023', state: 'Drainium', streak: 2, score: 40, color: 'text-orange-400', bg: 'bg-orange-400/10' },
                    { id: 'PT-5531', state: 'Clear', streak: 14, score: 88, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                    { id: 'PT-9921', state: 'Clusterwhelm', streak: 0, score: 30, color: 'text-red-400', bg: 'bg-red-400/10' },
                  ].map((pt, i) => (
                    <tr key={i} className="hover:bg-slate-800/80 transition">
                      <td className="p-4 font-mono text-cyan-400">{pt.id}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${pt.color} ${pt.bg}`}>
                          {pt.state}
                        </span>
                      </td>
                      <td className="p-4 text-white">{pt.streak} Days</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-500 rounded-full" style={{width: `${pt.score}%`}}></div>
                          </div>
                          <span className="text-sm text-slate-400">{pt.score}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <button className="text-sm text-cyan-400 hover:text-cyan-300 font-medium">Send Moment</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'library' && (
          <div className="max-w-5xl mx-auto space-y-8">
            <header className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-bold text-white">Clinical Moments Library</h1>
                <p className="text-slate-400 mt-1">Exclusive neuroplasticity-based tools for your practice.</p>
              </div>
              <button className="bg-cyan-600 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-cyan-500 transition">
                <Plus className="w-4 h-4" /> Create Custom Moment
              </button>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Pre-Session Emotional Reset', desc: 'Send to patient 15 mins before session to calm amygdala.', time: '5 min', type: 'Anxiety' },
                { title: 'Anxiety De-escalation', desc: 'For patients experiencing Clusterwhelm. Grounding techniques.', time: '10 min', type: 'Panic' },
                { title: 'Family Village Activation', desc: 'Joint exercise for parent-child dyads to build connection.', time: '15 min', type: 'Relational' },
                { title: 'Sleep Preparation Routine', desc: 'Cognitive offloading for patients with insomnia.', time: '8 min', type: 'Sleep' },
              ].map((moment, i) => (
                <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/50 transition cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-2.5 py-1 bg-slate-700 text-slate-300 text-xs font-medium rounded-md">
                      {moment.type}
                    </span>
                    <span className="text-sm text-slate-400 flex items-center gap-1">
                      <Activity className="w-4 h-4" /> {moment.time}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">{moment.title}</h3>
                  <p className="text-slate-400 text-sm mb-6">{moment.desc}</p>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-slate-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-600 transition">
                      Preview
                    </button>
                    <button className="flex-1 bg-cyan-600/20 text-cyan-400 py-2 rounded-lg text-sm font-medium hover:bg-cyan-600/30 transition">
                      Prescribe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
