import React, { useState } from 'react';
import { Home, Bell, UserCircle, Menu, X, Settings, LogOut, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-[100] transition-all duration-300 w-full border-b ${
            scrolled 
            ? 'bg-white/80 backdrop-blur-xl border-slate-200 py-3 shadow-md' 
            : 'bg-primary border-white/10 py-5'
        }`}>
            <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex justify-between items-center h-16">
                {/* Logo & Search */}
                <div className="flex items-center gap-10 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg transition-colors ${scrolled ? 'bg-primary' : 'bg-white'}`}>
                            <img 
                                src="/images/STEMlogo.png" 
                                alt="STEM logo" 
                                className={`h-6 md:h-7 w-auto transition-all ${scrolled ? 'brightness-0 invert' : ''}`}
                                onError={(e) => { e.target.src = 'https://picsum.photos/40/40'; }} 
                            />
                        </div>
                        <div className={`flex flex-col ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                            <h1 className="text-lg md:text-xl font-black tracking-tighter uppercase font-outfit leading-none">
                                Teacher<span className={scrolled ? 'text-primary' : 'text-accent'}>Portal</span>
                            </h1>
                            <span className={`text-[9px] font-bold uppercase tracking-[0.2em] opacity-60 ${scrolled ? 'text-slate-500' : 'text-white'}`}>Admin Interface</span>
                        </div>
                    </div>

                    {/* Search Bar - Desktop */}
                    <div className="hidden lg:flex items-center relative group">
                        <input 
                            type="text" 
                            placeholder="Find resources..."
                            className={`pl-6 pr-10 py-3.5 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 border-none w-72 ${
                                scrolled 
                                ? 'bg-slate-100 text-slate-800 focus:ring-primary/10' 
                                : 'bg-white/20 text-white placeholder:text-white/70 focus:ring-white/30'
                            }`}
                        />
                        <Search className={`absolute right-4 size-4 transition-colors ${
                            scrolled ? 'text-slate-400 group-focus-within:text-primary' : 'text-white/70 group-focus-within:text-white'
                        }`} />
                    </div>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-2">
                    {[
                        { icon: Home, label: 'Dashboard', id: 'home' },
                        { icon: Bell, label: 'Alerts', id: 'alerts', badge: true },
                        { icon: Settings, label: 'Settings', id: 'settings' }
                    ].map((item) => (
                        <motion.a 
                            key={item.id}
                            whileHover={{ y: -1 }}
                            href="#" 
                            className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all relative ${scrolled ? 'text-slate-600 hover:text-primary' : 'text-white hover:bg-white/5'}`}
                        >
                            <item.icon size={16} />
                            {item.label}
                            {item.badge && <span className="absolute top-1 right-2.5 w-1.5 h-1.5 bg-accent rounded-full ring-2 ring-white"></span>}
                        </motion.a>
                    ))}
                    
                    <div className="h-4 w-[1px] bg-slate-200 mx-3 hidden lg:block opacity-20"></div>

                    <button 
                        className={`flex items-center gap-2.5 px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-sm ${scrolled ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-white text-primary hover:bg-slate-50'}`}
                    >
                        <UserCircle size={18} />
                        Teacher Account
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`p-2.5 rounded-lg transition-all border ${scrolled ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-white/10 border-white/20 text-white'}`}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl p-6 space-y-2"
                    >
                        {[
                            { icon: Home, label: 'Overview' },
                            { icon: Bell, label: 'Notifications' },
                            { icon: Settings, label: 'Portal Preferences' },
                            { icon: UserCircle, label: 'Teacher Account' },
                            { icon: LogOut, label: 'Sign Out', red: true }
                        ].map((item, i) => (
                            <a 
                                key={i}
                                href="#" 
                                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${item.red ? 'hover:bg-red-50 text-red-600' : 'hover:bg-slate-50 text-slate-700'}`}
                            >
                                <item.icon size={18} className={item.red ? 'text-red-500' : 'text-slate-400'} />
                                <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;