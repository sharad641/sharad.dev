import React from 'react';
import { motion } from 'framer-motion';
import {
    Inbox,
    Search,
    FolderOpen,
    MessageSquare,
    Calendar,
    FileText,
    Users,
    Rocket,
    LucideIcon
} from 'lucide-react';

interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    type?: 'default' | 'search' | 'projects' | 'messages' | 'bookings' | 'files';
}

const EmptyState: React.FC<EmptyStateProps> = ({
    icon,
    title,
    description,
    actionLabel,
    onAction,
    type = 'default'
}) => {
    // Auto-select icon based on type if not provided
    const getIconByType = () => {
        switch (type) {
            case 'search':
                return Search;
            case 'projects':
                return FolderOpen;
            case 'messages':
                return MessageSquare;
            case 'bookings':
                return Calendar;
            case 'files':
                return FileText;
            default:
                return Inbox;
        }
    };

    const Icon = icon || getIconByType();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 px-4 text-center"
        >
            {/* Icon */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Icon className="w-12 h-12 text-zinc-600 group-hover:text-zinc-400 transition-colors relative z-10" />
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

            {/* Description */}
            <p className="text-zinc-400 max-w-md mb-6">{description}</p>

            {/* Action Button */}
            {actionLabel && onAction && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    onClick={onAction}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40"
                >
                    {actionLabel}
                </motion.button>
            )}
        </motion.div>
    );
};

// Specific empty state presets
export const EmptyProjects: React.FC<{ onCreateProject?: () => void }> = ({ onCreateProject }) => (
    <EmptyState
        type="projects"
        title="No Projects Yet"
        description="Start your first project to begin tracking your work and collaborating efficiently."
        actionLabel="Create Project"
        onAction={onCreateProject}
    />
);

export const EmptyMessages: React.FC = () => (
    <EmptyState
        type="messages"
        title="No Messages"
        description="Your message inbox is empty. When you receive messages, they'll appear here."
    />
);

export const EmptyBookings: React.FC<{ onCreateBooking?: () => void }> = ({ onCreateBooking }) => (
    <EmptyState
        type="bookings"
        title="No Bookings Found"
        description="You don't have any bookings yet. Schedule a consultation to get started."
        actionLabel="Schedule Meeting"
        onAction={onCreateBooking}
    />
);

export const EmptySearchResults: React.FC<{ query?: string }> = ({ query }) => (
    <EmptyState
        type="search"
        title="No Results Found"
        description={query ? `We couldn't find anything matching "${query}". Try different keywords.` : "Try adjusting your search criteria."}
    />
);

export const EmptyFiles: React.FC<{ onUpload?: () => void }> = ({ onUpload }) => (
    <EmptyState
        type="files"
        title="No Files Uploaded"
        description="Upload your first file to share documents and resources with your team."
        actionLabel="Upload File"
        onAction={onUpload}
    />
);

// Welcome/Onboarding Empty State
export const WelcomeState: React.FC<{ userName?: string; onGetStarted?: () => void }> = ({
    userName,
    onGetStarted
}) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center mb-6 relative overflow-hidden"
        >
            <Rocket className="w-16 h-16 text-indigo-400" />
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 animate-pulse"></div>
        </motion.div>

        <h2 className="text-3xl font-bold text-white mb-2">
            Welcome{userName ? `, ${userName}` : ''}! 🎉
        </h2>
        <p className="text-zinc-400 max-w-md mb-6">
            You're all set! Explore your dashboard, track projects, and stay connected with your team.
        </p>

        {onGetStarted && (
            <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/50 hover:shadow-indigo-500/70"
            >
                Get Started
            </button>
        )}
    </motion.div>
);

export default EmptyState;
