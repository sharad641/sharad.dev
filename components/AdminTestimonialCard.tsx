import React from 'react';
import { motion } from 'framer-motion';
import { Star, Check, X, Quote, Calendar, Trash2 } from 'lucide-react';
import StarRating from './StarRating';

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

interface AdminTestimonialCardProps {
    testimonial: Testimonial;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
    onDelete: (id: string) => void;
}

const AdminTestimonialCard: React.FC<AdminTestimonialCardProps> = ({ testimonial, onApprove, onReject, onDelete }) => {
    const statusColor = testimonial.status === 'Pending' ? 'amber' : testimonial.status === 'Approved' ? 'emerald' : 'red';
    const StatusIcon = testimonial.status === 'Pending' ? Calendar : testimonial.status === 'Approved' ? Check : X;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group relative"
        >
            {/* Holographic Border Effect */}
            <div className={`absolute -inset-0.5 rounded-[2rem] bg-gradient-to-r from-${statusColor}-500/50 to-indigo-500/50 opacity-20 group-hover:opacity-100 blur transition duration-500`}></div>

            <div className="relative h-full bg-black/80 backdrop-blur-xl rounded-[2rem] border border-white/10 p-6 flex flex-col overflow-hidden">
                {/* Tech Grid Background (Subtle) */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 pointer-events-none"></div>

                {/* Scanner Line Animation */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-[1.5s] ease-in-out pointer-events-none"></div>

                {/* Header: Identity & Status */}
                <div className="relative z-10 flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            {/* Avatar with Ring */}
                            <div className={`w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-br from-${statusColor}-500 to-indigo-500`}>
                                <div className="w-full h-full rounded-2xl bg-black overflow-hidden relative">
                                    {testimonial.showPhoto && testimonial.photoURL ? (
                                        <img src={testimonial.photoURL} alt={testimonial.displayName} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-white font-bold text-lg">
                                            {testimonial.displayName.charAt(0)}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Verified Badge */}
                            <div className={`absolute -bottom-2 -right-2 px-2 py-0.5 rounded-md bg-${statusColor}-500/20 border border-${statusColor}-500/50 backdrop-blur-md`}>
                                <span className={`text-[10px] font-mono font-bold text-${statusColor}-400 uppercase`}>
                                    {testimonial.status === 'Approved' ? 'LIVE' : testimonial.status}
                                </span>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-bold text-lg leading-tight tracking-tight flex items-center gap-2">
                                {testimonial.displayName}
                                {!testimonial.showName && (
                                    <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-500 font-mono border border-zinc-700">HIDDEN</span>
                                )}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-indigo-400 font-mono">//{testimonial.projectTitle}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rating Display (Digital Style) */}
                <div className="relative z-10 mb-6 flex items-center gap-3 bg-white/5 rounded-lg p-2 w-fit">
                    <StarRating rating={testimonial.rating} readonly size="sm" />
                    <span className="text-xs font-mono text-zinc-400 border-l border-white/10 pl-3">
                        RATING_VAL: {testimonial.rating}.0
                    </span>
                </div>

                {/* Testimonial Content */}
                <div className="relative z-10 flex-grow mb-6">
                    <Quote className="absolute -top-2 -left-3 w-8 h-8 text-indigo-500/20 rotate-180" />
                    <p className="text-zinc-300 text-sm leading-relaxed pl-6 border-l-2 border-indigo-500/30 font-light tracking-wide">
                        "{testimonial.text}"
                    </p>
                </div>

                {/* Footer Actions */}
                <div className="relative z-10 pt-4 mt-auto border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-mono uppercase tracking-wider">
                        <Calendar className="w-3 h-3" />
                        <span>LOG_DATE: {new Date(testimonial.submittedAt).toISOString().split('T')[0]}</span>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                        {testimonial.status === 'Pending' && (
                            <>
                                <button
                                    onClick={() => onReject(testimonial.id)}
                                    className="flex-1 sm:flex-none group/btn relative overflow-hidden px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:text-white transition-all font-mono text-xs uppercase"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        <X className="w-3 h-3" /> Reject
                                    </span>
                                    <div className="absolute inset-0 bg-red-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                                </button>
                                <button
                                    onClick={() => onApprove(testimonial.id)}
                                    className="flex-1 sm:flex-none group/btn relative overflow-hidden px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:text-white transition-all font-mono text-xs uppercase shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        <Check className="w-3 h-3" /> Approve
                                    </span>
                                    <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                                </button>
                            </>
                        )}
                        {testimonial.status !== 'Pending' && (
                            <button
                                onClick={() => onDelete(testimonial.id)}
                                className="group/btn relative overflow-hidden p-2 rounded-lg bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white hover:border-red-500/50 transition-all ml-auto"
                                title="Delete Record"
                            >
                                <Trash2 className="w-4 h-4 relative z-10" />
                                <div className="absolute inset-0 bg-red-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AdminTestimonialCard;
