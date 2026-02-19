import React from 'react';
import InsightCard from './InsightCard';
import { ArrowRight } from 'lucide-react';

const INSIGHTS_DATA = [
    {
        title: "Scaling Node.js Microservices to 100k Concurrent Users",
        category: "Backend Architecture",
        description: "A deep dive into event loops, clustering, and Redis caching strategies that kept our API latency under 50ms during peak load.",
        image: "https://images.unsplash.com/photo-1558494949-ef2bb6db8744?q=80&w=2070&auto=format&fit=crop",
        readTime: "8 min read",
        link: "#"
    },
    {
        title: "The Future of AI Agents in B2B SaaS",
        category: "Artificial Intelligence",
        description: "How autonomous agents are replacing traditional CRUD interfaces and what it means for the next generation of product engineering.",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
        readTime: "6 min read",
        link: "#"
    },
    {
        title: "Optimizing React Performance for Complex Dashboards",
        category: "Frontend Engineering",
        description: "Techniques for preventing re-renders in large-scale applications using memoization, virtualization, and state management best practices.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
        readTime: "12 min read",
        link: "#"
    }
];

const Insights: React.FC = () => {
    return (
        <section id="insights" className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-2">Thoughts & Writeups</h2>
                        <h3 className="font-heading text-3xl md:text-5xl font-bold text-white">Engineering Insights</h3>
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-white hover:text-zinc-300 transition-colors group">
                        View all articles
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {INSIGHTS_DATA.map((insight, index) => (
                        <InsightCard key={index} {...insight} />
                    ))}
                </div>

                {/* Mobile CTA */}
                <div className="mt-12 text-center md:hidden">
                    <a href="#" className="inline-flex items-center gap-2 text-white hover:text-zinc-300 transition-colors">
                        View all articles
                        <ArrowRight className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Insights;
