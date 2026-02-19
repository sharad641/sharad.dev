import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', text }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12'
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <motion.div
                className={`${sizeClasses[size]} border-4 border-white/10 border-t-indigo-500 rounded-full`}
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            {text && <p className="text-zinc-400 text-sm">{text}</p>}
        </div>
    );
};

// Skeleton loader for cards
export const SkeletonCard: React.FC = () => {
    return (
        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-6 animate-pulse">
            <div className="h-4 bg-zinc-800 rounded w-3/4 mb-4"></div>
            <div className="h-3 bg-zinc-800 rounded w-1/2 mb-3"></div>
            <div className="h-3 bg-zinc-800 rounded w-2/3"></div>
        </div>
    );
};

// Skeleton loader for project cards
export const SkeletonProjectCard: React.FC = () => {
    return (
        <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6 animate-pulse">
            <div className="mb-4">
                <div className="h-6 bg-zinc-800 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-zinc-800 rounded w-2/3 mb-3"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3  mb-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-20 bg-zinc-800 rounded-xl"></div>
                ))}
            </div>
            <div className="flex gap-3">
                <div className="h-10 bg-zinc-800 rounded-xl flex-1"></div>
                <div className="h-10 bg-zinc-800 rounded-xl flex-1"></div>
            </div>
        </div>
    );
};

// Skeleton loader for booking cards
export const SkeletonBookingCard: React.FC = () => {
    return (
        <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6 animate-pulse relative">
            <div className="absolute top-0 left-0 w-2 h-full bg-zinc-800 rounded-l-3xl"></div>
            <div className="pl-4">
                <div className="h-3 bg-zinc-800 rounded w-20 mb-2"></div>
                <div className="h-5 bg-zinc-800 rounded w-32 mb-1"></div>
                <div className="h-4 bg-zinc-800 rounded w-24 mb-4"></div>
                <div className="space-y-2 mb-4">
                    <div className="h-3 bg-zinc-800 rounded w-full"></div>
                    <div className="h-3 bg-zinc-800 rounded w-full"></div>
                    <div className="h-3 bg-zinc-800 rounded w-3/4"></div>
                </div>
                <div className="h-10 bg-zinc-800 rounded-xl"></div>
            </div>
        </div>
    );
};

// Full page loader
export const PageLoader: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="text-center">
                <motion.div
                    className="w-16 h-16 border-4 border-white/10 border-t-indigo-500 rounded-full mx-auto mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <p className="text-zinc-400">{text}</p>
            </div>
        </div>
    );
};

// Button loading state
interface ButtonLoadingProps {
    isLoading: boolean;
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit';
    disabled?: boolean;
}

export const ButtonWithLoading: React.FC<ButtonLoadingProps> = ({
    isLoading,
    children,
    className = '',
    onClick,
    type = 'button',
    disabled = false
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={isLoading || disabled}
            className={`${className} ${isLoading || disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                    <motion.div
                        className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Loading...
                </span>
            ) : children}
        </button>
    );
};

export default LoadingSpinner;
