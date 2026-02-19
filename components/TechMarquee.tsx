import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Server, Cpu, Layers, ShieldCheck, Zap } from 'lucide-react';

const technologies = [
    { name: 'React', icon: Code2 },
    { name: 'Node.js', icon: Server },
    { name: 'AWS', icon: Globe },
    { name: 'PostgreSQL', icon: Database },
    { name: 'Python', icon: Code2 },
    { name: 'Docker', icon: Layers },
    { name: 'GraphQL', icon: Zap },
    { name: 'Redis', icon: Database },
    { name: 'TensorFlow', icon: Cpu },
    { name: 'CyberSec', icon: ShieldCheck },
];

const TechMarquee: React.FC = () => {
    return (
        <div className="py-10 bg-dark-950 border-b border-white/5 overflow-hidden relative z-20">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10"></div>

            <div className="flex">
                <motion.div
                    className="flex gap-16 flex-shrink-0 pr-16"
                    animate={{ x: "-100%" }}
                    transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                >
                    {[...technologies, ...technologies].map((tech, index) => {
                        const Icon = tech.icon;
                        return (
                            <div key={index} className="flex items-center gap-3 text-slate-500 hover:text-primary-400 transition-colors group cursor-default">
                                <Icon className="h-8 w-8 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all" />
                                <span className="text-2xl font-bold tracking-tight opacity-50 group-hover:opacity-100 transition-opacity">{tech.name}</span>
                            </div>
                        );
                    })}
                </motion.div>

                {/* Duplicate for seamless loop */}
                <motion.div
                    className="flex gap-16 flex-shrink-0 pr-16"
                    animate={{ x: "-100%" }}
                    transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                >
                    {[...technologies, ...technologies].map((tech, index) => {
                        const Icon = tech.icon;
                        return (
                            <div key={`dup-${index}`} className="flex items-center gap-3 text-slate-500 hover:text-primary-400 transition-colors group cursor-default">
                                <Icon className="h-8 w-8 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)] transition-all" />
                                <span className="text-2xl font-bold tracking-tight opacity-50 group-hover:opacity-100 transition-opacity">{tech.name}</span>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </div>
    );
};

export default TechMarquee;
