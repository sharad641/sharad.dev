import React from 'react';

interface MagicBorderProps {
    children: React.ReactNode;
    className?: string;
}

const MagicBorder: React.FC<MagicBorderProps> = ({ children, className = "" }) => {
    return (
        <div className={`relative group isolate ${className} rounded-3xl`}>
            {/* Animated Gradient Border */}
            <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-r from-primary-500 via-purple-500 to-blue-500 opacity-75 blur-sm transition duration-1000 group-hover:opacity-100 group-hover:duration-200 animate-gradient-xy"></div>
            <div className="absolute -inset-[1px] rounded-3xl bg-dark-900"></div>

            {/* Inner Content */}
            <div className="relative h-full w-full rounded-3xl bg-dark-900">
                {children}
            </div>
        </div>
    );
};

export default MagicBorder;
