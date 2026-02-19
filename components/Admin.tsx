import React, { useState, useEffect, useCallback } from 'react';
// Admin Dashboard Component
import { database, auth, googleProvider } from '../firebase';
import { ref, onValue, remove, update, push } from 'firebase/database';
import { signInWithEmailAndPassword, signInWithPopup, onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
    Trash2, LogOut, Lock, Mail, Loader2, Calendar, Clock,
    User as UserIcon, Search, Filter, Copy, Check, TrendingUp,
    CalendarDays, Inbox, Plus, Activity, Zap, Video, X, LayoutDashboard,
    Briefcase, MessageSquare, Menu, Bell, Shield, Radio, Server,
    ChevronRight, Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import ToastContainer from './ToastContainer';
import { useToast } from './useToast';
import ProjectJourney, { ProjectTimeline } from './ProjectJourney';
import { InboxView, LogisticsView, MissionsView, TestimonialsView } from './AdminComponents';

interface Booking {
    id: string;
    name: string;
    email: string;
    company: string;
    topic: string;
    date: string;
    time: string;
    timestamp: string;
    status?: 'Pending' | 'Approved' | 'Completed' | 'Rejected';
    userId?: string;
    photoURL?: string;
}

interface Message {
    id: string;
    text: string;
    userId: string;
    email: string;
    name: string;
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
}

interface Testimonial {
    id: string;
    rating: number;
    text: string;
    displayName: string;
    photoURL: string;
    showName: boolean;
    showPhoto: boolean;
    projectTitle: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    submittedAt: string;
}

type View = 'overview' | 'inbox' | 'logistics' | 'missions' | 'testimonials';

const Admin: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [email, setEmail] = useState('sp1771838@gmail.com');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(true);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [error, setError] = useState('');

    // UI State
    const [activeView, setActiveView] = useState<View>('overview');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTopic, setSelectedTopic] = useState<string | 'All'>('All');
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [users, setUsers] = useState<{ [key: string]: any }>({});
    const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
    const [videoCallTarget, setVideoCallTarget] = useState<{ id: string, name: string } | null>(null);
    const [incomingCall, setIncomingCall] = useState<{ id: string, callerName: string, roomId: string } | null>(null);
    const [callStartTime, setCallStartTime] = useState<number | null>(null);
    const [callDuration, setCallDuration] = useState<string>('00:00');
    const toast = useToast();

    // Project Form State
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    // Removed unused newProject and selectedUserForProject state as logic moved to modal callbacks or derived data
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
    const [viewingProject, setViewingProject] = useState<Project | null>(null);

    // Sample Timeline Data (for demonstration)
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
        }
    });

    // Simulated System Logs
    const [systemLogs, setSystemLogs] = useState<string[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const logs = [
                "Connection stable...",
                "Checking for new messages...",
                "Data synced (2ms)",
                "Security active",
                "User authentication verified",
                "Analyzing engagement metrics...",
                "Optimizing performance...",
                "Backup successful"
            ];
            const randomLog = logs[Math.floor(Math.random() * logs.length)];
            const time = new Date().toLocaleTimeString('en-US', { hour12: false });
            setSystemLogs(prev => [`[${time}] ${randomLog}`, ...prev.slice(0, 4)]);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (user) {
            const bookingsRef = ref(database, 'bookings');
            onValue(bookingsRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    const formattedBookings = Object.entries(data).map(([key, value]: [string, any]) => ({
                        id: key,
                        ...value
                    })).sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                    setBookings(formattedBookings);
                } else {
                    setBookings([]);
                }
            }, (error) => {
                console.error("Error fetching bookings:", error);
                toast.error(`Error loading bookings: ${error.message}`);
            });
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            const messagesRef = ref(database, 'messages');
            onValue(messagesRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    const formattedMessages = Object.entries(data).map(([key, value]: [string, any]) => ({
                        id: key,
                        ...value
                    })).sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                    setMessages(formattedMessages);
                } else {
                    setMessages([]);
                }
            }, (error) => {
                console.error("Error fetching messages:", error);
                toast.error(`Error loading messages: ${error.message}`);
            });
        }
    }, [user]);

    // Fetch Projects
    useEffect(() => {
        if (!user) return;
        const projectsRef = ref(database, 'projects');
        onValue(projectsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const projectList = Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    ...value,
                    timeline: value.timeline || getSampleTimeline() // Ensure timeline exists
                }));
                setProjects(projectList);
            } else {
                setProjects([]);
            }
        }, (error) => {
            console.error("Error fetching projects:", error);
            toast.error(`Error loading projects: ${error.message}`);
        });
    }, [user]);

    // Fetch Testimonials
    useEffect(() => {
        if (!user) return;
        const testimonialsRef = ref(database, 'testimonials');
        onValue(testimonialsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const list = Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    ...value
                }));
                // Sort by date desc (if submittedAt exists)
                list.sort((a: any, b: any) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
                setTestimonials(list);
            } else {
                setTestimonials([]);
            }
        }, (error) => {
            console.error("Error fetching testimonials:", error);
            toast.error(`Error loading testimonials: ${error.message}`);
        });
    }, [user]);

    // Populate Users List for Project Select
    useEffect(() => {
        if (bookings.length > 0 || messages.length > 0) {
            const uniqueUsers: { [key: string]: any } = {};

            bookings.forEach(b => {
                if (b.userId && !uniqueUsers[b.userId]) {
                    uniqueUsers[b.userId] = { id: b.userId, name: b.name, email: b.email };
                }
            });

            messages.forEach(m => {
                if (m.userId && !uniqueUsers[m.userId]) {
                    uniqueUsers[m.userId] = { id: m.userId, name: m.name, email: m.email };
                }
            });

            setUsers(uniqueUsers);
        }
    }, [bookings, messages]);

    // Update user presence on mount and cleanup on unmount
    useEffect(() => {
        if (!user) return;

        const presenceRef = ref(database, `presence/ADMIN`);

        // Set online status
        update(presenceRef, {
            status: 'online',
            lastSeen: Date.now(),
            userId: user.uid
        });

        // Update periodically
        const interval = setInterval(() => {
            update(presenceRef, {
                lastSeen: Date.now()
            });
        }, 30000); // Every 30 seconds

        // Cleanup on unmount
        return () => {
            clearInterval(interval);
            update(presenceRef, {
                status: 'offline',
                lastSeen: Date.now()
            });
        };
    }, [user]);

    // Call duration timer
    useEffect(() => {
        if (!callStartTime) return;

        const interval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - callStartTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            setCallDuration(`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
        }, 1000);

        return () => clearInterval(interval);
    }, [callStartTime]);

    // Listen for Incoming Calls
    useEffect(() => {
        if (user) {
            const callsRef = ref(database, 'calls');
            onValue(callsRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    // Find any call where target is ADMIN and status is ringing
                    const incoming = Object.entries(data).find(([_, call]: [string, any]) =>
                        call.targetId === 'ADMIN' && call.status === 'ringing'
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
        }
    }, [user]);

    const initiateCall = async (targetId: string, targetName: string) => {
        if (!user) return;
        const roomId = `SharadPortfolio_Mission_Control_${targetId}`;

        try {
            // push new call record
            await push(ref(database, 'calls'), {
                callerId: 'ADMIN',
                targetId: targetId,
                callerName: 'Admin Support',
                roomId: roomId,
                status: 'ringing',
                timestamp: Date.now()
            });

            // Update presence to in-call
            await update(ref(database, 'presence/ADMIN'), {
                status: 'in-call',
                lastSeen: Date.now()
            });

            // Set local state to open Jitsi immediately (Admin initiates)
            setVideoCallTarget({ id: targetId, name: targetName });
            setCallStartTime(Date.now());
            toast.success('Initiating call...', 3000);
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
            await update(ref(database, 'presence/ADMIN'), {
                status: 'in-call',
                lastSeen: Date.now()
            });

            // Open Jitsi
            // Extract Target ID from Room ID to maintain consistent URL logic if needed, 
            // or just use the room ID. My Jitsi logic currently relies on 'id' to build the URL.
            // Current Jitsi URL logic: meet.jit.si/SharadPortfolio_Mission_Control_{id}
            // Room ID from user is: SharadPortfolio_Mission_Control_{user.uid}
            // So we can extract the UID part.
            const uidPart = incomingCall.roomId.replace('SharadPortfolio_Mission_Control_', '');
            setVideoCallTarget({ id: uidPart, name: incomingCall.callerName });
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
            // Update presence back to online
            await update(ref(database, 'presence/ADMIN'), {
                status: 'online',
                lastSeen: Date.now()
            });

            setVideoCallTarget(null);
            setCallStartTime(null);
            setCallDuration('00:00');
            toast.info('Call ended', 3000);
        } catch (error) {
            console.error('End call error:', error);
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (err: any) {
            setError('Invalid credentials. Access Denied.');
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (err: any) {
            setError('Google Authentication Failed.');
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Delete this record permanently?')) {
            await remove(ref(database, `bookings/${id}`));
        }
    };



    const handleViewProject = (project: Project) => {
        console.log("Admin viewing project:", project.name);
        toast.info(`Opening Mission Control: ${project.name}`);
        setViewingProject(project);
    };

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        await update(ref(database, `bookings/${id}`), { status: newStatus });
    };

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleReply = async (messageId: string) => {
        const reply = replyText[messageId];
        if (!reply?.trim()) return;

        await update(ref(database, `messages/${messageId}`), {
            adminReply: reply,
            read: true
        });
        setReplyText(prev => ({ ...prev, [messageId]: '' }));
    };

    const handleMarkRead = async (messageId: string) => {
        await update(ref(database, `messages/${messageId}`), {
            read: true
        });
    };

    const handleProjectSave = async (projectData: Partial<Project>) => {
        try {
            if (projectData.id) {
                // Update
                const projectRef = ref(database, `projects/${projectData.id}`);
                await update(projectRef, {
                    ...projectData,
                    lastUpdate: new Date().toISOString()
                });
                toast.success('Project updated successfully');
            } else {
                // Create
                const projectsRef = ref(database, 'projects');
                await push(projectsRef, {
                    ...projectData,
                    lastUpdate: new Date().toISOString(),
                    timeline: getSampleTimeline() // Default timeline or empty
                });
                toast.success('Project initialized successfully');
            }
            setShowProjectForm(false);
            setEditingProject(null);
        } catch (error) {
            console.error(error);
            toast.error('Failed to save project');
        }
    };

    const handleDeleteProject = async (id: string) => {
        if (window.confirm('Are you sure you want to terminate this project?')) {
            try {
                await remove(ref(database, `projects/${id}`));
                toast.info('Project terminated');
            } catch (error) {
                console.error(error);
                toast.error('Failed to delete project');
            }
        }
    };

    const handleDeleteMessage = useCallback(async (id: string) => {
        if (window.confirm('Delete this message?')) {
            await remove(ref(database, `messages/${id}`));
        }
    }, []);

    const handleApproveTestimonial = async (id: string) => {
        try {
            await update(ref(database, `testimonials/${id}`), { status: 'Approved' });
            toast.success('Testimonial approved');
        } catch (error) {
            console.error(error);
            toast.error('Action failed');
        }
    };

    const handleRejectTestimonial = async (id: string) => {
        try {
            await update(ref(database, `testimonials/${id}`), { status: 'Rejected' });
            toast.info('Testimonial rejected');
        } catch (error) {
            console.error(error);
            toast.error('Action failed');
        }
    };

    const handleDeleteTestimonial = async (id: string) => {
        if (window.confirm('Definately remove this feedback?')) {
            try {
                await remove(ref(database, `testimonials/${id}`));
                toast.info('Testimonial deleted');
            } catch (error) {
                console.error(error);
                toast.error('Action failed');
            }
        }
    };

    // Filter Logic
    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTopic = selectedTopic === 'All' || booking.topic === selectedTopic;
        return matchesSearch && matchesTopic;
    });

    // Stats Logic
    const totalBookings = bookings.length;
    const uniqueCompanies = new Set(bookings.map(b => b.company)).size;
    const nextMeeting = bookings.length > 0 ? new Date(bookings[bookings.length - 1].date).toLocaleDateString() : 'N/A';

    // Weekly Engagement Data (Mock)
    const weeklyData = [65, 40, 75, 50, 90, 30, 80];

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 bg-grid-white/[0.02]">
                <div className="absolute inset-0 bg-black/80 pointer-events-none"></div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md p-8 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl relative z-10"
                >
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                            <Lock className="w-8 h-8 text-red-500" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-center mb-2">Admin Login</h2>
                    <p className="text-zinc-500 text-center mb-8 text-sm">Admin Dashboard</p>

                    <div className="space-y-4">
                        <button
                            onClick={handleGoogleLogin}
                            type="button"
                            className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3 shadow-lg shadow-white/5"
                        >
                            {/* Google Icon SVG */}
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Sign in with Google
                        </button>

                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-white/10"></div>
                            <span className="flex-shrink-0 mx-4 text-zinc-600 text-xs uppercase tracking-wider">Or continue with email</span>
                            <div className="flex-grow border-t border-white/10"></div>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">Identifier</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/50 placeholder:text-zinc-700 transition-all"
                                    placeholder="admin@system.io"
                                />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">Key</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/50 placeholder:text-zinc-700 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                            {error && <div className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20 animate-pulse">{error}</div>}
                            <button type="submit" className="w-full py-4 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 transition-colors border border-white/5">
                                Login
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        );
    }

    // --- Sub-components (Internal) ---

    const Sidebar = () => (
        <aside className="hidden md:flex w-64 flex-col border-r border-white/5 bg-[#050505]/80 backdrop-blur-2xl h-screen fixed left-0 top-0 z-40 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-900/10 via-black/0 to-black/0 pointer-events-none"></div>

            <div className="p-6 relative z-10">
                <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.05)] group">
                        <div className="absolute inset-0 bg-indigo-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Command className="w-5 h-5 text-white relative z-10" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-tight flex flex-col">
                            <span>NEXUS</span>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-mono">Admin Console</span>
                        </h1>
                    </div>
                </div>

                <nav className="space-y-2">
                    {[
                        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                        { id: 'inbox', label: 'Inbox', icon: MessageSquare },
                        { id: 'logistics', label: 'Bookings', icon: Briefcase },
                        { id: 'missions', label: 'Missions', icon: Zap },
                        { id: 'testimonials', label: 'Intel', icon: Shield }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id as View)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative overflow-hidden ${activeView === item.id
                                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                : 'text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'
                                }`}
                        >
                            {activeView === item.id && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                            )}
                            <item.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${activeView === item.id ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-white'}`} />
                            <span className="relative z-10">{item.label}</span>

                            {item.id === 'inbox' && messages.some(m => !m.read && !m.adminReply) && (
                                <span className="ml-auto w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
                            )}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-white/5 relative z-10">
                <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                    <div className="flex items-center gap-3 mb-2 relative z-10">
                        <Server className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs text-zinc-300 font-mono tracking-wider">SYSTEM STATUS</span>
                    </div>
                    <div className="flex items-center gap-2 relative z-10">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse"></div>
                        <span className="text-xs text-white font-bold">OPERATIONAL</span>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/5 border border-red-500/10 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all text-sm font-medium text-red-500/60 group"
                >
                    <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Disconnect
                </button>
            </div>
        </aside>
    );

    const MobileNav = () => (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#050505]/90 backdrop-blur-xl border-t border-white/10 z-50 pb-safe">
            <div className="grid grid-cols-5 p-2 gap-1">
                {[
                    { id: 'overview', icon: LayoutDashboard },
                    { id: 'inbox', icon: MessageSquare },
                    { id: 'logistics', icon: Briefcase },
                    { id: 'missions', icon: Zap },
                    { id: 'testimonials', icon: Shield }
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id as View)}
                        className={`flex flex-col items-center justify-center py-3 rounded-xl transition-all relative ${activeView === item.id ? 'text-white' : 'text-zinc-500'
                            }`}
                    >
                        {activeView === item.id && (
                            <div className="absolute top-1 w-8 h-1 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                        )}
                        <item.icon className={`w-5 h-5 mb-1 transition-all ${activeView === item.id ? 'text-indigo-400 -translate-y-1' : ''}`} />
                    </button>
                ))}
            </div>
        </nav>
    );

    const OverviewView = () => {
        // --- Metric Calculations ---


        // --- Metric Calculations ---
        const totalProjects = projects.length;
        const totalMessages = messages.length;
        const unreadMessages = messages.filter(m => !m.read && !m.adminReply).length;
        const pendingBookings = bookings.filter(b => b.status === 'Pending').length;

        // --- Chart Data Preparation ---
        const projectStatusData = [
            { name: 'Initializing', value: projects.filter(p => p.status === 'Initializing').length, color: '#f59e0b' }, // Amber
            { name: 'In Progress', value: projects.filter(p => p.status === 'In Progress').length, color: '#6366f1' }, // Indigo
            { name: 'Review', value: projects.filter(p => p.status === 'Review').length, color: '#ec4899' }, // Pink
            { name: 'Deployed', value: projects.filter(p => p.status === 'Deployed').length, color: '#10b981' }, // Emerald
        ].filter(d => d.value > 0);

        // Simple activity trend (mocked for visual appeal if real data is sparse, or real if available)
        // For a portfolio, a nice curve is better than an empty straight line
        const activityData = [
            { name: 'Mon', visits: 120, actions: 45 },
            { name: 'Tue', visits: 132, actions: 55 },
            { name: 'Wed', visits: 101, actions: 35 },
            { name: 'Thu', visits: 154, actions: 62 },
            { name: 'Fri', visits: 190, actions: 78 },
            { name: 'Sat', visits: 230, actions: 90 },
            { name: 'Sun', visits: 210, actions: 85 },
        ];

        const CustomTooltip = ({ active, payload, label }: any) => {
            if (active && payload && payload.length) {
                return (
                    <div className="bg-zinc-900 border border-white/10 p-3 rounded-lg shadow-xl backdrop-blur-md">
                        <p className="text-zinc-400 text-xs font-mono mb-2">{label}</p>
                        {payload.map((entry: any, index: number) => (
                            <p key={index} className="text-xs font-bold" style={{ color: entry.color }}>
                                {entry.name}: {entry.value}
                            </p>
                        ))}
                    </div>
                );
            }
            return null;
        };

        return (
            <div className="space-y-6">
                {/* 1. Key Metrics Row (Bento Style) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Briefcase className="w-24 h-24 text-indigo-500 transform rotate-12" />
                        </div>
                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Total Bookings</p>
                        <div className="flex items-end gap-2">
                            <h3 className="text-4xl font-bold text-white font-mono">{totalBookings}</h3>
                            <span className="text-emerald-400 text-xs font-bold mb-1.5 flex items-center">
                                <TrendingUp className="w-3 h-3 mr-1" /> +12%
                            </span>
                        </div>
                    </div>

                    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] relative overflow-hidden group hover:border-purple-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Zap className="w-24 h-24 text-purple-500 transform rotate-12" />
                        </div>
                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Active Projects</p>
                        <div className="flex items-end gap-2">
                            <h3 className="text-4xl font-bold text-white font-mono">{totalProjects}</h3>
                            <span className="text-zinc-500 text-xs mb-1.5">Missions</span>
                        </div>
                    </div>

                    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <MessageSquare className="w-24 h-24 text-emerald-500 transform rotate-12" />
                        </div>
                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Inbox</p>
                        <div className="flex items-end gap-2">
                            <h3 className="text-4xl font-bold text-white font-mono">{totalMessages}</h3>
                            {unreadMessages > 0 && (
                                <span className="text-red-400 text-xs font-bold mb-1.5 px-2 py-0.5 bg-red-500/10 rounded-full animate-pulse">
                                    {unreadMessages} New
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] relative overflow-hidden group hover:border-orange-500/30 transition-all">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <CalendarDays className="w-24 h-24 text-orange-500 transform rotate-12" />
                        </div>
                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Pending Actions</p>
                        <div className="flex items-end gap-2">
                            <h3 className="text-4xl font-bold text-white font-mono">{pendingBookings}</h3>
                            <span className="text-orange-400 text-xs mb-1.5">Requests</span>
                        </div>
                    </div>
                </div>

                {/* 2. Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Activity Area Chart */}
                    <div className="lg:col-span-2 bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] backdrop-blur-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <Activity className="w-4 h-4 text-indigo-400" /> Platform Traffic
                            </h3>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 bg-white/5 rounded-lg text-xs text-zinc-400 hover:text-white transition-colors">7D</button>
                                <button className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-lg text-xs font-bold transition-colors">30D</button>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorActions" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 10 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 10 }} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area type="monotone" dataKey="visits" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorVisits)" />
                                    <Area type="monotone" dataKey="actions" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorActions)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-[2rem] backdrop-blur-xl flex flex-col">
                        <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-purple-400" /> Project Allocations
                        </h3>
                        <div className="h-[300px] w-full relative">
                            {projectStatusData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={projectStatusData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {projectStatusData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip />} />
                                        <Legend verticalAlign="bottom" height={36} iconType="circle" formatter={(value) => <span className="text-zinc-400 text-xs ml-1">{value}</span>} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-zinc-500">
                                    <Search className="w-8 h-8 mb-2 opacity-50" />
                                    <p className="text-xs">No active projects</p>
                                </div>
                            )}
                            {/* Center Label if data exists */}
                            {projectStatusData.length > 0 && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mt-[-20px]">
                                    <div className="text-2xl font-bold text-white">{totalProjects}</div>
                                    <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Active</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* 3. Live System Logs (Terminal Style) */}
                <div className="bg-black/40 border border-white/10 p-6 rounded-[2rem] overflow-hidden relative font-mono text-sm">
                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                            </div>
                            <span className="ml-2 text-zinc-400 text-xs uppercase tracking-widest">System_Monitor.log</span>
                        </div>
                        <span className="text-emerald-500 text-xs animate-pulse">● LIVE</span>
                    </div>
                    <div className="space-y-2 h-40 overflow-y-auto custom-scrollbar pr-2">
                        {systemLogs.map((log, i) => (
                            <div key={i} className="flex gap-3 text-zinc-400">
                                <span className="text-zinc-600 shrink-0 select-none">{log.split(']')[0]}]</span>
                                <span className={log.includes('SUCCESS') || log.includes('active') ? 'text-emerald-400' : log.includes('Scanning') || log.includes('Checking') ? 'text-yellow-400' : 'text-zinc-300'}>
                                    <span className="mr-2 text-zinc-700 select-none">$</span>
                                    {log.split(']')[1]}
                                </span>
                            </div>
                        ))}
                        <div className="w-2 h-4 bg-zinc-500 animate-pulse ml-2 inline-block"></div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30 overflow-x-hidden">
            {/* Background Grid */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

            <Sidebar />

            <div className="md:pl-64 flex flex-col min-h-screen pb-20 md:pb-0">
                {/* Header */}
                <header className="px-6 py-6 border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-30 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white tracking-tight uppercase">{activeView}</h2>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 bg-zinc-900/50 px-4 py-2 rounded-full border border-white/5">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-xs text-zinc-400 font-mono">Online</span>
                        </div>
                        <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                            <Bell className="w-5 h-5" />
                            {messages.some(m => !m.read && !m.adminReply) && (
                                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border border-black"></span>
                            )}
                        </button>
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white border border-white/20">
                            AD
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeView}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeView === 'overview' && <OverviewView />}
                            {activeView === 'inbox' && (
                                <InboxView
                                    messages={messages}
                                    replyText={replyText}
                                    setReplyText={setReplyText}
                                    handleDeleteMessage={handleDeleteMessage}
                                    handleReply={handleReply}
                                    initiateCall={initiateCall}
                                />
                            )}
                            {activeView === 'logistics' && (
                                <LogisticsView
                                    bookings={filteredBookings}
                                    searchTerm={searchTerm}
                                    setSearchTerm={setSearchTerm}
                                    topicFilter={selectedTopic}
                                    setTopicFilter={setSelectedTopic}
                                    bookingTopics={['All', ...Array.from(new Set(bookings.map(b => b.topic)))]}
                                    handleDelete={handleDelete}
                                    handleStatusUpdate={handleStatusUpdate}
                                    initiateCall={initiateCall}
                                    copyToClipboard={copyToClipboard}
                                    copiedId={copiedId}
                                />
                            )}
                            {activeView === 'missions' && (
                                <MissionsView
                                    projects={projects}
                                    showProjectForm={showProjectForm}
                                    setShowProjectForm={setShowProjectForm}
                                    users={users}
                                    handleProjectSave={handleProjectSave}
                                    handleDeleteProject={handleDeleteProject}
                                    editingProject={editingProject}
                                    setEditingProject={setEditingProject}
                                    onViewProject={handleViewProject}
                                    initiateCall={initiateCall}
                                />
                            )}
                            {activeView === 'testimonials' && (
                                <TestimonialsView
                                    testimonials={testimonials}
                                    onApprove={handleApproveTestimonial}
                                    onReject={handleRejectTestimonial}
                                    onDelete={handleDeleteTestimonial}
                                />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            {/* Project Journey Overlay */}
            <AnimatePresence>
                {viewingProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col"
                    >
                        <ProjectJourney
                            projectName={viewingProject.name}
                            currentPhase={viewingProject.currentPhase || 'discovery'}
                            progress={viewingProject.progress}
                            timeline={viewingProject.timeline as any} // Assertion as timeline is structurally compatible or mocked
                            isAdmin={true}
                            onClose={() => setViewingProject(null)}
                            onPayment={() => { }} // Admin doesn't pay, logic can be empty or simulate
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <MobileNav />

            {/* Video Call Modal */}
            <AnimatePresence>
                {videoCallTarget && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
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
                                    <span className="text-sm font-bold text-white tracking-widest uppercase">Secure Uplink // Target: {videoCallTarget.name}</span>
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
                                    src={`https://meet.jit.si/SharadPortfolio_Mission_Control_${videoCallTarget.id}#config.startWithAudioMuted=true&config.startWithVideoMuted=true`}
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
                {incomingCall && (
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

                                <h3 className="text-xl font-bold text-white mb-1">Incoming Uplink</h3>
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
                )}
            </AnimatePresence>

            <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
        </div>
    );
};

export default Admin;
