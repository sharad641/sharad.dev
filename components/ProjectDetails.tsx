import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ArrowLeft, Github, Globe, Calendar, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

const ProjectDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // Find the project
    const projectIndex = PROJECTS.findIndex(p => p.id === id);
    const project = PROJECTS[projectIndex];

    // Find next/prev projects for navigation
    const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;
    const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2 bg-white text-black rounded-full font-bold hover:bg-zinc-200"
                    >
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-slate-200 selection:bg-indigo-500/30">
            <Navbar />

            <main className="pt-32 pb-20">
                {/* Hero Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                    <button
                        onClick={() => navigate(-1)}
                        className="group flex items-center gap-2 text-zinc-500 hover:text-white mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono tracking-widest uppercase mb-6">
                                {project.category}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                                {project.title}
                            </h1>
                            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-10">
                                {project.link && project.link !== '#' && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
                                    >
                                        <Globe className="w-5 h-5" /> Live Demo
                                    </a>
                                )}
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-8 py-3 bg-white/5 text-white border border-white/10 rounded-full font-medium hover:bg-white/10 transition-colors inline-flex items-center gap-2"
                                    >
                                        <Github className="w-5 h-5" /> View Code
                                    </a>
                                )}
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-white/10">
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Role</div>
                                    <div className="text-white font-medium">Lead Developer</div>
                                </div>
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Timeline</div>
                                    <div className="text-white font-medium">4 Weeks</div>
                                </div>
                                <div className="col-span-2">
                                    <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">Core Stack</div>
                                    <div className="text-white font-medium truncate">
                                        {project.techStack.slice(0, 3).join(', ')}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </motion.div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* The Challenge */}
                    {project.problem && (
                        <div className="mb-20">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">1</span>
                                The Challenge
                            </h2>
                            <p className="text-lg text-zinc-400 leading-relaxed pl-11 border-l-2 border-white/5">
                                {project.problem}
                            </p>
                        </div>
                    )}

                    {/* The Solution */}
                    {project.solution && (
                        <div className="mb-20">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">2</span>
                                The Solution
                            </h2>
                            <p className="text-lg text-zinc-400 leading-relaxed pl-11 border-l-2 border-white/5">
                                {project.solution}
                            </p>

                            {/* Tech Stack deep dive */}
                            <div className="mt-8 pl-11">
                                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Technologies Used</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech, i) => (
                                        <span key={i} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 font-mono text-sm">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* The Outcome */}
                    {project.outcomes && (
                        <div className="mb-20">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">3</span>
                                Key Outcomes
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-11">
                                {project.outcomes.map((outcome, i) => (
                                    <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                                        <span className="text-zinc-300">{outcome}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 pl-11">
                                {project.stats.map((stat, i) => (
                                    <div key={i} className="p-4 bg-zinc-900 border border-white/10 rounded-xl text-center">
                                        <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Navigation Footer */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 border-t border-white/10 pt-10">
                    <div className="flex justify-between items-center">
                        {prevProject ? (
                            <button
                                onClick={() => navigate(`/projects/${prevProject.id}`)}
                                className="group text-left"
                            >
                                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 group-hover:text-indigo-400 transition-colors">Previous Project</div>
                                <div className="text-xl font-bold text-white flex items-center gap-2">
                                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                    {prevProject.title}
                                </div>
                            </button>
                        ) : <div></div>}

                        {nextProject ? (
                            <button
                                onClick={() => navigate(`/projects/${nextProject.id}`)}
                                className="group text-right"
                            >
                                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 group-hover:text-indigo-400 transition-colors">Next Project</div>
                                <div className="text-xl font-bold text-white flex items-center gap-2">
                                    {nextProject.title}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        ) : <div></div>}
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default ProjectDetails;
