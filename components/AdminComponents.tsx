import React from 'react';
import {
    Trash2, LogOut, Lock, Mail, Loader2, Calendar, Clock,
    User as UserIcon, Search, Filter, Copy, Check, TrendingUp,
    CalendarDays, Inbox, Plus, Activity, Zap, Video, X, LayoutDashboard,
    Briefcase, MessageSquare, Menu, Bell, Shield, Radio, Server,
    ChevronRight, Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Interfaces
export interface Message {
    id: string;
    text: string;
    userId: string;
    email: string;
    name: string;
    timestamp: string;
    adminReply?: string;
    read?: boolean;
}

export interface Booking {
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
    type?: string;
}

export interface Project {
    id: string;
    userId: string;
    name: string;
    status: 'Initializing' | 'In Progress' | 'Review' | 'Deployed';
    progress: number;
    lastUpdate: string;
    repoUrl?: string;
    demoUrl?: string;
    currentPhase?: string;
    timeline?: any;
}

// ------------------------------------------------------------------
// Inbox View
// ------------------------------------------------------------------
interface InboxViewProps {
    messages: Message[];
    replyText: { [key: string]: string };
    setReplyText: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>;
    handleDeleteMessage: (id: string) => void;
    handleReply: (id: string) => void;
    initiateCall: (userId: string, userName: string) => void;
}


export const InboxView: React.FC<InboxViewProps> = ({
    messages,
    replyText,
    setReplyText,
    handleDeleteMessage,
    handleReply,
    initiateCall
}) => (
    <div className="space-y-6">
        <div className="flex justify-between items-center bg-zinc-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-indigo-400" /> Communications
            </h2>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs text-zinc-400 font-mono uppercase">Live Feed</span>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
            {messages.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 bg-zinc-900/20 rounded-3xl border border-white/5 border-dashed">
                    <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Inbox className="w-8 h-8 text-zinc-600" />
                    </div>
                    <p>No new messages</p>
                </div>
            ) : (
                messages.map(msg => (
                    <div key={msg.id} className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group relative overflow-hidden">
                        {/* Decorative Gradient */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>

                        <div className="flex flex-col md:flex-row gap-6">
                            {/* User Info */}
                            <div className="flex items-start gap-4 md:w-64 shrink-0">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20">
                                    {msg.name ? msg.name[0] : 'U'}
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="font-bold text-white truncate">{msg.name || 'Unknown User'}</h3>
                                    <p className="text-zinc-500 text-xs truncate">{msg.email}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Clock className="w-3 h-3 text-zinc-600" />
                                        <span className="text-[10px] text-zinc-600 font-mono">
                                            {new Date(msg.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                    {!msg.read && !msg.adminReply && (
                                        <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-wider border border-red-500/20">
                                            New Message
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Message Content & Actions */}
                            <div className="flex-1 space-y-4">
                                <div className="bg-black/20 rounded-xl p-4 border border-white/5 text-zinc-300 text-sm leading-relaxed">
                                    {msg.text}
                                </div>

                                {/* Reply Section */}
                                {msg.adminReply ? (
                                    <div className="bg-indigo-500/5 rounded-xl p-4 border border-indigo-500/10 flex gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                                            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                                        </div>
                                        <div>
                                            <p className="text-xs text-indigo-300 font-bold uppercase mb-1">Your Reply</p>
                                            <p className="text-zinc-400 text-sm">{msg.adminReply}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex gap-2 bg-black/20 p-1.5 rounded-xl border border-white/5 focus-within:border-indigo-500/50 transition-colors">
                                        <input
                                            type="text"
                                            placeholder="Write a reply..."
                                            value={replyText[msg.id] || ''}
                                            onChange={(e) => setReplyText(prev => ({ ...prev, [msg.id]: e.target.value }))}
                                            className="flex-1 bg-transparent border-none text-sm text-white px-3 focus:outline-none placeholder:text-zinc-600"
                                        />
                                        <button
                                            onClick={() => handleReply(msg.id)}
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 transition-colors"
                                        >
                                            Reply
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Quick Actions (Right) */}
                            <div className="flex md:flex-col gap-2 md:border-l border-white/5 md:pl-6 justify-end md:justify-start">
                                <button
                                    onClick={() => initiateCall(msg.userId, msg.name)}
                                    className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300 transition-colors"
                                    title="Start Video Call"
                                >
                                    <Video className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDeleteMessage(msg.id)}
                                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors"
                                    title="Delete Message"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    </div>
);

// ------------------------------------------------------------------
// Logistics View
// ------------------------------------------------------------------
interface LogisticsViewProps {
    bookings: Booking[];
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    topicFilter: string;
    setTopicFilter: (filter: string) => void;
    bookingTopics: string[];
    handleDelete: (id: string) => void;
    handleStatusUpdate: (id: string, status: string) => void;
    initiateCall: (userId: string, userName: string) => void;
    copyToClipboard: (text: string, id: string) => void;
    copiedId: string | null;
}


export const LogisticsView: React.FC<LogisticsViewProps> = ({
    bookings,
    searchTerm,
    setSearchTerm,
    topicFilter,
    setTopicFilter,
    bookingTopics,
    handleDelete,
    handleStatusUpdate,
    initiateCall,
    copyToClipboard,
    copiedId
}) => (
    <div className="space-y-6">
        {/* Filters Bar */}
        <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-2xl backdrop-blur-md flex flex-col md:flex-row gap-4 items-center justify-between sticky top-20 z-10">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" /> Bookings
                <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-zinc-400">{bookings.length}</span>
            </h2>

            <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-grow md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50"
                    />
                </div>
                <select
                    value={topicFilter}
                    onChange={(e) => setTopicFilter(e.target.value)}
                    className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-zinc-400 focus:outline-none focus:border-indigo-500/50"
                >
                    {bookingTopics.map(topic => (
                        <option key={topic} value={topic}>{topic}</option>
                    ))}
                </select>
            </div>
        </div>

        {/* Kanban-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {bookings.length === 0 ? (
                <div className="col-span-full py-20 text-center text-zinc-500">
                    No bookings match your filters.
                </div>
            ) : (
                bookings.map(booking => (
                    <div key={booking.id} className="bg-zinc-900/60 border border-white/5 p-1 rounded-[1.5rem] hover:border-indigo-500/30 transition-all group">
                        <div className="bg-black/40 rounded-[1.2rem] p-5 h-full flex flex-col relative overflow-hidden">
                            {/* Status Stripe */}
                            <div className={`absolute top-0 left-0 w-full h-1 ${booking.status === 'Approved' ? 'bg-emerald-500' :
                                booking.status === 'Rejected' ? 'bg-red-500' :
                                    booking.status === 'Completed' ? 'bg-blue-500' : 'bg-yellow-500'
                                }`}></div>

                            <div className="flex justify-between items-start mb-4 mt-2">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center text-indigo-400 font-bold">
                                        {booking.name[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-sm leading-tight">{booking.name}</h3>
                                        <p className="text-zinc-500 text-xs">{booking.company}</p>
                                    </div>
                                </div>
                                <button onClick={() => handleDelete(booking.id)} className="text-zinc-600 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-3 mb-6 flex-grow">
                                <div className="flex items-center gap-2 p-2 bg-white/5 rounded-lg border border-white/5">
                                    <Calendar className="w-4 h-4 text-indigo-400" />
                                    <div>
                                        <p className="text-[10px] text-zinc-500 uppercase">Date</p>
                                        <p className="text-xs text-zinc-200 font-mono">{new Date(booking.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="ml-auto text-right">
                                        <p className="text-[10px] text-zinc-500 uppercase">Time</p>
                                        <p className="text-xs text-zinc-200 font-mono">{booking.time}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail className="w-3 h-3 text-zinc-500" />
                                    <span className="text-xs text-zinc-400 truncate">{booking.email}</span>
                                </div>
                            </div>

                            {/* Status Actions */}
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {['Pending', 'Approved', 'Completed', 'Rejected'].map(status => (
                                    <button
                                        key={status}
                                        onClick={() => handleStatusUpdate(booking.id, status)}
                                        className={`px-2 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${(booking.status || 'Pending') === status
                                            ? status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' :
                                                status === 'Rejected' ? 'bg-red-500/20 text-red-400 border-red-500/50' :
                                                    status === 'Completed' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' :
                                                        'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
                                            : 'bg-transparent text-zinc-600 border-transparent hover:bg-white/5'
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => initiateCall(booking.userId || booking.id, booking.name)}
                                className="mt-auto w-full py-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-xl hover:bg-indigo-600 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-indigo-500/20"
                            >
                                <Video className="w-3 h-3" /> Connect
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    </div>
);

// ------------------------------------------------------------------
// Missions View
// ------------------------------------------------------------------
import AdminProjectModal from './AdminProjectModal';

interface MissionsViewProps {
    projects: Project[];
    showProjectForm: boolean;
    setShowProjectForm: (show: boolean) => void;
    // selectedUserForProject: string; // handled in modal
    // setSelectedUserForProject: (id: string) => void;
    // newProject: any; // handled in modal partly, but Admin.tsx manages state. 
    // Actually AdminProjectModal manages its own form state mostly, but takes initial prop.
    // Let's adjust props to match what AdminProjectModal needs.
    users: { [key: string]: any };
    handleProjectSave: (project: any) => Promise<void>;
    handleDeleteProject: (id: string) => void;
    editingProject: Project | null;
    setEditingProject: (project: Project | null) => void;
    onViewProject: (project: Project) => void;
    initiateCall: (userId: string, userName: string) => void;
}

export const MissionsView: React.FC<MissionsViewProps> = ({
    projects,
    showProjectForm,
    setShowProjectForm,
    users,
    handleProjectSave,
    handleDeleteProject,
    editingProject,
    setEditingProject,

    onViewProject,
    initiateCall
}) => (
    <div className="space-y-6">
        <div className="flex justify-between items-center mb-6">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                    <Zap className="w-5 h-5 text-purple-400" /> Mission Control
                </h2>
                <p className="text-zinc-500 text-xs ml-8">Manage active development cycles</p>
            </div>
            <button
                onClick={() => {
                    setEditingProject(null);
                    setShowProjectForm(true);
                }}
                className="px-6 py-3 bg-white text-black rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            >
                <Plus className="w-4 h-4" /> Initialize Protocol
            </button>
        </div>

        <AdminProjectModal
            isOpen={showProjectForm}
            onClose={() => setShowProjectForm(false)}
            project={editingProject}
            onSave={handleProjectSave}
            users={users}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
                <div key={project.id} className="bg-zinc-900/40 border border-white/5 rounded-[2rem] p-6 hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden flex flex-col h-full backdrop-blur-sm">
                    {/* Holographic Scanner Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent -translate-x-full group-hover:animate-[scan_1.5s_ease-in-out_infinite] pointer-events-none z-0" />

                    {/* Background Glow */}
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all duration-500 pointer-events-none"></div>

                    <div className="relative z-10 flex-1">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md ${project.status === 'Deployed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]' :
                                project.status === 'In Progress' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.2)]' :
                                    project.status === 'Review' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20 shadow-[0_0_10px_rgba(236,72,153,0.2)]' :
                                        'bg-zinc-800/50 text-zinc-400 border-white/5'
                                }`}>
                                {project.status}
                            </span>
                            <div className="flex gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => {
                                        setEditingProject(project);
                                        setShowProjectForm(true);
                                    }}
                                    className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
                                >
                                    <Check className="w-3 h-3" />
                                </button>
                                <button
                                    onClick={() => handleDeleteProject(project.id)}
                                    className="p-1.5 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1 tracking-tight group-hover:text-purple-300 transition-colors">{project.name}</h3>
                        <p className="text-zinc-500 text-xs font-mono mb-6 flex items-center gap-2">
                            <Server className="w-3 h-3" /> ID: {project.id.substring(0, 8)}
                        </p>

                        {/* Vitals Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                                <span className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Health</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-xs font-bold text-emerald-400">Optimal</span>
                                </div>
                            </div>
                            <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                                <span className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Completion</span>
                                <div className="flex items-center gap-2">
                                    <Activity className="w-3 h-3 text-indigo-400" />
                                    <span className="text-xs font-bold text-indigo-400">{project.progress}%</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => onViewProject(project)}
                            className="w-full py-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 hover:text-white border border-purple-500/20 hover:border-purple-500/50 rounded-xl mb-4 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-purple-500/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                            <span className="relative z-10 flex items-center gap-2">
                                <LayoutDashboard className="w-4 h-4 group-hover/btn:rotate-180 transition-transform duration-500" />
                                Access Mission Control
                            </span>
                        </button>

                        <div className="w-full bg-zinc-800/50 rounded-full h-1 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full relative"
                                style={{ width: `${project.progress}%` }}
                            >
                                <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[2px]" />
                            </div>
                        </div>


                        <button
                            onClick={() => initiateCall(project.userId, 'Project Client')}
                            className="mt-4 w-full py-2 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400/80 rounded-xl hover:bg-emerald-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-emerald-500/20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300"
                        >
                            <Video className="w-3 h-3" /> Secure Link
                        </button>
                    </div>
                </div>
            ))}

            {/* New Project Placeholder */}
            <button
                onClick={() => {
                    setEditingProject(null);
                    setShowProjectForm(true);
                }}
                className="border border-dashed border-white/10 rounded-[2rem] p-6 hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-4 group min-h-[300px]"
            >
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform group-hover:border-white/30">
                    <Plus className="w-6 h-6 text-zinc-500 group-hover:text-white" />
                </div>
                <span className="text-zinc-500 text-sm font-bold uppercase tracking-wider group-hover:text-white">Initialize New Protocol</span>
            </button>
        </div>
    </div>
);

// ------------------------------------------------------------------
// Testimonials View
// ------------------------------------------------------------------
import AdminTestimonialCard from './AdminTestimonialCard';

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

interface TestimonialsViewProps {
    testimonials: Testimonial[];
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TestimonialsView: React.FC<TestimonialsViewProps> = ({
    testimonials,
    onApprove,
    onReject,
    onDelete
}) => {
    const pending = testimonials.filter(t => t.status === 'Pending');
    const processed = testimonials.filter(t => t.status !== 'Pending');

    return (
        <div className="space-y-8 pb-20 relative">
            {/* Background Tech Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10 pointer-events-none"></div>

            {/* Header Panel */}
            <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-8 rounded-[2rem] border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
                {/* Decorative Scanner Line */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>

                <div className="relative z-10">
                    <h2 className="text-3xl font-bold text-white flex items-center gap-3 tracking-tight">
                        <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                            <Shield className="w-6 h-6 text-emerald-400" />
                        </div>
                        TESTIMONIALS_CONTROL
                    </h2>
                    <p className="text-zinc-500 text-sm mt-2 font-mono flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        SYSTEM_STATUS: ACTIVE // MONITORING_FEEDBACK
                    </p>
                </div>

                <div className="relative z-10 flex items-center gap-3">
                    <div className="px-6 py-3 bg-black/40 border border-white/10 rounded-xl flex items-center gap-3 shadow-inner">
                        <div className={`w-2.5 h-2.5 rounded-full ${pending.length > 0 ? 'bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-zinc-700'}`}></div>
                        <span className="text-xs font-bold text-zinc-300 font-mono tracking-widest">
                            PENDING_QUEUE: {pending.length.toString().padStart(2, '0')}
                        </span>
                    </div>
                </div>

                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            </div>

            {/* Pending Section */}
            <div className="space-y-6">
                <div className="flex items-center gap-3 pl-2 opacity-80">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,1)]"></div>
                    <h3 className="text-sm font-bold text-amber-500/80 font-mono uppercase tracking-[0.2em]">Incoming_Transmission</h3>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-amber-500/20 to-transparent"></div>
                </div>

                {pending.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pending.map(t => (
                            <AdminTestimonialCard
                                key={t.id}
                                testimonial={t}
                                onApprove={onApprove}
                                onReject={onReject}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="p-12 border border-dashed border-white/10 rounded-[2rem] text-center bg-white/[0.01] flex flex-col items-center justify-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                            <Check className="w-8 h-8 text-white/20" />
                        </div>
                        <div>
                            <p className="text-zinc-400 font-mono text-sm">QUEUE_EMPTY</p>
                            <p className="text-zinc-600 text-xs mt-1">No pending actions required.</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Processed Section */}
            <div className="space-y-6">
                <div className="flex items-center gap-3 pl-2 opacity-80">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
                    <h3 className="text-sm font-bold text-zinc-500 font-mono uppercase tracking-[0.2em]">Archived_Logs</h3>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent"></div>
                </div>

                {processed.length === 0 ? (
                    <div className="text-center py-24 bg-zinc-900/20 rounded-[2.5rem] border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="relative z-10 w-20 h-20 bg-zinc-800/50 rounded-2xl flex items-center justify-center mb-6 border border-white/5 shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
                            <Shield className="w-10 h-10 text-zinc-600" />
                        </div>
                        <p className="text-zinc-500 font-mono text-sm tracking-wider">DATABASE_EMPTY</p>
                        <p className="text-zinc-700 text-xs mt-2">No historical records found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {processed.map(t => (
                            <AdminTestimonialCard
                                key={t.id}
                                testimonial={t}
                                onApprove={onApprove}
                                onReject={onReject}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
