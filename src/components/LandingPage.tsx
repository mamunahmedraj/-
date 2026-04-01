import { Brain, Search, Menu, Instagram, Facebook, Linkedin, Twitter, ArrowRight, PlayCircle, HeartPulse, BookOpen, Activity, Star, Users } from 'lucide-react';

export default function LandingPage({ onNavigate }: { onNavigate: (view: 'public' | 'pro' | 'kpi' | 'roadmap') => void }) {
  const emotions = [
    { name: 'ড্রেনিয়াম (Drainium)', desc: 'মানসিকভাবে একেবারে নিঃশেষ হয়ে গেছেন? "বাধা অতিক্রম করা" ব্যায়ামের মাধ্যমে নিজেকে আবার গড়ে তুলুন।', color: 'bg-orange-500' },
    { name: 'ক্লাস্টারহোয়েলম (Clusterwhelm)', desc: 'জীবনের সব চাপ একসাথে এসে পড়েছে এবং বুঝতে পারছেন না কোথা থেকে শুরু করবেন? প্রথম পদক্ষেপটি নিন।', color: 'bg-rose-500' },
    { name: 'ব্রেইনফেটি (Brainfetti)', desc: 'অনেক তথ্যে মন জট পাকিয়ে গেছে? "থট ট্রাফিক চেক" এর মাধ্যমে মনের জট খুলুন।', color: 'bg-purple-500' },
    { name: 'ব্লারি (Blurry)', desc: 'মনে হচ্ছে আপনার চিন্তাভাবনা অস্পষ্ট এবং ঘোলাটে? একটু স্বচ্ছতা খুঁজে নিন।', color: 'bg-blue-500' },
    { name: 'মেহ-ইফাইড (Meh-ified)', desc: 'উৎসাহ হারিয়ে গেছে এবং আর কিছুই ভালো লাগছে না? আপনার ভেতরের স্ফুলিঙ্গটি খুঁজে বের করুন।', color: 'bg-slate-500' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        {/* Top thin bar */}
        <div className="hidden md:flex justify-end items-center gap-6 px-6 py-2 bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-100">
          <button className="flex items-center gap-1 hover:text-rose-600 transition"><Search className="w-3 h-3" /> অনুসন্ধান</button>
          <a href="#" className="hover:text-rose-600 transition">এখনই সাহায্য প্রয়োজন?</a>
          <a href="#" className="hover:text-rose-600 transition">বিএইচএ ফাউন্ডেশন</a>
        </div>
        {/* Main bar */}
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 text-slate-900">
            <Brain className="w-8 h-8 text-rose-600" />
            <span className="text-xl font-black tracking-tight uppercase">বিএইচএ মেন্টাল ফিটনেস জিম</span>
          </div>
          <div className="hidden lg:flex items-center gap-8 font-bold text-sm text-slate-800 uppercase tracking-wide">
            <a href="#" className="hover:text-rose-600 transition">শিক্ষক</a>
            <a href="#" className="hover:text-rose-600 transition">পিতামাতা ও অভিভাবক</a>
            <a href="#" className="hover:text-rose-600 transition">কোচ ও ম্যানেজার</a>
            <button onClick={() => onNavigate('public')} className="bg-rose-600 text-white px-6 py-3 rounded font-bold hover:bg-rose-700 transition">
              জিমে প্রবেশ করুন (ফ্রি)
            </button>
          </div>
          <button className="lg:hidden text-slate-900"><Menu className="w-6 h-6" /></button>
        </div>
      </nav>

      {/* Hero 1 */}
      <section className="bg-slate-900 text-white py-24 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[50vh]">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[140%] rounded-full bg-rose-600 blur-[120px]"></div>
          <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[100%] rounded-full bg-orange-600 blur-[100px]"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8">
            আপনার অনুভূতি <span className="text-rose-500">প্রকাশ করতে</span><br/>কষ্ট হচ্ছে?
          </h1>
          <button onClick={() => onNavigate('public')} className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold uppercase tracking-wide hover:bg-slate-200 transition">
            আরও জানুন
          </button>
        </div>
      </section>

      {/* Hero 2 */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight text-slate-900 mb-6">
            কখনো কি এমন কিছু <span className="text-rose-600">অনুভব</span> করেছেন যা ভাষায় প্রকাশ করা যায় না?
          </h2>
        </div>
        <div className="space-y-6 text-lg text-slate-700 font-medium">
          <p>সেই অস্পষ্ট, ঘোলাটে মানসিক অবস্থা? সেটাই ব্লারি (Blurry)। একেবারে নিঃশেষ হয়ে গেছেন মনে হচ্ছে? সেটা ড্রেনিয়াম (Drainium)। যখন জীবনের সব চাপ একসাথে এসে পড়ে? ক্লাস্টারহোয়েলম (Clusterwhelm)।</p>
          <p>আমরা এমন কিছু অনুভূতির নাম দিয়েছি যা আপনি অনুভব করেছেন কিন্তু প্রকাশ করতে পারেননি, এবং প্রতিটি অনুভূতির সাথে মানানসই ব্যায়াম যুক্ত করেছি যা আপনাকে এগুলো কাটিয়ে উঠতে সাহায্য করবে।</p>
          <p>কারণ যখন আপনি আপনার অনুভূতিকে নাম দিতে পারবেন, তখন আপনি এটি বুঝতে শুরু করবেন। আর যখন আপনি এটি বুঝবেন, তখন আপনি আপনার মানসিক ফিটনেস তৈরি করতে পারবেন।</p>
          <button onClick={() => onNavigate('public')} className="bg-rose-600 text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-rose-700 transition inline-block mt-4 shadow-lg shadow-rose-600/30">
            মেন্টাল ফিটনেস জিম অ্যাপটি ব্যবহার করুন
          </button>
        </div>
      </section>

      {/* Emotions Carousel */}
      <section className="py-24 px-6 bg-slate-100 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12">নতুন অনুভূতির জন্য মানসিক ফিটনেস তৈরির নতুন উপায় প্রয়োজন</h2>
        <div className="flex overflow-x-auto gap-6 pb-8 max-w-7xl mx-auto snap-x px-4 hide-scrollbar">
          {emotions.map((emotion, idx) => (
            <div key={idx} className="min-w-[300px] bg-white rounded-xl p-8 shadow-sm snap-center text-left flex flex-col border border-slate-200">
              <div className={`w-full h-48 rounded-lg ${emotion.color} mb-6 flex items-center justify-center text-white`}>
                <Brain className="w-16 h-16" />
              </div>
              <h3 className="text-2xl font-black mb-3 text-slate-900">{emotion.name}</h3>
              <p className="text-slate-600 font-medium mb-6 flex-1">{emotion.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Blocks */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 text-center">আজ আপনি কোন বিষয়ে কাজ করতে চান?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Block 1 */}
          <div className="bg-slate-900 text-white rounded-xl p-8 flex flex-col justify-between min-h-[320px] group cursor-pointer relative overflow-hidden" onClick={() => onNavigate('public')}>
            <h3 className="text-3xl font-black leading-tight mb-4 relative z-10">আপনার মানসিক<br/>ফিটনেস চেক করুন</h3>
            <div className="flex justify-end relative z-10">
              <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          {/* Block 2 */}
          <div className="bg-slate-800 text-white rounded-xl p-8 flex flex-col justify-between min-h-[320px] group cursor-pointer relative overflow-hidden" onClick={() => onNavigate('public')}>
            <h3 className="text-3xl font-black leading-tight mb-4 relative z-10">৫ মিনিটের<br/>ব্যায়াম করুন</h3>
            <div className="flex justify-end relative z-10">
              <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          {/* Block 3 */}
          <div className="bg-slate-700 text-white rounded-xl p-8 flex flex-col justify-between min-h-[320px] group cursor-pointer relative overflow-hidden" onClick={() => onNavigate('public')}>
            <h3 className="text-3xl font-black leading-tight mb-4 relative z-10">মানসিক ফিটনেস<br/>ওয়ার্কআউট চেষ্টা করুন</h3>
            <div className="flex justify-end relative z-10">
              <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          {/* Block 4 */}
          <div className="bg-slate-600 text-white rounded-xl p-8 flex flex-col justify-between min-h-[320px] group cursor-pointer relative overflow-hidden" onClick={() => onNavigate('public')}>
            <h3 className="text-3xl font-black leading-tight mb-4 relative z-10">মানসিক ফিটনেস<br/>কন্টেন্ট এক্সপ্লোর করুন</h3>
            <div className="flex justify-end relative z-10">
              <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-rose-600 text-white text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">
            মেন্টাল ফিটনেস জিমে আসা ১,২০,০০০-এরও বেশি মানুষের সাথে যোগ দিন*
          </h2>
          <p className="text-sm font-medium opacity-80 mt-12">
            *অক্টোবর ২০২৩-এ মেন্টাল ফিটনেস জিম চালু হওয়ার পর থেকে রেকর্ড করা ইউনিক ভিজিট
          </p>
        </div>
      </section>

      {/* Favorites */}
      <section className="py-24 px-6 bg-slate-50 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12">আমাদের কিছু প্রিয় মন্তব্য</h2>
        <div className="flex overflow-x-auto gap-6 pb-8 max-w-7xl mx-auto snap-x px-4 hide-scrollbar">
          {[
            { name: "নিল হুইটেকার", role: "বিএইচএ অ্যাম্বাসেডর, ইন্টেরিয়র ডিজাইন এক্সপার্ট", quote: "আমাদের সবার জীবনে এমন কিছু মুহূর্ত আসে যখন আমরা মন খুলে কথা বলতে চাই না। এই ব্যায়ামটি আমাকে সেই ভেতরের কণ্ঠস্বরকে শান্ত করতে সাহায্য করে যা আমাকে আমার কষ্টগুলো নিজের মধ্যে লুকিয়ে রাখতে বলে, এবং আমাকে দেখায় যে দুর্বলতা প্রকাশ করা আমাদের অন্যতম শক্তিশালী কাজ হতে পারে।" },
            { name: "জেড", role: "বিএইচএ ফ্রেন্ড", quote: "২১ দিনের মেন্টাল ফিটনেস ওয়ার্কআউট আমাকে শিখিয়েছে মানসিক স্বাস্থ্যের উন্নতির জন্য ছোট ছোট দৈনন্দিন অভ্যাসের গুরুত্ব কতটা। আমি ঘুম থেকে ওঠার পর এবং ঘুমানোর আগে একটি ছোট জার্নালিং ব্যায়ামের অভ্যাস গড়ে তুলেছি।" },
            { name: "ম্যাগি ডেন্ট", role: "লেখক, শিক্ষাবিদ এবং প্যারেন্টিং স্পেশালিস্ট", quote: "যখন বাবা-মায়েরা আমার কাছে আসেন, আমি তাদের 'ইমোশনাল ব্যারোমিটার' ধারণার সাথে পরিচয় করিয়ে দিই। এটি মূলত সেই সহজ, দৈনন্দিন অভ্যাসগুলো খুঁজে বের করার বিষয় যা আমাদের আবেগীয় স্তরকে স্থিতিশীল রাখতে সাহায্য করে এবং আমাদের একটি চূড়ান্ত পর্যায়ে পৌঁছাতে বাধা দেয়।" }
          ].map((item, idx) => (
            <div key={idx} className="min-w-[320px] md:min-w-[400px] bg-white rounded-xl p-8 shadow-sm snap-center text-left border border-slate-200 flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 shrink-0">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-black text-lg text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">{item.role}</p>
                </div>
              </div>
              <p className="text-slate-600 font-medium italic flex-1">"{item.quote}"</p>
              <button onClick={() => onNavigate('public')} className="mt-6 text-rose-600 font-bold uppercase tracking-wide text-sm hover:text-rose-700 transition">আরও পড়ুন...</button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter & Science */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-2xl p-12 flex flex-col justify-center items-start">
          <h2 className="text-4xl font-black mb-4">সবার আগে জানুন</h2>
          <p className="text-lg text-slate-300 mb-8">জিমের আপডেট, নতুন ওয়ার্কআউট, লাইভ অনলাইন ইভেন্ট এবং আরও অনেক কিছুর আর্লি অ্যাক্সেস পান।</p>
          <button onClick={() => onNavigate('public')} className="bg-rose-600 text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-rose-700 transition">
            এখনই শুরু করুন, এটি ১০০% ফ্রি
          </button>
        </div>
        <div className="bg-slate-100 text-slate-900 rounded-2xl p-12 flex flex-col justify-center items-start">
          <h2 className="text-4xl font-black mb-4">বিজ্ঞানসম্মত, আপনার জন্য ডিজাইন করা</h2>
          <button className="bg-slate-900 text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-slate-800 transition mt-8">
            আরও জানুন
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-6 text-sm">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 mb-12 border-b border-slate-800 pb-12">
          <div>
            <div className="flex items-center gap-2 text-white mb-6">
              <Brain className="w-8 h-8 text-rose-600" />
              <span className="text-xl font-black tracking-tight uppercase">বিএইচএ মেন্টাল ফিটনেস জিম</span>
            </div>
            <p className="mb-4">বিএইচএ ফাউন্ডেশনে ২ ডলার বা তার বেশি চ্যারিটি ডোনেশন বাংলাদেশে কর-মুক্ত হতে পারে।</p>
            <p>আমাদের ডোনার এবং পার্টনার, সায়েন্স ফিকশন টিম এবং আমাদের মিডিয়া পার্টনার নাইন ও আনলিমিটেড ছাড়া মেন্টাল ফিটনেস জিম সম্ভব হতো না।</p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <button onClick={() => onNavigate('public')} className="bg-rose-600 text-white px-8 py-3 rounded font-bold uppercase tracking-wide hover:bg-rose-700 transition mb-8">
              জিমে প্রবেশ করুন (ফ্রি)
            </button>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-left md:text-right">
              <a href="#" className="hover:text-white transition">আমাদের সম্পর্কে</a>
              <a href="#" className="hover:text-white transition">যোগাযোগ করুন</a>
              <a href="#" className="hover:text-white transition">মানসিক ফিটনেস চেক-ইন</a>
              <a href="#" className="hover:text-white transition">বিএইচএ ফাউন্ডেশন</a>
              <a href="#" className="hover:text-white transition">মানসিক স্বাস্থ্য নিয়ে কথা বলা</a>
              <a href="#" className="hover:text-white transition">বিএইচএ-তে দান করুন</a>
              <a href="#" className="hover:text-white transition">আপনার প্রিয়জনকে সাহায্য করুন</a>
              <a href="#" className="hover:text-white transition">এখনই সাহায্য প্রয়োজন?</a>
              <a href="#" className="hover:text-white transition">সাধারণ জিজ্ঞাসা</a>
              <a href="#" className="hover:text-white transition">মানসিক ফিটনেসের বিজ্ঞান</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <p className="font-bold text-white mb-4">আমাদের সাথে যুক্ত থাকুন</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <p>আমরা যে ভূমিতে কাজ করি, বাস করি এবং খেলাধুলা করি, তার ঐতিহ্যবাহী রক্ষকদের প্রতি আমরা সম্মান ও শ্রদ্ধা জানাই।</p>
          
          <p className="text-xs leading-relaxed">আমাদের মেন্টাল ফিটনেস জিমের তথ্য চিকিৎসা পরামর্শ, রোগ নির্ণয় বা চিকিৎসার বিকল্প হিসেবে ব্যবহার করার উদ্দেশ্যে নয়। বিএইচএ কোনো কাউন্সেলিং বা ক্রাইসিস সাপোর্ট সার্ভিস প্রদান করে না। আপনি যেকোনো সময় 01779554391 নম্বরে কান পেতে রই-তে কল করে গোপনীয় 1-on-1 সাপোর্ট এবং পরামর্শের জন্য মানসিক স্বাস্থ্য পেশাদারদের সাথে যোগাযোগ করতে পারেন। আপনার পরিচিত কেউ যদি মানসিক কষ্টে থাকে, অনুগ্রহ করে কান পেতে রই-এর সাথে যোগাযোগ করুন, যারা আপনার কথা শুনতে এবং সাপোর্ট দিতে প্রস্তুত। কারো জীবন বিপন্ন হলে ৯৯৯ নম্বরে কল করুন।</p>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-800">
            <p>কপিরাইট © ২০২৬ বিএইচএ ফাউন্ডেশন। সর্বস্বত্ব সংরক্ষিত। মেন্টাল ফিটনেস জিম লোগো একটি নিবন্ধিত ট্রেডমার্ক।</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">গোপনীয়তা নীতি</a>
              <a href="#" className="hover:text-white transition">শর্তাবলী</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
