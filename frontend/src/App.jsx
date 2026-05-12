import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import { motion, AnimatePresence, color } from 'framer-motion';
import {
    User, Calendar, MessageSquare, Newspaper, History,
    ArrowRight, Award, TrendingUp, BookOpen, Clock,
    ChevronRight, ChevronDown, ExternalLink, Mail, PieChart, Star,
    Settings, LogOut, Wind, Lightbulb, PenTool, Armchair, Plus, Info,
    AlertTriangle, Trophy
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell, AreaChart, Area
} from 'recharts';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Professional Motion Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

function App() {
    const staffMembers = useMemo(() => {
        const core = [
            { name: "Dr. Jane Doe", role: "Dept Head", photo: "/images/teacher-photo.jpg", status: "Teaching", dept: "Robotics", level: 1 },
            { name: "Prof. Mark Miller", role: "Academic Lead", photo: "/images/staff-1.jpg", status: "In Office", dept: "AI Ethics", level: 1 },
            { name: "Mrs. Sarah Davis", role: "Curriculum Dev", photo: "/images/campus.jpg", status: "In Office", dept: "Adv. Calculus", level: 1 },
            { name: "Dr. Smith", role: "Senior Faculty", photo: "/images/campus.jpg", status: "Remote", dept: "Quantum Physics", level: 2 },
            { name: "Dr. Wilson", role: "Research Lead", photo: "/images/campus.jpg", status: "Teaching", dept: "Bio-Engineering", level: 2 }
        ];

        const firstNames = ["James", "Maria", "Robert", "Elena", "Liam", "Sofia", "Hiroshi", "Amara", "Carlos", "Svetlana"];
        const lastNames = ["Chen", "Garcia", "Wong", "Patel", "Muller", "O'Connor", "Silva", "Ivanov", "Kim", "Taylor"];
        const roles = ["Instructor", "Assistant Prof", "Lab Tech", "Guest Lecturer", "Admin Coordinator"];
        const depts = ["Mechatronics", "Neural Networks", "Data Science", "Aero-Eng", "Cybersecurity"];
        const statuses = ["In Office", "Remote", "Teaching", "On Leave"];

        const randomStaff = Array.from({ length: 95 }, (_, i) => ({
            name: `${firstNames[i % 10]} ${lastNames[(i + 3) % 10]}`,
            role: roles[i % 5],
            photo: `https://i.pravatar.cc/150?u=staff${i}`,
            status: statuses[i % 4],
            dept: depts[i % 5],
            level: 3 + (i % 2) // Lower level ranks
        }));

        return [...core, ...randomStaff].sort((a, b) => a.level - b.level);
    }, []);

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);
    const [visibleStaffCount, setVisibleStaffCount] = useState(16);
    const [teacher, setTeacher] = useState({
        name: "Dr. Jane Doe",
        school: "Academic Center of Excellence",
        subject: "Advanced Robotics & AI",
        yearsExperience: 15,
        totalCredits: 38,
        profilePhoto: "/images/teacher-photo.jpg"
    });

    // Mock States for new modules
    const [workshops, setWorkshops] = useState([]);
    const [messages, setMessages] = useState([]);
    const [news, setNews] = useState([]);
    const [history, setHistory] = useState([]);

    // NEW: Asset Maintenance State
    const [maintenanceItems, setMaintenanceItems] = useState([
        { id: 'fan', name: 'Fan', count: 42, icon: 'Wind' },
        { id: 'tube', name: 'Tubelight', count: 128, icon: 'Lightbulb' },
        { id: 'write_bench', name: 'Writing Bench', count: 350, icon: 'PenTool' },
        { id: 'sit_bench', name: 'Sitting Bench', count: 350, icon: 'Armchair' },
        { id: 'chairs', name: 'Chairs', count: 850, icon: 'Trash2' } // Fallback icons
    ]);

    // NEW: Talented Students Analytics
    const talentedStudents = useMemo(() => ([
        { category: 'Study', name: 'Alice Johnson', score: 99, trend: '+2%' },
        { category: 'Sports', name: 'Marcus Brown', score: 95, trend: 'MVP' },
        { category: 'Drawing', name: 'Elena Vance', score: 98, trend: 'Artist' },
        { category: 'Speech', name: 'Sarah Connor', score: 97, trend: 'Debater' },
        { category: 'Workshop', name: 'Kyle Reese', score: 96, trend: 'Innovator' }
    ]), []);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: PieChart },
        { id: 'classes', label: 'Classes', icon: BookOpen },
        { id: 'students', label: 'Students', icon: User },
        { id: 'attendance', label: 'Attendance', icon: Clock },
        { id: 'assignments', label: 'Assignments', icon: ExternalLink },
        { id: 'exams', label: 'Exams & Grades', icon: Award },
        { id: 'announcements', label: 'Notices', icon: Newspaper },
        { id: 'communication', label: 'Messages', icon: MessageSquare },
        { id: 'reports', label: 'Analytics', icon: TrendingUp },
        { id: 'resources', label: 'Maintenance', icon: Settings },
        { id: 'settings', label: 'About & Help', icon: Mail },
    ];

    // Performance Metrics (Mock Data)
    const performanceData = useMemo(() => [
        { subject: 'Robotics', teacher: 'Dr. Jane', passRate: 98 },
        { subject: 'AI Ethics', teacher: 'Prof. Miller', passRate: 92 },
        { subject: 'Quantum Physics', teacher: 'Dr. Smith', passRate: 88 },
        { subject: 'Adv. Calculus', teacher: 'Mrs. Davis', passRate: 95 },
        { subject: 'Bio-Engineering', teacher: 'Dr. Wilson', passRate: 91 },
    ], []);

    useEffect(() => {
        // Simulating Auth & Data Fetch
        setTimeout(() => {
            setLoading(false);
            setWorkshops([
                { id: 1, title: "Robotics & Microcontrollers", description: "Hands-on integration of Arduino in physics.", imageUrl: "/images/upcoming-workshop.jpg", date: "Oct 24", time: "10:00 AM" },
                { id: 2, title: "AI-Driven Pedagogy", description: "Leveraging LLMs for personalized plans.", imageUrl: "/images/upcoming-workshop.jpg", date: "Nov 02", time: "02:00 PM" }
            ]);
            setMessages([
                { id: 1, sender: "Directorate", content: "School Holiday: Oct 30 - Winter Break Prep.", type: "Holiday", priority: "Normal" },
                { id: 2, sender: "Safety Team", content: "EMERGENCY: Fire Drill scheduled for tomorrow 09:00 AM.", type: "Emergency", priority: "Critical" }
            ]);
            setNews([
                { title: "National Robotics Competition", category: "Competition", date: "Dec 15" },
                { title: "Annual Science Fair 2024", category: "Events", date: "Nov 20" },
                { title: "Physics Innovation Workshop", category: "Workshops", date: "Oct 28" }
            ]);
            setHistory([
                { title: "Quantum Computing Basics", date: "2024-03-01" },
                { title: "AI Ethics", date: "2024-01-15" }
            ]);
        }, 1200);
    }, []);

    if (loading) return (
        <div className="flex flex-col justify-center items-center h-screen bg-slate-900 gap-6">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-primary border-t-white rounded-xl"></motion.div>
            <div className="flex flex-col items-center">
                <h2 className="text-xl font-black text-white font-outfit uppercase tracking-[0.3em] mb-1">Authenticating</h2>
                <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Secure Handshake • Teacher Portal v4.2</p>
            </div>
        </div>
    );

    if (!isAuthenticated) return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full min-h-[600px] bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] shadow-2xl relative z-10 flex flex-col justify-center">
                <div className="flex flex-col items-center mb-12">
                    <div className="p-4 bg-primary rounded-2xl mb-8 shadow-xl shadow-primary/20">
                        <img src="/images/STEMlogo.png" className="h-12 brightness-0 invert" alt="STEM" />
                    </div>
                    <h1 className="text-3xl font-black text-white font-outfit uppercase tracking-tighter">Login Required</h1>
                    <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.3em] mt-3">Accessing Academic Records</p>
                </div>
                <div className="space-y-8">
                    <div className="space-y-4">
                        <input type="email" placeholder="Teacher ID / Email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold placeholder:text-slate-600" defaultValue="admin@teacher.edu" />
                        <input type="password" placeholder="Passcode" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold placeholder:text-slate-600" defaultValue="••••••••" />
                    </div>
                    <button onClick={() => setIsAuthenticated(true)}
                        className="w-full bg-primary text-white py-5 rounded-2xl font-black text-[12px] uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                        Initiate Secure Access
                    </button>
                    <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-widest pt-6 border-t border-white/5">
                        <a href="#" className="hover:text-primary transition-colors">Forgot Portal Access?</a>
                        <span>v4.2.0 • PRO-BUILD</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar Module */}
            <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 sticky top-0 h-screen overflow-y-auto z-[101]">
                <div className="p-8 border-b border-slate-100 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-1.5 bg-primary rounded-lg">
                            <img src="/images/STEMlogo.png" className="h-6 brightness-0 invert" alt="STEM" />
                        </div>
                        <h2 className="text-lg font-black font-outfit tracking-tighter uppercase text-slate-800 leading-none">
                            Admin<span className="text-primary">Portal</span>
                        </h2>
                    </div>
                </div>

                <nav className="flex-grow px-6 space-y-1">
                    {menuItems.map((item) => (
                        <button key={item.id} onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === item.id
                                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                                }`}>
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-100">
                    <button onClick={() => setIsAuthenticated(false)}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl border border-red-100 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-100 transition-colors">
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Workspace Area */}
            <main className="flex-grow flex flex-col min-w-0 h-screen overflow-y-auto">
                <Header />

                <div className="max-w-[1440px] w-full mx-auto px-6 md:px-10 py-10">
                    <AnimatePresence mode="wait">
                        {activeTab === 'dashboard' && (
                            <motion.div key="dashboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                                {/* Hero Grid */}
                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                    <section className="xl:col-span-2 relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-xl p-8 md:p-12 min-h-[380px] flex flex-col justify-center">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary-dark/40 to-transparent z-10"></div>
                                        <div className="absolute top-0 right-0 w-full h-full bg-[url('/images/campus.jpg')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
                                        <div className="relative z-20 space-y-6">
                                            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white font-black text-[9px] uppercase tracking-widest">
                                                Overview Analytics
                                            </div>
                                            <h2 className="text-4xl md:text-5xl font-black font-outfit leading-tight" style={{ color: '#ef4444' }}>WELCOME, {teacher.name}</h2>
                                            <p className="text-slate-300 max-w-lg">Manage your classes, track student progress, and organize materials from your central workspace.</p>
                                        </div>
                                    </section>

                                    <aside className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-left flex flex-col justify-between">
                                        <div className="space-y-6">
                                            <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                                                <Star className="text-primary" size={24} fill="currentColor" />
                                                <h3 className="text-base font-black text-slate-800 font-outfit uppercase tracking-tighter leading-none">Quick Stats</h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-4">
                                                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl transition-all hover:bg-slate-100">
                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Attendance Avg</span>
                                                    <span className="text-sm font-black text-slate-900 border-b-2 border-emerald-500/30 pb-0.5">92.4%</span>
                                                </div>
                                                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl transition-all hover:bg-slate-100">
                                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-left">Internal Flags</span>
                                                    <span className="text-sm font-black text-slate-900 border-b-2 border-primary/30 pb-0.5">12 Cases</span>
                                                </div>
                                                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-left space-y-2 group transition-all hover:bg-amber-100/50">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-[9px] font-black text-amber-700 uppercase tracking-widest">Critical Attendance Alert</span>
                                                        <span className="text-xs font-black text-amber-700">74.2%</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                                                        <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter">Prof. James Muller</span>
                                                    </div>
                                                    <p className="text-[8px] font-bold text-amber-600 uppercase tracking-widest opacity-60">Trailing 6-Month Review Period</p>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="bg-slate-900 text-white w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest mt-6">Generate Full Report</button>
                                    </aside>
                                </div>

                                {/* Analytics Hub */}
                                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="text-left font-bold">
                                            <h3 className="text-xl font-black text-slate-800 font-outfit uppercase tracking-tighter">Departmental Performance</h3>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Pass percentage by lead teacher & subject</p>
                                        </div>
                                        <TrendingUp className="text-primary" size={24} />
                                    </div>
                                    <div className="h-[300px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={performanceData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontWeight: 700, fontSize: 10 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <Tooltip
                                                    cursor={{ fill: '#f8fafc' }}
                                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                                    labelClassName="font-black text-slate-800 text-xs mb-1"
                                                    formatter={(value, name, props) => [`${value}%`, `Lead: ${props.payload.teacher}`]}
                                                />
                                                <Bar dataKey="passRate" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40}>
                                                    {performanceData.map((entry, index) => <Cell key={`cell-${index}`} fill="#10b981" />)}
                                                </Bar>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </section>

                                {/* At-Risk Analysis (Fail Rates) */}
                                <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                                    <div className="flex items-center justify-between mb-10">
                                        <div className="text-left font-bold">
                                            <h3 className="text-xl font-black text-slate-800 font-outfit uppercase tracking-tighter">At-Risk Analysis</h3>
                                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mt-1">Highest Failure Rates by Dept & Instructor</p>
                                        </div>
                                        <Award className="text-red-500 opacity-20" size={24} />
                                    </div>
                                    <div className="h-[300px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={performanceData.map(d => ({ ...d, failRate: 100 - d.passRate }))}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontWeight: 700, fontSize: 10 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                                <Tooltip
                                                    cursor={{ fill: '#fef2f2' }}
                                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                                    labelClassName="font-black text-slate-800 text-xs mb-1"
                                                    formatter={(value, name, props) => [`${value}% Failure`, `Lead: ${props.payload.teacher}`]}
                                                />
                                                <Bar dataKey="failRate" fill="#ef4444" radius={[8, 8, 0, 0]} barSize={40}>
                                                    {performanceData.map((entry, index) => <Cell key={`cell-${index}`} fill="#ef4444" />)}
                                                </Bar>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </section>

                                {/* Core Academic Team (100 Staff Members) */}
                                <section className="space-y-6">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                        <div className="text-left font-bold">
                                            <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                                <User size={14} className="text-primary" /> Staff Directory
                                            </h4>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">100 Faculty Records Synced</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="px-3 py-1 bg-slate-100 rounded-lg text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none">
                                                Total Faculty: {staffMembers.length}
                                            </div>
                                            <span className="text-[9px] font-black text-primary cursor-pointer hover:underline tracking-widest uppercase">Archive System</span>
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pr-2 custom-scrollbar">
                                            {staffMembers.slice(0, visibleStaffCount).map((staff, idx) => (
                                                <motion.div variants={itemVariants} initial="hidden" animate="visible" key={idx}
                                                    className={`bg-white p-5 rounded-3xl border transition-all group overflow-hidden relative flex items-center gap-4 ${staff.level <= 2 ? 'border-primary/20 shadow-md shadow-primary/5' : 'border-slate-100 hover:shadow-md hover:border-slate-200'}`}>

                                                    {staff.level <= 2 && (
                                                        <div className="absolute top-0 right-0 px-2 py-0.5 bg-primary/10 text-primary border-b border-l border-primary/20 text-[7px] font-black uppercase tracking-widest rounded-bl-xl">
                                                            Strategic Leadership
                                                        </div>
                                                    )}

                                                    <div className="relative shrink-0">
                                                        <img src={staff.photo} className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-opacity duration-300" alt={staff.name} />
                                                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${staff.status === 'In Office' ? 'bg-emerald-500' : staff.status === 'Teaching' ? 'bg-amber-500' : staff.status === 'Remote' ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                                                    </div>
                                                    <div className="text-left">
                                                        <h5 className={`font-black text-slate-800 font-outfit uppercase tracking-tighter leading-tight line-clamp-1 ${staff.level <= 2 ? 'text-[12px]' : 'text-[11px]'}`}>{staff.name}</h5>
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{staff.role}</p>
                                                        <div className="flex items-center gap-1.5 mt-1">
                                                            <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${staff.level <= 2 ? 'bg-primary text-white' : 'bg-primary/5 text-primary/60'}`}>{staff.dept}</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>

                                        {visibleStaffCount < staffMembers.length ? (
                                            <div className="flex justify-center pt-2">
                                                <button
                                                    onClick={() => setVisibleStaffCount(v => Math.min(v + 16, staffMembers.length))}
                                                    className="inline-flex items-center gap-3 px-12 py-4 bg-slate-100/50 text-slate-600 border border-slate-200 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary hover:text-white hover:border-primary transition-all hover:scale-[1.02] active:scale-[0.98] group"
                                                >
                                                    See More <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center pt-2 gap-4">
                                                <div className="h-[1px] w-full bg-slate-100"></div>
                                                <div className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full font-black text-[9px] uppercase tracking-widest">
                                                    <Award size={14} /> Full 100-Member Directory Synced
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </section>
                            </motion.div>
                        )}

                        {activeTab !== 'dashboard' && (
                            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-8">
                                {activeTab === 'classes' || activeTab === 'students' || activeTab === 'attendance' || activeTab === 'assignments' || activeTab === 'exams' ? (
                                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                        {/* Table Module A */}
                                        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                                            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Primary {activeTab} Records</h3>
                                                <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest">Live Sync</div>
                                            </div>
                                            <div className="p-0 overflow-x-auto">
                                                <table className="w-full text-left border-collapse">
                                                    <thead className="bg-slate-50">
                                                        <tr>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Reference ID</th>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Subject/Name</th>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Status</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-50">
                                                        {[1, 2, 3, 4].map(i => (
                                                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                                                <td className="p-5 text-[10px] font-bold text-slate-500">#{activeTab.slice(0, 2).toUpperCase()}-00{i}</td>
                                                                <td className="p-5 text-[11px] font-black text-slate-800 uppercase tracking-tight">Active Academic Row {i}</td>
                                                                <td className="p-5">
                                                                    <span className="px-2 py-1 bg-slate-100 rounded-full text-[8px] font-black text-slate-600 uppercase tracking-widest">Verified</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        {/* Table Module B */}
                                        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                                            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">Departmental Overlays</h3>
                                                <div className="px-3 py-1 bg-primary/5 text-primary rounded-lg text-[8px] font-black uppercase tracking-widest">Draft System</div>
                                            </div>
                                            <div className="p-0 overflow-x-auto">
                                                <table className="w-full text-left border-collapse">
                                                    <thead className="bg-slate-50">
                                                        <tr>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Category</th>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Lead Staff</th>
                                                            <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Assessment</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-50">
                                                        {[1, 2, 3, 4].map(i => (
                                                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                                                <td className="p-5 text-[10px] font-bold text-slate-500">{activeTab.toUpperCase()} TYPE {i}</td>
                                                                <td className="p-5 text-[11px] font-black text-slate-800 uppercase tracking-tight">Lead Research Associate</td>
                                                                <td className="p-5">
                                                                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                                                        <div className="bg-primary h-full rounded-full" style={{ width: `${80 + i * 5}%` }}></div>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                ) : activeTab === 'announcements' ? (
                                    <div className="space-y-10">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            {/* Column Category */}
                                            {['Upcoming Events', 'Competitions', 'Workshops'].map(cat => (
                                                <div key={cat} className="space-y-6">
                                                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                                                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                                                        <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-800">{cat}</h3>
                                                    </div>
                                                    {[1, 2].map(i => (
                                                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden">
                                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                                                                <Trophy size={20} className="text-primary" />
                                                            </div>
                                                            <span className="text-[8px] font-black text-primary uppercase tracking-widest mb-2 block">Scheduled System</span>
                                                            <h4 className="text-sm font-black text-slate-800 font-outfit uppercase tracking-tighter mb-2 line-clamp-1">{cat.slice(0, -1)} #{i} Name</h4>
                                                            <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Official institution briefing and coordination protocols for {cat}.</p>
                                                            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
                                                                <Calendar size={12} className="text-slate-400" />
                                                                <span className="text-[9px] font-bold text-slate-500 tracking-widest">OCT 2{i}, 2024</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : activeTab === 'communication' ? (
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        <div className="space-y-6">
                                            <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-3">
                                                <AlertTriangle size={16} /> Emergency Updates
                                            </h3>
                                            {messages.filter(m => m.type === 'Emergency').map(m => (
                                                <div key={m.id} className="bg-red-50/50 border border-red-100 p-8 rounded-[2.5rem] relative">
                                                    <div className="absolute top-6 right-8 px-3 py-1 bg-red-500 text-white rounded-lg text-[8px] font-black uppercase tracking-widest animate-pulse">Critical</div>
                                                    <h4 className="text-[12px] font-black text-red-900 uppercase tracking-tighter mb-3">{m.sender}</h4>
                                                    <p className="text-[11px] font-bold text-red-800/80 leading-relaxed mb-4">{m.content}</p>
                                                    <button className="text-[9px] font-black text-red-600 uppercase tracking-widest hover:underline">Acknowledge Receipt</button>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-6">
                                            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-600 flex items-center gap-3">
                                                <Calendar size={16} /> Holiday Updates
                                            </h3>
                                            {messages.filter(m => m.type === 'Holiday').map(m => (
                                                <div key={m.id} className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-[2.5rem]">
                                                    <h4 className="text-[12px] font-black text-emerald-900 uppercase tracking-tighter mb-3">{m.sender}</h4>
                                                    <p className="text-[11px] font-bold text-emerald-800/80 leading-relaxed mb-4">{m.content}</p>
                                                    <button className="text-[9px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Save to Calendar</button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : activeTab === 'reports' ? (
                                    <div className="space-y-12">
                                        {/* Most Talented Students */}
                                        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                                            {talentedStudents.map(student => (
                                                <div key={student.category} className="bg-white p-6 rounded-[2rem] border border-slate-100 text-center space-y-3 hover:scale-[1.05] transition-all cursor-pointer">
                                                    <div className="mx-auto w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-2">
                                                        <Star size={18} fill="currentColor" />
                                                    </div>
                                                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{student.category} Talent</h4>
                                                    <p className="text-xs font-black text-slate-800 uppercase tracking-tighter">{student.name}</p>
                                                    <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black">{student.score}%</div>
                                                </div>
                                            ))}
                                        </div>
                                        {/* Top 100 Attendance Performer */}
                                        <div className="bg-slate-900 p-10 rounded-[3rem] relative overflow-hidden text-left">
                                            <div className="absolute top-0 right-0 w-[400px] h-full bg-primary/20 blur-[100px]"></div>
                                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-10">
                                                <div className="space-y-4">
                                                    <h3 className="text-2xl font-black text-white font-outfit uppercase tracking-tighter">Top 100 Attendance Performers</h3>
                                                    <p className="text-slate-400 text-xs max-w-lg leading-relaxed font-bold">Comprehensive analytical review of students maintaining 99%+ attendance across multiple academic domains including research hours and lab sessions.</p>
                                                    <div className="flex gap-4">
                                                        <div className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest">Active Report: Q4</div>
                                                        <div className="px-4 py-2 bg-emerald-500 rounded-xl text-[10px] font-black text-white uppercase tracking-widest">99.8% Success Floor</div>
                                                    </div>
                                                </div>
                                                <button className="px-10 py-4 bg-primary text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-primary/30 hover:scale-[1.05] transition-all shrink-0">Export 100 Records</button>
                                            </div>
                                        </div>
                                    </div>
                                ) : activeTab === 'resources' ? (
                                    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-6">
                                        {maintenanceItems.map(item => (
                                            <div key={item.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-6 text-left group">
                                                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                                    {item.id === 'fan' ? <Wind /> : item.id === 'tube' ? <Lightbulb /> : item.id === 'write_bench' ? <PenTool /> : item.id === 'sit_bench' ? <Armchair /> : <Settings />}
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-tighter mb-1">{item.name}</h4>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inventory: {item.count} Units</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button className="p-3 bg-slate-100 hover:bg-primary hover:text-white rounded-xl transition-all"><Plus size={16} /></button>
                                                    <select className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none flex-grow cursor-pointer">
                                                        <option>ADD QTY</option>
                                                        <option>10 UNITS</option>
                                                        <option>25 UNITS</option>
                                                        <option>50 UNITS</option>
                                                    </select>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : activeTab === 'settings' ? (
                                    <div className="max-w-4xl mx-auto space-y-12">
                                        <section className="text-left space-y-6">
                                            <div className="inline-flex items-center gap-3 text-primary">
                                                <Info size={24} />
                                                <h3 className="text-2xl font-black font-outfit uppercase tracking-tighter">About Admin Portal</h3>
                                            </div>
                                            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm leading-relaxed space-y-6">
                                                <p className="text-slate-600 font-bold text-[13px]">
                                                    The STEM Academy Admin Portal is a mission-critical platform designed for real-time pedagogical oversight and operational synchronization. This system provides lead educators with advanced tools for tracking student trajectory, managing institutional assets, and ensuring seamless departmental communication.
                                                </p>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                                                    <div className="space-y-4">
                                                        <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-800">Operational Mastery</h4>
                                                        <p className="text-[10px] text-slate-400 font-medium">Use the sidebar to oscillate between analytical reviews and asset management. Deploy new notices using the centralized broadcast system.</p>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-800">Secure Protocol</h4>
                                                        <p className="text-[10px] text-slate-400 font-medium">Always ensure you initiate the "Global Reset" or Logout protocol when leaving the workstation to protect sensitive academic datasets.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </section>
                                        <section className="bg-red-50 p-10 rounded-[3rem] border border-red-100 flex flex-col md:flex-row items-center justify-between gap-8">
                                            <div className="text-left space-y-2">
                                                <h3 className="text-xl font-black font-outfit text-red-900 uppercase tracking-tighter">Terminate Active Session</h3>
                                                <p className="text-[10px] font-bold text-red-700/60 uppercase tracking-widest">Session Cleanup & Cache Invalidation System</p>
                                            </div>
                                            <button onClick={() => setIsAuthenticated(false)} className="px-12 py-5 bg-red-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-red-200 hover:scale-[1.05] transition-all">
                                                Execute Logout
                                            </button>
                                        </section>
                                    </div>
                                ) : null}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <footer className="mt-auto py-8 border-t border-slate-100 px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    <span>© 2024 STEMTEACHERSNYC • ADMIN PORTAL v4.2</span>
                    <div className="flex gap-8">
                        <span className="text-slate-500">System Secure</span>
                        <span className="text-primary">Engineering Excellence</span>
                    </div>
                </footer>
            </main>
        </div>
    );
}

const Box = ({ size, className }) => <div className={className} style={{ width: size, height: size }}></div>;

export default App;