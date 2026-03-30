import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  PlusSquare, 
  MessageCircle, 
  User, 
  ArrowLeft, 
  Camera, 
  Video, 
  Check, 
  X, 
  History,
  MapPin,
  ShieldCheck,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
      <Link to="/" className={cn("flex flex-col items-center gap-1", isActive("/") ? "text-primary" : "text-gray-400")}>
        <Home size={24} />
        <span className="text-[10px] font-medium uppercase tracking-wider">Feed</span>
      </Link>
      <Link to="/post" className={cn("flex flex-col items-center gap-1", isActive("/post") ? "text-primary" : "text-gray-400")}>
        <PlusSquare size={24} />
        <span className="text-[10px] font-medium uppercase tracking-wider">Post</span>
      </Link>
      <Link to="/chats" className={cn("flex flex-col items-center gap-1", isActive("/chats") ? "text-primary" : "text-gray-400")}>
        <MessageCircle size={24} />
        <span className="text-[10px] font-medium uppercase tracking-wider">Chats</span>
      </Link>
      <Link to="/profile" className={cn("flex flex-col items-center gap-1", isActive("/profile") ? "text-primary" : "text-gray-400")}>
        <User size={24} />
        <span className="text-[10px] font-medium uppercase tracking-wider">Profile</span>
      </Link>
    </nav>
  );
};

const Header = ({ title, showBack = false }: { title: string; showBack?: boolean }) => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 px-4 py-4 flex items-center gap-4 border-b border-gray-50">
      {showBack && (
        <button onClick={() => navigate(-1)} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
      )}
      <h1 className="text-xl font-bold tracking-tight text-primary uppercase">{title}</h1>
    </header>
  );
};

// --- Pages ---

const FeedPage = () => {
  const [items] = useState([
    { id: 1, user: "Alex", item: "Football", video: "https://picsum.photos/seed/football/400/700", views: "1.2k", category: "Sports" },
    { id: 2, user: "Sarah", item: "Vintage Jacket", video: "https://picsum.photos/seed/jacket/400/700", views: "850", category: "Fashion" },
    { id: 3, user: "Mike", item: "Gaming Console", video: "https://picsum.photos/seed/gaming/400/700", views: "2.4k", category: "Tech" },
  ]);

  const [bidModal, setBidModal] = useState<number | null>(null);
  const [bidSuccess, setBidSuccess] = useState(false);

  return (
    <div className="pb-20 bg-ink min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center pointer-events-none">
        <h1 className="text-3xl font-display uppercase italic text-white tracking-tighter pointer-events-auto">
          Swap<span className="text-primary">Snap</span>
        </h1>
        <div className="flex gap-2 pointer-events-auto">
          <button className="w-10 h-10 glass rounded-full flex items-center justify-center text-white">
            <MapPin size={18} />
          </button>
        </div>
      </header>

      <div className="snap-y snap-mandatory h-screen overflow-y-scroll scrollbar-hide">
        {items.map((item) => (
          <div key={item.id} className="snap-start h-screen relative bg-black flex items-center justify-center overflow-hidden">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              src={item.video} 
              alt={item.item} 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

            <div className="absolute bottom-12 left-8 right-8 text-white space-y-6">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-gray-300 text-[10px] font-bold uppercase tracking-widest">
                    <Video size={12} />
                    {item.views} views
                  </div>
                </div>
                <h2 className="text-5xl font-display uppercase italic leading-none tracking-tighter">
                  {item.item}
                </h2>
              </motion.div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center font-display text-xl italic">
                    {item.user[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm tracking-tight">@{item.user}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Verified Swapper</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setBidModal(item.id)}
                    className="bg-primary text-white px-8 py-4 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs shadow-2xl shadow-primary/40 hover:scale-105 transition-transform active:scale-95"
                  >
                    Visual Bid
                  </button>
                </div>
              </div>
            </div>

            {/* Side Actions */}
            <div className="absolute right-6 bottom-32 flex flex-col gap-6">
              <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <PlusSquare size={24} />
              </button>
              <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <MessageCircle size={24} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {bidModal && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/80 backdrop-blur-md p-4">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[48px] p-10 space-y-8 neo-shadow"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-display uppercase italic tracking-tighter">Visual Bid</h2>
                <button onClick={() => setBidModal(null)} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <X size={20} />
                </button>
              </div>

              {!bidSuccess ? (
                <div className="space-y-8">
                  <p className="text-gray-500 font-medium leading-relaxed">
                    Capture the essence of your trade. Take a photo of what you're willing to give in exchange.
                  </p>
                  <div className="aspect-square bg-gray-50 rounded-[40px] flex flex-col items-center justify-center border-4 border-dashed border-gray-200 gap-6 group cursor-pointer hover:border-primary/20 transition-colors">
                    <div className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center text-gray-300 group-hover:text-primary transition-colors">
                      <Camera size={40} />
                    </div>
                    <span className="font-black uppercase tracking-[0.2em] text-xs text-gray-400">Open Camera</span>
                  </div>
                  <button 
                    onClick={() => setBidSuccess(true)}
                    className="w-full bg-ink text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] shadow-2xl shadow-ink/20 hover:bg-primary transition-all active:scale-95"
                  >
                    Send Bid
                  </button>
                </div>
              ) : (
                <div className="text-center py-12 space-y-6">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-2xl shadow-green-500/30"
                  >
                    <Check size={48} />
                  </motion.div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display uppercase italic tracking-tighter">Bid Dispatched</h3>
                    <p className="text-gray-500 font-medium">The owner will review your offer and notify you if it's a match.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setBidModal(null);
                      setBidSuccess(false);
                    }}
                    className="w-full bg-ink text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em]"
                  >
                    Got it
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PostPage = () => {
  const [step, setStep] = useState(1);
  const [recording, setRecording] = useState(false);

  return (
    <div className="pb-20 min-h-screen bg-paper">
      <header className="p-6 flex items-center gap-6">
        <Link to="/" className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-display uppercase italic tracking-tighter">New Swap</h1>
      </header>

      <div className="px-6 max-w-md mx-auto">
        {step === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white p-10 rounded-[48px] shadow-2xl shadow-ink/5 border border-gray-100 text-center space-y-8">
              <div className="space-y-2">
                <h2 className="text-4xl font-display uppercase italic tracking-tighter">Capture</h2>
                <p className="text-gray-500 font-medium">Record a 5-second video showing your item in action.</p>
              </div>
              
              <div className="relative aspect-[9/16] bg-ink rounded-[40px] overflow-hidden flex items-center justify-center group">
                {!recording ? (
                  <button 
                    onClick={() => setRecording(true)}
                    className="w-24 h-24 bg-primary rounded-full border-8 border-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  >
                    <div className="w-8 h-8 bg-white rounded-full" />
                  </button>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/40 backdrop-blur-sm">
                    <div className="w-24 h-24 bg-transparent border-8 border-primary rounded-full animate-pulse flex items-center justify-center">
                      <div className="w-8 h-8 bg-primary rounded-sm" />
                    </div>
                    <span className="text-white font-black uppercase tracking-[0.3em] animate-pulse text-sm">Recording</span>
                    <button 
                      onClick={() => {
                        setRecording(false);
                        setStep(2);
                      }}
                      className="mt-4 bg-white text-ink px-10 py-3 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl"
                    >
                      Stop
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="bg-white p-10 rounded-[48px] shadow-2xl shadow-ink/5 border border-gray-100 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                  <Check size={32} />
                </div>
                <h2 className="text-3xl font-display uppercase italic tracking-tighter">Details</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Item Identity</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Vintage Denim Jacket" 
                    className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-0 transition-all outline-none font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Category</label>
                  <select className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-0 transition-all outline-none font-medium appearance-none">
                    <option>Fashion</option>
                    <option>Sports</option>
                    <option>Tech</option>
                    <option>Art</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => setStep(3)}
                className="w-full bg-ink text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] shadow-2xl shadow-ink/20 hover:bg-primary transition-all active:scale-95"
              >
                Post to Feed
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 pt-12"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-2xl shadow-green-500/30"
            >
              <Check size={64} />
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-5xl font-display uppercase italic tracking-tighter">Live!</h2>
              <p className="text-gray-500 font-medium text-lg">Your swap is now visible to the community.</p>
            </div>
            <Link to="/" className="inline-block bg-ink text-white px-12 py-6 rounded-3xl font-bold uppercase tracking-[0.3em] shadow-2xl shadow-ink/20">
              Back to Feed
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const ProfilePage = () => {
  return (
    <div className="pb-20 min-h-screen bg-paper">
      <header className="p-8 space-y-8">
        <div className="flex justify-between items-start">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-32 h-32 bg-white rounded-[40px] shadow-2xl shadow-ink/5 border border-gray-100 flex items-center justify-center font-display text-5xl italic text-primary"
          >
            FC
          </motion.div>
          <button className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
            <Settings size={20} />
          </button>
        </div>
        
        <div className="space-y-2">
          <h1 className="editorial-title title-skew text-5xl">
            Farxiyo <span className="text-primary">Ciise</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">Member since March 2026</p>
        </div>
      </header>

      <div className="px-8 space-y-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-1">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Successful Swaps</p>
            <p className="text-3xl font-display italic">12</p>
          </div>
          <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-1">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Trust Score</p>
            <p className="text-3xl font-display italic text-green-500">98%</p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-display uppercase italic tracking-tighter">My Collection</h2>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-gray-100 rounded-[32px] overflow-hidden relative group cursor-pointer">
                <img 
                  src={`https://picsum.photos/seed/item${i}/300/400`} 
                  alt="Item" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatsPage = () => {
  const chats = [
    { id: 1, user: "Alex", lastMsg: "Hey, I love that football! Still available?", time: "2m ago", unread: true },
    { id: 2, user: "Sarah", lastMsg: "The jacket fits perfectly, thanks!", time: "1h ago", unread: false },
    { id: 3, user: "Mike", lastMsg: "Where should we meet for the swap?", time: "3h ago", unread: false },
  ];

  return (
    <div className="pb-20 min-h-screen bg-paper">
      <header className="p-8 space-y-2">
        <h1 className="editorial-title title-skew text-5xl">
          Messages
        </h1>
        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">Active Negotiations</p>
      </header>

      <div className="px-8 space-y-4">
        {chats.map((chat) => (
          <motion.div 
            key={chat.id}
            whileHover={{ x: 10 }}
            className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-6 cursor-pointer relative overflow-hidden group"
          >
            {chat.unread && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />}
            
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center font-display text-2xl italic text-ink group-hover:bg-primary group-hover:text-white transition-colors">
              {chat.user[0]}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-lg tracking-tight">@{chat.user}</h3>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{chat.time}</span>
              </div>
              <p className="text-gray-500 text-sm truncate font-medium">{chat.lastMsg}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

const LandingPage = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <div className="min-h-screen bg-paper flex flex-col items-center justify-center p-8 text-center space-y-16 overflow-hidden relative">
      {/* Background Accent */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700" />

      <motion.div 
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 12 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-40 h-40 bg-primary rounded-[48px] flex items-center justify-center shadow-2xl shadow-primary/30 relative z-10"
      >
        <Camera size={80} className="text-white -rotate-12" />
      </motion.div>
      
      <div className="space-y-6 relative z-10">
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="editorial-title title-skew"
        >
          Swap<span className="text-primary">Snap</span>
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-500 max-w-[320px] mx-auto font-medium leading-relaxed text-lg"
        >
          The visual-only marketplace. <br />
          <span className="text-ink font-bold">Trade items with videos, not money.</span>
        </motion.p>
      </div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-sm space-y-6 relative z-10"
      >
        <button 
          onClick={onGetStarted}
          className="w-full bg-ink text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] shadow-2xl shadow-ink/20 hover:bg-primary transition-all active:scale-95 group flex items-center justify-center gap-4"
        >
          Get Started
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowLeft className="rotate-180" size={20} />
          </motion.div>
        </button>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-gray-200" />
          <p className="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em]">
            Join 10,000+ Swappers
          </p>
          <div className="h-px w-8 bg-gray-200" />
        </div>
      </motion.div>
    </div>
  );
};

const AuthPage = ({ onAuthComplete }: { onAuthComplete: () => void }) => {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <div className="min-h-screen bg-paper flex flex-col md:flex-row">
      <div className="flex-1 p-8 md:p-16 flex flex-col justify-center space-y-12 bg-white">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="space-y-4"
        >
          <h2 className="editorial-title title-skew text-4xl md:text-6xl">
            {isSignUp ? "Join the" : "Welcome"} <br />
            <span className="text-primary">{isSignUp ? "Community" : "Back"}</span>
          </h2>
          <p className="text-gray-500 font-medium text-lg">
            {isSignUp ? "Create your trust profile to start swapping." : "Sign in to continue your trades."}
          </p>
        </motion.div>

        <div className="space-y-6 max-w-md">
          {isSignUp && (
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Farxiyo Ciise" 
                className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-0 transition-all outline-none font-medium"
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="hello@swapsnap.com" 
              className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-0 transition-all outline-none font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-0 transition-all outline-none font-medium"
            />
          </div>
        </div>

        <div className="space-y-6 max-w-md">
          <button 
            onClick={onAuthComplete}
            className="w-full bg-ink text-white py-6 rounded-3xl font-bold uppercase tracking-[0.3em] shadow-2xl shadow-ink/20 hover:bg-primary transition-all active:scale-95"
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </button>

          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="w-full text-center text-sm font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-widest"
          >
            {isSignUp ? "Already have an account? Sign In" : "New here? Create an account"}
          </button>
        </div>
      </div>
      
      <div className="hidden md:flex flex-1 bg-ink items-center justify-center p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        </div>
        <div className="relative z-10 text-white text-center space-y-8">
          <div className="w-32 h-32 bg-white/10 backdrop-blur-xl rounded-[40px] flex items-center justify-center mx-auto border border-white/20">
            <ShieldCheck size={64} className="text-primary" />
          </div>
          <h3 className="text-4xl font-display uppercase italic">Verified Swaps</h3>
          <p className="text-gray-400 max-w-xs mx-auto">Every user is verified to ensure a safe and trustworthy community for everyone.</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [showAuth, setShowAuth] = useState(false);

  if (!user) {
    if (showAuth) {
      return <AuthPage onAuthComplete={() => setUser({ name: "User" })} />;
    }
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  return (
    <Router>
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden">
        <Routes>
          <Route path="/" element={<FeedPage />} />
          <Route path="/post" element={<PostPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/chats" element={<ChatsPage />} />
        </Routes>
        <Navbar />
      </div>
    </Router>
  );
}
