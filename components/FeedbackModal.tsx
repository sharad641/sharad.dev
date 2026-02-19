import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Send, CheckCircle2, Sparkles, Shield } from 'lucide-react';
import StarRating from './StarRating';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';
import { useAuth } from './AuthContext';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectId: string;
    projectTitle: string;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, projectId, projectTitle }) => {
    const { user } = useAuth();
    const [rating, setRating] = useState(0);
    const [testimonial, setTestimonial] = useState('');
    const [showName, setShowName] = useState(true);
    const [showPhoto, setShowPhoto] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user || rating === 0 || !testimonial.trim()) {
            return;
        }

        setIsSubmitting(true);

        try {
            await push(ref(database, 'testimonials'), {
                userId: user.uid,
                projectId,
                projectTitle,
                rating,
                text: testimonial.trim(),
                displayName: user.displayName || 'Anonymous',
                photoURL: user.photoURL || '',
                showName,
                showPhoto,
                status: 'Pending',
                submittedAt: new Date().toISOString(),
                approvedAt: null,
                approvedBy: null
            });

            setIsSuccess(true);
            setTimeout(() => {
                onClose();
                // Reset form
                setRating(0);
                setTestimonial('');
                setShowName(true);
                setShowPhoto(true);
                setIsSuccess(false);
            }, 2500);
        } catch (error) {
            console.error('Error submitting feedback:', error);
            alert('Failed to submit feedback. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6"
            >
                {/* Backdrop with Blur */}
                <motion.div
                    initial={{ backdropFilter: 'blur(0px)' }}
                    animate={{ backdropFilter: 'blur(12px)' }}
                    exit={{ backdropFilter: 'blur(0px)' }}
                    className="absolute inset-0 bg-black/70"
                    onClick={onClose}
                />

                {/* Modal Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative w-full max-w-2xl max-h-[95vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Modern Glassmorphism Card */}
                    <div className="glass-card-strong rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-premium relative overflow-hidden">
                        {/* Animated Background Gradients */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

                        {/* Close Button - Premium Style */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 group z-10"
                        >
                            <X className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-white transition-colors" />
                        </button>

                        {!isSuccess ? (
                            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 relative z-10">
                                {/* Header - Enhanced */}
                                <div className="text-center sm:text-left">
                                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-4">
                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm border border-indigo-500/30 shadow-glow-indigo">
                                            <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-300" />
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-white mb-2 tracking-tight">
                                                Share Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Experience</span>
                                            </h2>
                                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                <p className="text-xs sm:text-sm text-zinc-400 font-medium">{projectTitle}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                                        Your insights help us grow and assist future clients in making informed decisions.
                                    </p>
                                </div>

                                {/* Rating Section - Enhanced */}
                                <div className="p-5 sm:p-6 bg-gradient-to-br from-zinc-900/80 to-black/40 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <label className="block text-sm sm:text-base font-bold text-white mb-4 flex items-center gap-2">
                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                        Rate Your Experience
                                        <span className="text-red-400">*</span>
                                    </label>
                                    <div className="flex justify-center sm:justify-start">
                                        <StarRating rating={rating} onRatingChange={setRating} size="lg" />
                                    </div>
                                    <AnimatePresence mode="wait">
                                        {rating > 0 && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="mt-4 p-3 bg-white/5 rounded-xl border border-white/5"
                                            >
                                                <p className="text-sm font-medium text-center">
                                                    {rating === 5 && <span className="text-emerald-400">🎉 Excellent! Thank you!</span>}
                                                    {rating === 4 && <span className="text-cyan-400">👍 Great experience!</span>}
                                                    {rating === 3 && <span className="text-indigo-400">👌 Good work!</span>}
                                                    {rating === 2 && <span className="text-amber-400">😐 Room for improvement</span>}
                                                    {rating === 1 && <span className="text-red-400">😔 We'll do better</span>}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Testimonial - Enhanced */}
                                <div>
                                    <label className="block text-sm sm:text-base font-bold text-white mb-3 flex items-center gap-2">
                                        <Send className="w-4 h-4 text-indigo-400" />
                                        Your Testimonial
                                        <span className="text-red-400">*</span>
                                    </label>
                                    <div className="relative">
                                        <textarea
                                            value={testimonial}
                                            onChange={(e) => setTestimonial(e.target.value)}
                                            placeholder="Share what made this project special. How was the collaboration? What results did you achieve? Your story matters..."
                                            rows={5}
                                            className="w-full px-4 py-4 bg-zinc-900/60 border border-white/10 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none leading-relaxed text-sm sm:text-base"
                                            required
                                        />
                                        <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-lg border border-white/10">
                                            <p className="text-xs font-mono text-zinc-500">
                                                {testimonial.length}<span className="text-zinc-600">/500</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Privacy Options - Modern Cards */}
                                <div className="space-y-3 p-5 sm:p-6 bg-gradient-to-br from-zinc-900/60 to-black/40 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Shield className="w-4 h-4 text-emerald-400" />
                                        <p className="text-sm sm:text-base font-bold text-white">Privacy Settings</p>
                                    </div>
                                    <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 cursor-pointer transition-all group">
                                        <input
                                            type="checkbox"
                                            checked={showName}
                                            onChange={(e) => setShowName(e.target.checked)}
                                            className="w-5 h-5 rounded-md bg-zinc-800 border-2 border-zinc-700 text-indigo-500 focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-0 cursor-pointer transition-all"
                                        />
                                        <span className="text-sm sm:text-base text-zinc-300 group-hover:text-white transition-colors flex-1">Display my name publicly</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 cursor-pointer transition-all group">
                                        <input
                                            type="checkbox"
                                            checked={showPhoto}
                                            onChange={(e) => setShowPhoto(e.target.checked)}
                                            className="w-5 h-5 rounded-md bg-zinc-800 border-2 border-zinc-700 text-indigo-500 focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-0 cursor-pointer transition-all"
                                        />
                                        <span className="text-sm sm:text-base text-zinc-300 group-hover:text-white transition-colors flex-1">Display my profile photo</span>
                                    </label>
                                </div>

                                {/* Submit Button - Premium */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting || rating === 0 || !testimonial.trim()}
                                    className="w-full btn-modern px-6 py-4 sm:py-5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 text-white font-bold rounded-2xl hover:shadow-glow-indigo disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 text-base sm:text-lg shadow-premium group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            <span className="relative z-10">Submitting...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5 relative z-10" />
                                            <span className="relative z-10">Submit Feedback</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                                className="text-center py-12 sm:py-16 relative z-10"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", damping: 15 }}
                                    className="inline-flex p-6 sm:p-8 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 backdrop-blur-sm border border-emerald-500/30 mb-6 sm:mb-8 shadow-glow-cyan"
                                >
                                    <CheckCircle2 className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-400 animate-pulse" />
                                </motion.div>
                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight"
                                >
                                    Thank You!
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base leading-relaxed px-4"
                                >
                                    Your feedback has been submitted successfully. It will appear on our testimonials page after admin approval.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="mt-6 flex items-center justify-center gap-2 text-xs sm:text-sm text-zinc-500"
                                >
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>Closing automatically...</span>
                                </motion.div>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FeedbackModal;
