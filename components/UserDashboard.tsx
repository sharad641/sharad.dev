import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { database } from '../firebase';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Calendar, Clock, CheckCircle, Clock3, XCircle, ChevronRight, Terminal, Zap, Activity, Globe, Shield, FileText, Download, Cpu, Radio, Send, Paperclip, Smile, MoreVertical, Phone, Video, Mic, MicOff, Camera, CameraOff, X, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookingModal from './BookingModal';
import FeedbackModal from './FeedbackModal';
import ToastContainer from './ToastContainer';
import { useToast } from './useToast';
import ProjectJourney, { ProjectTimeline } from './ProjectJourney';
import { FinancialChart, ActivityChart, StatCard } from './DashboardAnalytics';
import ProjectRequestModal from './ProjectRequestModal';

interface Booking {
    id: string;
    topic: string;
    date: string;
    time: string;
    timestamp: string;
    status?: 'Pending' | 'Approved' | 'Completed' | 'Rejected';
    adminNotes?: string;
    userId?: string;
    email?: string;
}

interface Message {
    id: string;
    text: string;
    userId: string;
    timestamp: string;
    adminReply?: string;
    read?: boolean;
}

interface Project {
    id: string;
    userId: string;
    name: string;
    status: 'Initializing' | 'In Progress' | 'Review' | 'Deployed';
    progress: number;
    lastUpdate: string;
    repoUrl?: string;
    demoUrl?: string;
    currentPhase?: string;
    timeline?: Partial<ProjectTimeline>;
    paymentAmount?: number;
    paymentStatus?: 'Pending' | 'Paid';
    razorpayOrderId?: string;
}

const UserDashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [sendingMsg, setSendingMsg] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [systemStatus, setSystemStatus] = useState('OPERATIONAL');
    const [scanActive, setScanActive] = useState(false);
    const [isVideoCallActive, setIsVideoCallActive] = useState(false);
    const [incomingCall, setIncomingCall] = useState<{ id: string, callerName: string, roomId: string } | null>(null);
    const [callStartTime, setCallStartTime] = useState<number | null>(null);
    const [callDuration, setCallDuration] = useState<string>('00:00');
    const toast = useToast();
    const [showProjectJourney, setShowProjectJourney] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);
    const [feedbackProject, setFeedbackProject] = useState<Project | null>(null);
    const [showProjectWizard, setShowProjectWizard] = useState(false);

    // System Clock & Random Events
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Load Razorpay Script
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Handle Payment
    const handlePayment = async (project: Project) => {
        console.log("Initiating payment for:", project.name);

        // Debug: Check if Razorpay is loaded
        if (!(window as any).Razorpay) {
            console.error("Razorpay SDK not found!");
            toast.error("Payment system loading... Please try again in a moment.");
            return;
        }

        // Default amount if not set (for testing/demo purposes)
        const amountToPay = project.paymentAmount || 1; // Default to 1 INR for testing if 0/undefined

        const options = {
            key: "rzp_live_S7cmd8OGdxBedC", // Live Key ID provided by user
            amount: amountToPay * 100, // Amount in paise
            currency: "INR",
            name: "Premium Development",
            description: `Payment for ${project.name}`,
            image: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png", // Generic App Logo
            handler: async function (response: any) {
                console.log("Payment successful, response:", response);
                try {
                    // Update in Firebase
                    await update(ref(database, `projects/${project.id}`), {
                        paymentStatus: 'Paid',
                        razorpayPaymentId: response.razorpay_payment_id,
                        lastUpdate: new Date().toISOString()
                    });

                    // Also update timeline
                    const updatedTimeline = {
                        ...project.timeline,
                        payment: {
                            ...project.timeline?.payment,
                            status: 'completed',
                            milestones: [
                                ...(project.timeline?.payment?.milestones || []),
                                { name: 'Payment Processed', completed: true, date: new Date().toISOString() }
                            ]
                        }
                    };
                    await update(ref(database, `projects/${project.id}/timeline`), updatedTimeline);

                    toast.success('Payment Successful! Project upgraded.');

                    // Close modal and refresh to show status (listener will auto-update)
                    setShowProjectJourney(false);
                } catch (error) {
                    console.error("Payment Update Error:", error);
                    toast.error('Payment recorded but sync failed. Contact Admin.');
                }
            },
            prefill: {
                name: user?.displayName,
                email: user?.email,
                contact: ""
            },
            theme: {
                color: "#6366f1" // Indigo
            },
            modal: {
                ondismiss: function () {
                    console.log("Payment modal closed");
                }
            }
        };

        try {
            const rzp = new (window as any).Razorpay(options);
            rzp.on('payment.failed', function (response: any) {
                console.error("Payment Failed:", response.error);
                toast.error(`Payment Failed: ${response.error.description}`);
            });
            rzp.open();
        } catch (err) {
            console.error("Razorpay Open Error:", err);
            toast.error("Failed to open payment gateway.");
        }
    };

    // Fetch Projects
    useEffect(() => {
        if (!user) return;
        console.log("Fetching projects for user:", user.uid);

        const projectsRef = ref(database, 'projects');
        const unsubscribe = onValue(projectsRef, (snapshot) => {
            try {
                const data = snapshot.val();
                console.log("Raw project data:", data);

                if (data) {
                    const userProjects = Object.entries(data)
                        .map(([key, value]: [string, any]) => ({ id: key, ...value }))
                        .filter((project: any) => {
                            const isMatch = project.userId === user.uid;
                            if (!isMatch) console.log("Filtering out project:", project.id, "User:", project.userId);
                            return isMatch;
                        })
                        .sort((a: any, b: any) => {
                            const dateA = a.lastUpdate ? new Date(a.lastUpdate).getTime() : 0;
                            const dateB = b.lastUpdate ? new Date(b.lastUpdate).getTime() : 0;
                            return dateB - dateA;
                        });

                    console.log("Processed user projects:", userProjects);
                    setProjects(userProjects);
                } else {
                    console.log("No value in projects snapshot");
                    setProjects([]);
                }
            } catch (err) {
                console.error("Error processing project data:", err);
                setProjects([]);
            }
        });
        return () => unsubscribe();
    }, [user]);

    // Sample Timeline Data
    const getSampleTimeline = (): Partial<ProjectTimeline> => ({
        discovery: {
            id: 'discovery',
            name: 'Discovery',
            icon: '🔍',
            status: 'completed',
            startDate: '2024-01-15',
            endDate: '2024-01-20',
            milestones: [
                { name: 'Initial Contact', completed: true, date: '2024-01-15' },
                { name: 'Consultation Call', completed: true, date: '2024-01-18' },
                { name: 'Requirements Gathered', completed: true, date: '2024-01-20' }
            ]
        },
        planning: {
            id: 'planning',
            name: 'Planning',
            icon: '📋',
            status: 'completed',
            startDate: '2024-01-21',
            endDate: '2024-01-28',
            milestones: [
                { name: 'Technical Architecture', completed: true, date: '2024-01-22' },
                { name: 'Timeline & Budget Set', completed: true, date: '2024-01-25' },
                { name: 'Project Kickoff', completed: true, date: '2024-01-28' }
            ]
        },
        development: {
            id: 'development',
            name: 'Development',
            icon: '💻',
            status: 'in-progress',
            startDate: '2024-01-29',
            estimatedEnd: '2024-03-15',
            milestones: [
                { name: 'Environment Setup', completed: true, date: '2024-01-29' },
                { name: 'Core Features Development', completed: false, progress: 65 },
                { name: 'Code Review & Testing', completed: false }
            ]
        },
        testing: {
            id: 'testing',
            name: 'Testing',
            icon: '🧪',
            status: 'pending',
            milestones: [
                { name: 'Quality Assurance', completed: false },
                { name: 'Client Review', completed: false },
                { name: 'Bug Fixes', completed: false }
            ]
        },
        deployment: {
            id: 'deployment',
            name: 'Deployment',
            icon: '🚀',
            status: 'pending',
            milestones: [
                { name: 'Production Setup', completed: false },
                { name: 'Final Testing', completed: false },
                { name: 'Go Live', completed: false }
            ]
        },
        delivery: {
            id: 'delivery',
            name: 'Delivery',
            icon: '✅',
            status: 'pending',
            milestones: [
                { name: 'Documentation Handover', completed: false },
                { name: 'Training Session', completed: false },
                { name: 'Project Closure', completed: false }
            ]
        },
        payment: {
            id: 'payment',
            name: 'Payment',
            icon: '💳',
            status: 'pending',
            milestones: [
                { name: 'Invoice Generated', completed: false },
                { name: 'Payment Processed', completed: false }
            ]
        }
    });

    // Listen for Incoming Calls
    useEffect(() => {
        if (!user) return;
        const callsRef = ref(database, 'calls');
        const unsubscribe = onValue(callsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                // Find any call where target is this user and status is ringing
                const incoming = Object.entries(data).find(([_, call]: [string, any]) =>
                    call.targetId === user.uid && call.status === 'ringing'
                );

                if (incoming) {
                    setIncomingCall({
                        id: incoming[0],
                        callerName: (incoming[1] as any).callerName,
                        roomId: (incoming[1] as any).roomId
                    });
                    // Optional: Play sound here
                } else {
                    setIncomingCall(null);
                }
            } else {
                setIncomingCall(null);
            }
        });
        return () => unsubscribe();
    }, [user]);

    const initiateCall = async () => {
        if (!user) return;
        const roomId = `SharadPortfolio_Mission_Control_${user.uid}`;

        try {
            // Push new call record
            await push(ref(database, 'calls'), {
                callerId: user.uid,
                targetId: 'ADMIN',
                callerName: user.displayName || 'User',
                roomId: roomId,
                status: 'ringing',
                timestamp: Date.now()
            });

            // Update presence to in-call
            await update(ref(database, `presence/${user.uid}`), {
                status: 'in-call',
                lastSeen: Date.now()
            });

            // Set local state to open Jitsi immediately (User initiates)
            setIsVideoCallActive(true);
            setCallStartTime(Date.now());
            toast.success('Starting video call...', 3000);
        } catch (error) {
            toast.error('Failed to initiate call', 4000);
            console.error('Call error:', error);
        }
    };

    const handleAcceptCall = async () => {
        if (!incomingCall) return;

        try {
            // Update status to accepted
            await update(ref(database, `calls/${incomingCall.id}`), {
                status: 'accepted'
            });

            // Update presence
            await update(ref(database, `presence/${user.uid}`), {
                status: 'in-call',
                lastSeen: Date.now()
            });

            // Open Jitsi
            setIsVideoCallActive(true);
            setCallStartTime(Date.now());
            setIncomingCall(null);
            toast.info(`Connected with ${incomingCall.callerName}`, 3000);
        } catch (error) {
            toast.error('Failed to accept call', 4000);
        }
    };

    const handleDeclineCall = async () => {
        if (!incomingCall) return;
        await remove(ref(database, `calls/${incomingCall.id}`));
        setIncomingCall(null);
        toast.warning('Call declined', 3000);
    };

    const endCall = async () => {
        try {
            if (!user) return;
            // Update presence back to online
            await update(ref(database, `presence/${user.uid}`), {
                status: 'online',
                lastSeen: Date.now()
            });

            setIsVideoCallActive(false);
            setCallStartTime(null);
            setCallDuration('00:00');
            toast.info('Call ended', 3000);
        } catch (error) {
            console.error('End call error:', error);
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;
        setSendingMsg(true);
        try {
            await push(ref(database, 'messages'), {
                text: message,
                userId: user?.uid,
                email: user?.email,
                name: user?.displayName,
                timestamp: new Date().toISOString(),
                read: false
            });
            setMessage('');
            alert('Message Sent.');
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setSendingMsg(false);
        }
    };

    useEffect(() => {
        if (!user) return;

        const bookingsRef = ref(database, 'bookings');
        onValue(bookingsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const userBookings = Object.entries(data)
                    .map(([key, value]: [string, any]) => ({ id: key, ...value }))
                    .filter((booking: any) => booking.userId === user.uid || booking.email === user.email)
                    .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                setBookings(userBookings);
            } else {
                setBookings([]);
            }
            setLoading(false);
        });
    }, [user]);

    if (!user) return null;

    // Stats
    const totalSessions = bookings.length;
    const activeSessions = bookings.filter(b => b.status === 'Approved' || b.status === 'Pending').length;
    const completedSessions = bookings.filter(b => b.status === 'Completed').length;

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'Approved': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]';
            case 'Rejected': return 'text-red-400 bg-red-500/10 border-red-500/20';
            case 'Completed': return 'text-blue-400 bg-blue-500/10 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]';
            default: return 'text-amber-400 bg-amber-500/10 border-amber-500/20'; // Pending
        }
    };

    const getStatusStep = (status?: string) => {
        if (status === 'Rejected') return 0;
        if (status === 'Approved') return 2;
        if (status === 'Completed') return 3;
        return 1; // Pending
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30 bg-grid-white/[0.02] relative">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 mb-2"
                        >
                            <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
                                Client Portal
                            </span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-bold tracking-tight"
                        >
                            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{user.displayName?.split(' ')[0]}</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-zinc-500 mt-2 flex items-center gap-2"
                        >
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Connected • {user.email}
                        </motion.p>
                    </div>

                    <div className="flex gap-4">
                        <Link to="/" className="group px-5 py-2.5 bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-all text-sm font-medium text-white flex items-center gap-2">
                            <Globe className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                            Back to Home
                        </Link>
                        <button
                            onClick={logout}
                            className="px-5 py-2.5 bg-red-500/10 border border-red-500/20 rounded-full hover:bg-red-500/20 hover:border-red-500/30 transition-all text-sm font-medium text-red-500/80"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Dashboard Grid - Bento Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-20">

                    {/* MAIN CONTENT AREA (Left 8 Columns) */}
                    <div className="lg:col-span-8 space-y-8 order-1">

                        {/* 1. Hero / Current Project Status */}
                        {projects.length > 0 ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-black border border-white/10 rounded-[2rem] p-6 md:p-8 relative overflow-hidden shadow-2xl"
                            >
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                                            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Active Mission</span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white">{projects[0].name}</h2>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => {
                                                setSelectedProject(projects[0]);
                                                setShowProjectJourney(true);
                                            }}
                                            className="px-5 py-2.5 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                        >
                                            <Activity className="w-4 h-4" />
                                            Mission Control
                                        </button>
                                        {projects[0].status === 'Deployed' && (
                                            <button
                                                onClick={() => {
                                                    setFeedbackProject(projects[0]);
                                                    setShowFeedbackModal(true);
                                                }}
                                                className="px-5 py-2.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold rounded-full hover:bg-emerald-500/30 transition-all flex items-center gap-2"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                                </svg>
                                                Give Feedback
                                            </button>
                                        )}
                                        {/* Payment Button */}
                                        {projects[0].paymentStatus === 'Pending' && projects[0].paymentAmount && (
                                            <button
                                                onClick={() => handlePayment(projects[0])}
                                                className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-500 hover:scale-105 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.5)] animate-pulse"
                                            >
                                                <DollarSign className="w-4 h-4" />
                                                Pay ₹{projects[0].paymentAmount}
                                            </button>
                                        )}
                                        {projects[0].repoUrl && (
                                            <a href={projects[0].repoUrl} target="_blank" className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-white">
                                                <Globe className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="md:col-span-2 space-y-4">
                                        <div className="flex justify-between text-sm text-zinc-400 mb-1">
                                            <span>System Integrity</span>
                                            <span className="text-white font-mono">{projects[0].progress}%</span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${projects[0].progress}%` }}
                                                transition={{ duration: 1.5, ease: "circOut" }}
                                                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 relative"
                                            >
                                                <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                                            </motion.div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4 pt-4">
                                            <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Status</div>
                                                <div className="text-emerald-400 text-sm font-bold flex items-center gap-1">
                                                    <CheckCircle className="w-3 h-3" /> {projects[0].status}
                                                </div>
                                            </div>
                                            <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Updates</div>
                                                <div className="text-white text-sm font-bold">
                                                    {new Date(projects[0].lastUpdate).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Phase</div>
                                                <div className="text-purple-400 text-sm font-bold">{projects[0].currentPhase || 'Dev'}</div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </motion.div>
                        ) : (
                            <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-3xl text-center">
                                <h3 className="text-xl font-bold text-white mb-2">No Active Missions</h3>
                                <p className="text-zinc-500 mb-6">Initialize a new project to start tracking.</p>
                                <button onClick={() => setShowProjectWizard(true)} className="px-6 py-3 bg-indigo-600 rounded-full text-white font-bold hover:bg-indigo-500 transition-colors">
                                    Initialize Project
                                </button>
                            </div>
                        )}

                        {/* 2. Analytics Grid (New) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Financials */}
                            <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="w-4 h-4 text-emerald-400" />
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Financial Overview</h3>
                                    </div>
                                    <button className="text-zinc-500 hover:text-white transition-colors">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </div>
                                <FinancialChart data={[]} />
                            </div>

                            {/* Velocity */}
                            <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <Zap className="w-4 h-4 text-amber-400" />
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Dev Velocity</h3>
                                    </div>
                                    <select className="bg-black/40 border border-white/10 rounded-lg text-xs text-zinc-400 px-2 py-1 outline-none">
                                        <option>This Week</option>
                                        <option>Last Week</option>
                                    </select>
                                </div>
                                <ActivityChart data={[]} />
                            </div>
                        </div>

                        {/* 3. Stat Cards Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <StatCard
                                title="Active Projects"
                                value={projects.filter(p => p.status === 'In Progress' || p.status === 'Deployed').length.toString()}
                                icon={<Zap className="text-emerald-400" />}
                                delay={0.1}
                            />
                            <StatCard
                                title="Total Sessions"
                                value={bookings.length.toString()}
                                icon={<Calendar className="text-blue-400" />}
                                delay={0.2}
                            />
                            <StatCard
                                title="Pending Requests"
                                value={bookings.filter(b => b.status === 'Pending').length.toString()}
                                icon={<Clock className="text-amber-400" />}
                                delay={0.3}
                            />
                            <StatCard
                                title="System Status"
                                value={bookings.length > 0 || projects.length > 0 ? "Online" : "Standby"}
                                icon={<Activity className="text-purple-400" />}
                                delay={0.4}
                            />
                        </div>

                        {/* 4. Bookings List */}
                        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2rem] overflow-hidden">
                            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                <h3 className="font-bold text-white flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-zinc-400" />
                                    Scheduled Uplinks
                                </h3>
                                <button onClick={() => setIsModalOpen(true)} className="text-xs text-indigo-400 hover:text-indigo-300 font-mono uppercase tracking-wider">
                                    + New Booking
                                </button>
                            </div>
                            <div className="divide-y divide-white/5">
                                {bookings.slice(0, 5).map((booking) => (
                                    <div key={booking.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-center justify-center w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl group-hover:border-white/20 transition-colors">
                                                <span className="text-xs text-zinc-500 uppercase">{new Date(booking.date).toLocaleDateString([], { month: 'short' })}</span>
                                                <span className="text-lg font-bold text-white">{new Date(booking.date).getDate()}</span>
                                            </div>
                                            <div>
                                                <div className="font-medium text-white group-hover:text-indigo-400 transition-colors">{booking.topic}</div>
                                                <div className="text-xs text-zinc-500 flex items-center gap-2 mt-1">
                                                    <Clock3 className="w-3 h-3" />
                                                    {booking.time}
                                                </div>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border ${getStatusColor(booking.status)}`}>
                                            {booking.status || 'Pending'}
                                        </span>
                                    </div>
                                ))}
                                {bookings.length === 0 && (
                                    <div className="p-8 text-center text-zinc-500 text-sm">
                                        No upcoming sessions scheduled.
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>


                    {/* SIDEBAR AREA (Right 4 Columns) - Command Deck */}
                    <div className="lg:col-span-4 space-y-6 order-2">

                        {/* Quick Actions Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => setShowProjectWizard(true)} className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl hover:bg-white/5 hover:border-purple-500/30 transition-all group text-left">
                                <Zap className="w-5 h-5 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                                <div className="text-sm font-bold text-white">New Project</div>
                                <div className="text-[10px] text-zinc-500 font-mono uppercase">Start</div>
                            </button>
                            <button className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl hover:bg-white/5 hover:border-indigo-500/30 transition-all group text-left">
                                <Shield className="w-5 h-5 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                                <div className="text-sm font-bold text-white">Request Review</div>
                                <div className="text-[10px] text-zinc-500 font-mono uppercase">Audit</div>
                            </button>
                            <button onClick={initiateCall} className="col-span-2 p-4 bg-zinc-900/60 border border-white/5 rounded-2xl hover:bg-white/5 hover:border-emerald-500/30 transition-all group flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                                        <Radio className="w-4 h-4 text-emerald-400" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-bold text-white">Live Support</div>
                                        <div className="text-[10px] text-zinc-500 font-mono uppercase">Chat & Video</div>
                                    </div>
                                </div>
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                            </button>
                        </div>



                        {/* Chat Module - Collapsible/Compact */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-zinc-900/60 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col h-[500px] w-full"
                        >
                            {/* Chat Header */}
                            <div className="bg-zinc-900/80 px-4 py-3 border-b border-white/5 flex items-center justify-between backdrop-blur-xl sticky top-0 z-10">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-lg">SA</div>
                                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-zinc-900 rounded-full animate-bounce"></div>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-white flex items-center gap-2">Project Lead</div>
                                        <div className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">Online</div>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-white/5 rounded-lg text-zinc-400 hover:text-white transition-colors">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Chat Body */}
                            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar space-y-4 pb-20">
                                {messages.map((msg) => (
                                    <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                                        <div className="flex flex-col items-end gap-1">
                                            <div className="bg-indigo-600/20 border border-indigo-500/20 px-3 py-2 rounded-xl rounded-tr-none text-white text-xs leading-relaxed max-w-[85%]">
                                                {msg.text}
                                            </div>
                                            <span className="text-[9px] text-zinc-600">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        {msg.adminReply && (
                                            <div className="flex flex-col items-start gap-1">
                                                <div className="bg-zinc-800/60 border border-white/10 px-3 py-2 rounded-xl rounded-tl-none text-zinc-300 text-xs leading-relaxed max-w-[85%]">
                                                    {msg.adminReply}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Chat Input */}
                            <div className="absolute bottom-0 left-0 right-0 p-3 bg-zinc-900 border-t border-white/5">
                                <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
                                    <input
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Type a message..."
                                        className="w-full bg-zinc-800/50 text-white text-xs px-3 py-2.5 rounded-xl border border-white/5 focus:border-indigo-500/30 focus:bg-zinc-800 focus:outline-none transition-all"
                                    />
                                    <button
                                        type="submit"
                                        disabled={sendingMsg || !message.trim()}
                                        className="p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white shadow-lg shadow-indigo-600/20 disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
                                    >
                                        {sendingMsg ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                    </button>
                                </form>
                            </div>
                        </motion.div>

                    </div>
                </div>

                {/* Active Video Call Modal */}
                <AnimatePresence>
                    {isVideoCallActive && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="w-full max-w-6xl h-[75vh] md:h-[80vh] bg-zinc-900 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden relative shadow-2xl flex flex-col"
                            >
                                {/* Modal Header */}
                                <div className="px-6 py-4 bg-black/40 border-b border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm font-bold text-white tracking-widest uppercase">Secure Uplink // Live Support</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {callStartTime && (
                                            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                                                <span className="text-xs font-mono text-red-400 font-bold">{callDuration}</span>
                                            </div>
                                        )}
                                        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Bandwidth: UNLIMITED</span>
                                        </div>
                                        <button
                                            onClick={endCall}
                                            className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"
                                        >
                                            <X className="w-6 h-6" />
                                        </button>
                                    </div>
                                </div>
                                {/* Jitsi Iframe */}
                                <div className="flex-1 bg-black relative">
                                    <iframe
                                        src={`https://meet.jit.si/SharadPortfolio_Mission_Control_${user.uid}#config.startWithAudioMuted=true&config.startWithVideoMuted=true`}
                                        allow="camera; microphone; fullscreen; display-capture; autoplay"
                                        className="w-full h-full border-0"
                                        title="Secure Mission Uplink"
                                    ></iframe>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Incoming Call Modal */}
                <AnimatePresence>
                    {
                        incomingCall && (
                            <motion.div
                                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                                className="fixed bottom-6 right-6 z-50 w-full max-w-sm"
                            >
                                <div className="bg-zinc-900 border border-indigo-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                                    {/* Ping Animation Background */}
                                    <div className="absolute inset-0 bg-indigo-500/5 animate-pulse pointer-events-none"></div>

                                    <div className="relative z-10 text-center">
                                        <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.3)] animate-bounce">
                                            <Video className="w-8 h-8 text-indigo-400" />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-1">Incoming Transmission</h3>
                                        <p className="text-zinc-400 text-sm mb-6">Source: {incomingCall.callerName}</p>

                                        <div className="flex gap-3 justify-center">
                                            <button
                                                onClick={handleDeclineCall}
                                                className="px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl font-bold hover:bg-red-500/20 transition-all flex items-center gap-2"
                                            >
                                                <X className="w-4 h-4" /> Decline
                                            </button>
                                            <button
                                                onClick={handleAcceptCall}
                                                className="px-6 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-all shadow-lg shadow-green-500/25 flex items-center gap-2"
                                            >
                                                <Video className="w-4 h-4" /> Accept
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    }
                </AnimatePresence >

                {/* Project Journey Modal (Full Screen "Mission Control") */}
                <AnimatePresence>
                    {
                        showProjectJourney && selectedProject && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
                                onClick={() => setShowProjectJourney(false)}
                            >
                                <motion.div
                                    initial={{ scale: 0.95, y: 20 }}
                                    animate={{ scale: 1, y: 0 }}
                                    exit={{ scale: 0.95, y: 20 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-full h-full max-w-7xl bg-[#09090b] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col relative"
                                >
                                    {/* Modal Header */}
                                    <div className="flex items-center justify-between p-6 md:px-10 border-b border-white/5 bg-white/[0.02]">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                                                <Activity className="w-6 h-6 text-indigo-400" />
                                            </div>
                                            <div>
                                                <h2 className="text-2xl font-bold text-white tracking-tight">{selectedProject.name}</h2>
                                                <p className="text-xs text-zinc-500 font-mono flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                                    MISSION CONTROL • {selectedProject.id.slice(-6).toUpperCase()}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setShowProjectJourney(false)}
                                            className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all border border-white/5"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Modal Content */}
                                    <div className="flex-1 overflow-hidden p-6 md:p-10 relative">
                                        <ProjectJourney
                                            projectName={selectedProject.name}
                                            currentPhase={selectedProject.currentPhase || 'development'}
                                            progress={selectedProject.progress}
                                            timeline={selectedProject.timeline || getSampleTimeline()}
                                            isAdmin={false}
                                            onClose={() => setShowProjectJourney(false)}
                                            onPayment={() => handlePayment(selectedProject)}
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        )
                    }
                </AnimatePresence >

                <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
                <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
                {feedbackProject && (
                    <FeedbackModal
                        isOpen={showFeedbackModal}
                        onClose={() => {
                            setShowFeedbackModal(false);
                            setFeedbackProject(null);
                        }}
                        projectId={feedbackProject.id}
                        projectTitle={feedbackProject.name}
                    />
                )}
                <ProjectRequestModal isOpen={showProjectWizard} onClose={() => setShowProjectWizard(false)} />
            </div>
        </div >
    );
};

export default UserDashboard;
