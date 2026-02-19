import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

interface InsightCardProps {
    title: string;
    category: string;
    description: string;
    image: string;
    readTime: string;
    link: string;
}

const InsightCard: React.FC<InsightCardProps> = ({ title, category, description, image, readTime, link }) => {
    return (
        <a href={link} className="group relative block h-full">
            <div className="relative h-full overflow-hidden rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-white/5">
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{category}</span>
                        <div className="flex items-center text-xs text-slate-500">
                            <Clock className="mr-1.5 h-3.5 w-3.5" />
                            {readTime}
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-zinc-300 transition-colors line-clamp-2">
                        {title}
                    </h3>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                        {description}
                    </p>

                    <div className="flex items-center text-sm font-medium text-white group-hover:translate-x-1 transition-transform">
                        Read Article
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                </div>
            </div>
        </a>
    );
};

export default InsightCard;
