import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Server, Cpu, Cloud, Layers, Shield, Smartphone, Terminal, Zap, Box } from 'lucide-react';

const TECH_STACK = [
    { name: 'React', icon: Code2 },
    { name: 'Next.js', icon: Globe },
    { name: 'Node.js', icon: Server },
    { name: 'TypeScript', icon: Terminal },
    { name: 'Firebase', icon: Database },
    { name: 'AWS', icon: Cloud },
    { name: 'Tailwind', icon: Layers },
    { name: 'GraphQL', icon: Zap },
    { name: 'Docker', icon: Box },
    { name: 'PostgreSQL', icon: Database },
    { name: 'Redis', icon: Cpu },
    { name: 'React Native', icon: Smartphone },
];

const TechStack: React.FC = () => {
    return (
        <section className="py-10 bg-black border-y border-white/5 relative overflow-hidden backdrop-blur-sm">
            {/* Fade Gradients */}
            <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-black to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-black to-transparent z-10"></div>

            <div className="flex">
                {/* Double the list for seamless loop */}
                {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
                    <motion.div
                        key={index}
                        initial={{ x: 0 }}
                        animate={{ x: "-100%" }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex-shrink-0 flex items-center gap-3 mx-8 group cursor-default relative"
                    >
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-white/5 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-all duration-500 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:via-indigo-500/10 transition-all duration-500" />
                            <tech.icon className="w-6 h-6 text-zinc-500 group-hover:text-indigo-400 transition-colors relative z-10" />

                            {/* Scanner Line */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-indigo-500/50 -translate-x-full group-hover:animate-[scan_2s_ease-in-out_infinite]" />
                        </div>
                        <span className="text-lg font-medium tracking-tight font-mono text-zinc-500 group-hover:text-white transition-colors">{tech.name}</span>
                    </motion.div>
                ))}

                {/* Second duplicate set to ensure no gaps on wide screens (Triple buffer) */}
                {[...TECH_STACK].map((tech, index) => (
                    <motion.div
                        key={`extra-${index}`}
                        initial={{ x: 0 }}
                        animate={{ x: "-100%" }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex-shrink-0 flex items-center gap-3 mx-8 group cursor-default relative"
                    >
                        <div className="p-3 rounded-xl bg-zinc-900/50 border border-white/5 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10 transition-all duration-500 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:via-indigo-500/10 transition-all duration-500" />
                            <tech.icon className="w-6 h-6 text-zinc-500 group-hover:text-indigo-400 transition-colors relative z-10" />

                            {/* Scanner Line */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-indigo-500/50 -translate-x-full group-hover:animate-[scan_2s_ease-in-out_infinite]" />
                        </div>
                        <span className="text-lg font-medium tracking-tight font-mono text-zinc-500 group-hover:text-white transition-colors">{tech.name}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default TechStack;
