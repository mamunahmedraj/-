import { useState } from 'react';
import { ArrowLeft, Calendar, DollarSign, Rocket, Server, Users, Target, CheckCircle2, Circle } from 'lucide-react';

const roadmapData = [
  {
    phase: 'Pilot Phase (Months 1-6)',
    color: 'bg-cyan-500',
    tasks: [
      { name: 'MVP Launch & Public Gym Release', start: 1, duration: 2, type: 'product' },
      { name: 'Firebase & Cloudflare Setup', start: 1, duration: 1, type: 'tech' },
      { name: 'Onboard First 1,000 Pro Doctors', start: 2, duration: 4, type: 'growth' },
      { name: 'Peer Responder Certification Beta', start: 4, duration: 2, type: 'product' },
    ]
  },
  {
    phase: 'Growth Phase (Months 7-12)',
    color: 'bg-blue-500',
    tasks: [
      { name: 'Viral Marketing & Village Campaign', start: 7, duration: 6, type: 'growth' },
      { name: 'Migrate to Kubernetes (AWS Dhaka)', start: 7, duration: 3, type: 'tech' },
      { name: 'Corporate Wellness White-label', start: 8, duration: 4, type: 'product' },
      { name: 'Scale to 500k Users & 10k Doctors', start: 7, duration: 6, type: 'growth' },
    ]
  }
];

const budgetData = [
  { category: 'Technology & Infrastructure', amount: '৳ 2,500,000', percentage: 25, icon: Server, color: 'text-blue-600', bg: 'bg-blue-100' },
  { category: 'Marketing & User Acquisition', amount: '৳ 3,000,000', percentage: 30, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
  { category: 'Content & Clinical Experts', amount: '৳ 2,000,000', percentage: 20, icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { category: 'Operations & Team', amount: '৳ 2,500,000', percentage: 25, icon: Rocket, color: 'text-orange-600', bg: 'bg-orange-100' },
];

export default function ScalingRoadmap({ onNavigate }: { onNavigate: (view: 'landing') => void }) {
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
              <Calendar className="w-6 h-6 text-cyan-600" />
              12-Month Scaling Roadmap & Budget
            </h1>
            <p className="text-sm text-slate-500">Execution plan for reaching 500k users and 10k Pro Doctors</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Gantt Chart Section */}
          <section className="bg-white rounded-2xl border shadow-sm p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-cyan-600" /> Execution Timeline (Year 1)
            </h2>
            
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Months Header */}
                <div className="grid grid-cols-12 gap-2 mb-4 pl-64">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="text-center text-xs font-bold text-slate-400 uppercase">
                      M{i + 1}
                    </div>
                  ))}
                </div>

                {/* Tasks */}
                <div className="space-y-6">
                  {roadmapData.map((phase, pIndex) => (
                    <div key={pIndex} className="space-y-3">
                      <h3 className="text-sm font-bold text-slate-700 border-b pb-2">{phase.phase}</h3>
                      {phase.tasks.map((task, tIndex) => (
                        <div key={tIndex} className="flex items-center gap-4">
                          <div className="w-60 shrink-0 text-sm font-medium text-slate-600 flex items-center gap-2">
                            {task.type === 'tech' && <Server className="w-4 h-4 text-slate-400" />}
                            {task.type === 'product' && <Target className="w-4 h-4 text-slate-400" />}
                            {task.type === 'growth' && <Users className="w-4 h-4 text-slate-400" />}
                            {task.name}
                          </div>
                          <div className="flex-1 grid grid-cols-12 gap-2 relative h-8 bg-slate-50 rounded-md items-center px-1">
                            <div 
                              className={`absolute h-6 rounded-md ${phase.color} opacity-90 shadow-sm flex items-center px-2 text-[10px] text-white font-bold`}
                              style={{ 
                                left: `calc(${((task.start - 1) / 12) * 100}% + 4px)`, 
                                width: `calc(${(task.duration / 12) * 100}% - 8px)` 
                              }}
                            >
                              {task.duration} Mo
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Budget & Milestones Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Budget Allocation */}
            <section className="bg-white rounded-2xl border shadow-sm p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" /> Year 1 Budget Allocation
                </h2>
                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
                  Total: ৳ 10,000,000
                </span>
              </div>
              
              <div className="space-y-5">
                {budgetData.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
                          <item.icon className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-slate-700">{item.category}</span>
                      </div>
                      <span className="font-bold text-slate-900">{item.amount}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.bg.replace('100', '500')}`} style={{ width: `${item.percentage}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Milestones */}
            <section className="bg-slate-900 rounded-2xl shadow-xl p-8 text-white">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-cyan-400">
                <Target className="w-5 h-5" /> Key Milestones (Year 1)
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    <div className="w-0.5 h-full bg-slate-700 my-2"></div>
                  </div>
                  <div className="pb-4">
                    <h3 className="font-bold text-lg">Month 3: Product-Market Fit</h3>
                    <p className="text-slate-400 text-sm mt-1">50k Active Users, 1k Pro Doctors generating initial revenue. Core retention &gt; 40%.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <Circle className="w-6 h-6 text-cyan-500" />
                    <div className="w-0.5 h-full bg-slate-700 my-2"></div>
                  </div>
                  <div className="pb-4">
                    <h3 className="font-bold text-lg">Month 6: Infrastructure Scale</h3>
                    <p className="text-slate-400 text-sm mt-1">Migration to Kubernetes complete. Ready to handle 500k+ concurrent connections.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <Circle className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-300">Month 12: National Impact</h3>
                    <p className="text-slate-500 text-sm mt-1">500k Users, 10k Doctors. ৳5-8 Cr Revenue achieved, making the platform self-sustaining.</p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
