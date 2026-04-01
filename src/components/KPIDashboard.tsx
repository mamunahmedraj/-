import { useState } from 'react';
import { Users, TrendingUp, Target, Activity, Heart, ArrowLeft, BarChart3, ShieldCheck } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';

const userGrowthData = [
  { month: 'Month 1', users: 10000, target: 10000 },
  { month: 'Month 2', users: 25000, target: 20000 },
  { month: 'Month 3', users: 55000, target: 40000 },
  { month: 'Month 4', users: 120000, target: 80000 },
  { month: 'Month 5', users: 250000, target: 150000 },
  { month: 'Month 6', users: 520000, target: 500000 },
];

const impactData = [
  { metric: 'Resilience', before: 40, after: 75 },
  { metric: 'Emotion Control', before: 45, after: 80 },
  { metric: 'Social Connection', before: 30, after: 85 },
  { metric: 'Help-seeking', before: 25, after: 70 },
];

export default function KPIDashboard({ onNavigate }: { onNavigate: (view: 'landing') => void }) {
  const [timeframe, setTimeframe] = useState<'pilot' | 'growth' | 'national'>('pilot');

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('landing')} className="p-2 hover:bg-slate-100 rounded-full transition text-slate-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-cyan-600" />
              BHA Impact & KPI Dashboard
            </h1>
            <p className="text-sm text-slate-500">Real-time tracking for scaling strategy and national impact</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setTimeframe('pilot')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${timeframe === 'pilot' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Pilot (0-6m)
          </button>
          <button 
            onClick={() => setTimeframe('growth')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${timeframe === 'growth' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Growth (6-18m)
          </button>
          <button 
            onClick={() => setTimeframe('national')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${timeframe === 'national' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            National (18-36m)
          </button>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Users className="w-6 h-6" />
                </div>
                <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4 mr-1" /> +124%
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">Active Users (DAU)</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">520k</p>
              <p className="text-sm text-slate-400 mt-2">Target: 500k by Month 6</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4 mr-1" /> +18%
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">Pro Doctors Onboarded</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">1,240</p>
              <p className="text-sm text-slate-400 mt-2">Generating ৳7.4M ARR</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  <Target className="w-4 h-4 mr-1" /> On Track
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">Workout Completion</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">76%</p>
              <p className="text-sm text-slate-400 mt-2">Industry avg: 15-20%</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                  <Heart className="w-6 h-6" />
                </div>
                <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4 mr-1" /> +42%
                </span>
              </div>
              <h3 className="text-slate-500 text-sm font-medium">Avg. Impact Score</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">82/100</p>
              <p className="text-sm text-slate-400 mt-2">Emotional Muscle Growth</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Growth Chart */}
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">User Acquisition (Viral + Organic)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userGrowthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0891b2" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: number) => [new Intl.NumberFormat('en-US').format(value), 'Users']}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="users" name="Actual Users" stroke="#0891b2" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                    <Line type="dashed" dataKey="target" name="Target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Impact/Neuroplasticity Chart */}
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Neuroplasticity Impact (Pre vs Post 21-Days)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={impactData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="metric" stroke="#64748b" tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend />
                    <Bar dataKey="before" name="Before Gym" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="after" name="After 21 Days" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Monetization & Scaling Progress */}
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-xl font-bold mb-6">Monetization & Sustainability (Year 1 Projection)</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Pro Dashboard (Doctors)</span>
                  <span className="font-bold text-cyan-400">৳2.5 Cr</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-cyan-500 h-full rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">60% of Target Achieved</p>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Certifications & Tools</span>
                  <span className="font-bold text-purple-400">৳1.2 Cr</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">45% of Target Achieved</p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Institutional Partnerships</span>
                  <span className="font-bold text-emerald-400">৳3.0 Cr</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '30%' }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">30% of Target Achieved</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
