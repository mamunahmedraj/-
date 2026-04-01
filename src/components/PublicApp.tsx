import { useState } from 'react';
import { Brain, Home, Activity, Users, Settings, Play, CheckCircle2, ArrowLeft, BookOpen, Edit3, PhoneCall, X, HeartHandshake, Download } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const checkInData = [
  { subject: 'সহনশীলতা', A: 80, fullMark: 100 },
  { subject: 'আবেগ নিয়ন্ত্রণ', A: 65, fullMark: 100 },
  { subject: 'সামাজিক সংযোগ', A: 90, fullMark: 100 },
  { subject: 'অনুভূতি শেয়ার করা', A: 50, fullMark: 100 },
  { subject: 'সাহায্য চাওয়া', A: 70, fullMark: 100 },
];

const resources = [
  { title: 'শুরু করার গাইড', type: 'PDF', audience: 'সাধারণ', pillar: 'সব', icon: BookOpen },
  { title: 'শিক্ষকদের ক্লাসরুম টুলকিট', type: 'PDF', audience: 'শিক্ষক', pillar: 'ইমোশনাল মাসল', icon: BookOpen },
  { title: 'পিতামাতা-সন্তান সংযোগ গাইড', type: 'PDF', audience: 'পিতামাতা', pillar: 'নার্চারিং ভিলেজ', icon: Users },
  { title: 'পিয়ার রেসপন্ডার হ্যান্ডবুক', type: 'PDF', audience: 'পিয়ার রেসপন্ডার', pillar: 'একা চিন্তা করবেন না', icon: HeartHandshake },
  { title: 'ইমোশনাল ব্যারোমিটার ওয়ার্কশিট', type: 'PDF', audience: 'সাধারণ', pillar: 'ইমোশনাল মাসল', icon: Activity },
  { title: '৭ দিনের কানেকশন চ্যালেঞ্জ', type: 'Calendar', audience: 'সাধারণ', pillar: 'নার্চারিং ভিলেজ', icon: Users },
];

export default function PublicApp({ onNavigate }: { onNavigate: (view: 'landing') => void }) {
  const [activeTab, setActiveTab] = useState<'home' | 'checkin' | 'village' | 'journal' | 'resources'>('home');
  const [showCrisisModal, setShowCrisisModal] = useState(false);
  const [journalState, setJournalState] = useState('');
  const [journalEntry, setJournalEntry] = useState('');
  const [journalSubmitted, setJournalSubmitted] = useState(false);

  const handleJournalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setJournalSubmitted(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-2 text-cyan-700 cursor-pointer" onClick={() => onNavigate('landing')}>
          <Brain className="w-8 h-8" />
          <span className="font-bold text-lg leading-tight">বিএইচএ মেন্টাল<br/>ফিটনেস জিম</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'home' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Home className="w-5 h-5" /> হোম
          </button>
          <button 
            onClick={() => setActiveTab('checkin')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'checkin' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Activity className="w-5 h-5" /> ৩-মিনিট চেক-ইন
          </button>
          <button 
            onClick={() => setActiveTab('journal')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'journal' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Edit3 className="w-5 h-5" /> ইমোশন জার্নাল
          </button>
          <button 
            onClick={() => setActiveTab('village')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'village' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Users className="w-5 h-5" /> মাই ভিলেজ
          </button>
          <button 
            onClick={() => setActiveTab('resources')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'resources' ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <BookOpen className="w-5 h-5" /> রিসোর্স
          </button>
        </nav>
        
        <div className="p-4 border-t space-y-2">
          <button 
            onClick={() => setShowCrisisModal(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 transition"
          >
            <PhoneCall className="w-5 h-5" /> এখনই সাহায্য প্রয়োজন?
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-50 transition">
            <Settings className="w-5 h-5" /> সেটিংস
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        {activeTab === 'home' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-slate-900">স্বাগতম, ইউজার!</h1>
              <p className="text-slate-500 mt-1">আপনি ৫ দিনের স্ট্রিকে আছেন। আপনার ইমোশনাল মাসল তৈরি করা চালিয়ে যান।</p>
            </header>

            {/* Daily Recommended Moment */}
            <section className="bg-gradient-to-br from-cyan-600 to-blue-800 rounded-3xl p-8 text-white shadow-xl shadow-cyan-900/20 relative overflow-hidden">
              <div className="relative z-10 max-w-lg">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">দৈনিক ৫-মিনিট মোমেন্ট</span>
                <h2 className="text-3xl font-bold mb-2">ইমোশনাল ব্যারোমিটার</h2>
                <p className="text-cyan-100 mb-6 text-lg">নেতিবাচক ঘটনার পর মন শান্ত করার ৫-ধাপের প্রক্রিয়া। 'ব্লারি' থেকে 'ক্লিয়ার'-এ যান।</p>
                <button className="bg-white text-cyan-800 px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-cyan-50 transition">
                  <Play className="w-5 h-5 fill-current" /> ওয়ার্কআউট শুরু করুন
                </button>
              </div>
              <Brain className="absolute -right-10 -bottom-10 w-64 h-64 text-white opacity-10" />
            </section>

            {/* 21-Day Routine Progress */}
            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4">২১-দিনের ওয়ার্কআউট রুটিন</h3>
              <div className="bg-white rounded-2xl p-6 border shadow-sm">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <p className="text-sm font-medium text-cyan-600 uppercase tracking-wider mb-1">ধাপ ১: কানেকশন</p>
                    <h4 className="text-lg font-bold">দিন ৫: শেয়ার করার সাহস</h4>
                  </div>
                  <span className="text-slate-500 font-medium">৫ / ২১ দিন</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className="bg-cyan-500 h-full rounded-full" style={{ width: '23%' }}></div>
                </div>
                <div className="mt-6 grid grid-cols-7 gap-2">
                  {[1,2,3,4,5,6,7].map(day => (
                    <div key={day} className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium ${day <= 5 ? 'bg-cyan-100 text-cyan-700' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}>
                      {day <= 5 ? <CheckCircle2 className="w-5 h-5 mb-1 text-cyan-600" /> : <span className="mb-1">দিন</span>}
                      {day}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'checkin' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="flex items-center gap-4">
              <button onClick={() => setActiveTab('home')} className="p-2 hover:bg-slate-200 rounded-full transition">
                <ArrowLeft className="w-6 h-6 text-slate-600" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">৩-মিনিট চেক-ইন</h1>
                <p className="text-slate-500 mt-1">আপনার মনের দৈনিক পালস চেক।</p>
              </div>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 border shadow-sm flex flex-col justify-center">
                <h3 className="text-xl font-bold mb-6 text-center">আপনার ইমোশনাল মাসল</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={checkInData}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="ইউজার" dataKey="A" stroke="#0891b2" fill="#06b6d4" fillOpacity={0.5} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-center text-sm text-slate-500 mt-4">আপনার আজকের চেক-ইন এর উপর ভিত্তি করে।</p>
              </div>

              <div className="space-y-4">
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
                  <h4 className="font-bold text-orange-800 mb-2">বর্তমান অবস্থা: ড্রেনিয়াম (ক্লান্ত)</h4>
                  <p className="text-orange-700 text-sm">আপনি আজ মানসিকভাবে ক্লান্ত বোধ করছেন। একটু বিরতি নেওয়া ঠিক আছে।</p>
                </div>
                
                <h4 className="font-bold text-slate-900 mt-6 mb-3">প্রস্তাবিত ওয়ার্কআউট</h4>
                
                <div className="bg-white border rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-300 transition cursor-pointer shadow-sm">
                  <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center shrink-0">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-slate-900">বাধা অতিক্রম করা</h5>
                    <p className="text-sm text-slate-500">ক্লান্তির জন্য সেলফ-কেয়ার রেপস</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-cyan-600 hover:text-white transition">
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-slate-900">দৈনিক ইমোশন জার্নাল</h1>
              <p className="text-slate-500 mt-1">ভাবার জন্য ২ মিনিট সময় নিন। নাম দিন, তারপর সামলান।</p>
            </header>

            {!journalSubmitted ? (
              <form onSubmit={handleJournalSubmit} className="bg-white rounded-3xl p-8 border shadow-sm space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4">এই মুহূর্তে আপনার কেমন লাগছে?</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['ব্লারি', 'ড্রেনিয়াম', 'ক্লাস্টারহোয়েলম', 'ব্রেইনফেটি', 'মেহ-ইফাইড', 'ক্লিয়ার'].map((state) => (
                      <button
                        key={state}
                        type="button"
                        onClick={() => setJournalState(state)}
                        className={`p-3 rounded-xl border-2 text-sm font-bold transition ${
                          journalState === state 
                            ? 'border-cyan-500 bg-cyan-50 text-cyan-700' 
                            : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-cyan-200'
                        }`}
                      >
                        {state}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-4">আপনার মনে কী চলছে? (ঐচ্ছিক)</h3>
                  <textarea 
                    value={journalEntry}
                    onChange={(e) => setJournalEntry(e.target.value)}
                    placeholder="আপনার চিন্তাভাবনাগুলো লিখে রাখুন... এটি সম্পূর্ণ ব্যক্তিগত।"
                    className="w-full h-32 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={!journalState}
                  className="w-full bg-cyan-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-cyan-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  জার্নাল এন্ট্রি সেভ করুন
                </button>
              </form>
            ) : (
              <div className="bg-white rounded-3xl p-8 border shadow-sm text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">এন্ট্রি সেভ করা হয়েছে</h3>
                  <p className="text-slate-500 mt-2">নিজের জন্য কিছুটা সময় নেওয়ার জন্য আপনাকে ধন্যবাদ।</p>
                </div>
                
                <div className="bg-cyan-50 border border-cyan-100 rounded-2xl p-6 text-left">
                  <p className="text-sm font-bold text-cyan-800 uppercase tracking-wider mb-2">"{journalState}" এর উপর ভিত্তি করে এআই-এর পরামর্শ</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white text-cyan-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                      <Brain className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-900">চিন্তার জন্য জায়গা তৈরি করুন</h5>
                      <p className="text-sm text-slate-600">{journalState} অনুভূতির জন্য একটি ৫-মিনিটের মাইন্ডফুলনেস ব্যায়াম।</p>
                    </div>
                    <button className="bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition">
                      শুরু করুন
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => { setJournalSubmitted(false); setJournalState(''); setJournalEntry(''); }}
                  className="text-cyan-600 font-medium hover:underline"
                >
                  আরেকটি এন্ট্রি লিখুন
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="max-w-5xl mx-auto space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-slate-900">রিসোর্স লাইব্রেরি</h1>
              <p className="text-slate-500 mt-1">আপনার ইমোশনাল মাসল তৈরি করার জন্য ফ্রি গাইড, টুলকিট এবং ওয়ার্কশিট।</p>
            </header>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {['সব', 'ইমোশনাল মাসল', 'নার্চারিং ভিলেজ', 'একা চিন্তা করবেন না'].map(filter => (
                <button key={filter} className="px-4 py-2 rounded-full bg-white border shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap">
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((res, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border shadow-sm hover:shadow-md transition group flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl">
                      <res.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded-md">
                      {res.type}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-cyan-600 transition">{res.title}</h3>
                  <div className="mt-auto pt-4 flex items-center justify-between text-sm text-slate-500">
                    <span>যাদের জন্য: {res.audience}</span>
                    <button className="text-cyan-600 hover:text-cyan-700 p-2 bg-cyan-50 rounded-full opacity-0 group-hover:opacity-100 transition">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'village' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-slate-900">আপনার ভিলেজ</h1>
              <p className="text-slate-500 mt-1">আধুনিক একাকীত্বের বিরুদ্ধে সামাজিক সংযোগই আমাদের সবচেয়ে বড় রক্ষাকবচ।</p>
            </header>

            <div className="bg-white rounded-3xl p-8 border shadow-sm text-center">
              <div className="w-24 h-24 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-12 h-12 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">একা চিন্তা করবেন না</h3>
              <p className="text-slate-600 max-w-md mx-auto mb-8">
                আপনার সাপোর্ট নেটওয়ার্ক তৈরি করুন। বন্ধু, পরিবার যোগ করুন অথবা একজন প্রশিক্ষিত পিয়ার রেসপন্ডারের সাথে যুক্ত হোন।
              </p>
              <div className="flex justify-center gap-4">
                <button className="bg-cyan-600 text-white px-6 py-3 rounded-full font-medium hover:bg-cyan-700 transition">
                  ভিলেজে আমন্ত্রণ জানান
                </button>
                <button className="bg-slate-100 text-slate-700 px-6 py-3 rounded-full font-medium hover:bg-slate-200 transition">
                  পিয়ার রেসপন্ডারের সাথে কথা বলুন
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Crisis Safety Net Modal */}
      {showCrisisModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="bg-rose-600 p-6 text-white relative">
              <button 
                onClick={() => setShowCrisisModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-rose-700 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
              <HeartHandshake className="w-12 h-12 mb-4" />
              <h2 className="text-2xl font-bold">আপনি একা নন।</h2>
              <p className="text-rose-100 mt-2">সাহায্য এই মুহূর্তে উপলব্ধ। অনুগ্রহ করে যোগাযোগ করুন।</p>
            </div>
            <div className="p-6 space-y-4">
              <a href="tel:09612119911" className="block w-full bg-rose-50 border border-rose-100 rounded-2xl p-4 hover:bg-rose-100 transition group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white text-rose-600 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                    <PhoneCall className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-rose-700 transition">কান পেতে রই হেল্পলাইন</h3>
                    <p className="text-sm text-slate-500">ফ্রি, গোপনীয় সাপোর্ট</p>
                  </div>
                </div>
              </a>
              
              <button className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 hover:bg-slate-100 transition flex items-center gap-4 text-left">
                <div className="w-12 h-12 bg-white text-cyan-600 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">পিয়ার রেসপন্ডারের সাথে যুক্ত হোন</h3>
                  <p className="text-sm text-slate-500">প্রশিক্ষিত স্বেচ্ছাসেবকের সাথে চ্যাট করুন</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
