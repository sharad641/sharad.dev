import React from 'react';

const Stats: React.FC = () => {
    return (
        <section className="py-10 bg-black border-y border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: "Projects Deployed", value: "15+" },
                        { label: "Downloads Managed", value: "42K+" },
                        { label: "Active Users Served", value: "30K+" },
                        { label: "Client ROI Avg", value: "300%" }
                    ].map((stat, index) => (
                        <div key={index} className="text-center group cursor-default">
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-zinc-300 transition-colors">{stat.value}</div>
                            <div className="text-xs md:text-sm text-slate-500 uppercase tracking-widest font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
