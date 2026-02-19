import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import { database } from '../firebase';
import { ref, onValue } from 'firebase/database';
import StarRating from './StarRating';

interface Testimonial {
    id: string;
    rating: number;
    text: string;
    displayName: string;
    photoURL: string;
    showName: boolean;
    showPhoto: boolean;
    projectTitle: string;
    submittedAt: string;
}

const Testimonials: React.FC = () => {
    const [dynamicTestimonials, setDynamicTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const testimonialsRef = ref(database, 'testimonials');
        onValue(testimonialsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const approved = Object.entries(data)
                    .map(([key, value]: [string, any]) => ({ id: key, ...value }))
                    .filter((t: any) => t.status === 'Approved')
                    .sort((a: any, b: any) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
                    .slice(0, 6); // Show up to 6 testimonials
                setDynamicTestimonials(approved);
            }
            setLoading(false);
        });
    }, []);

    // Merge dynamic testimonials with static ones, prioritizing dynamic
    const displayTestimonials = dynamicTestimonials.length > 0 ? dynamicTestimonials : TESTIMONIALS;

    return (
        <section className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-4">Boardroom Feedback</h2>
                    <h3 className="font-heading text-4xl md:text-5xl font-bold text-white">
                        Trusted by <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Industry Leaders</span>
                    </h3>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl animate-pulse">
                                <div className="h-20 bg-white/5 rounded mb-8"></div>
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-full bg-white/5"></div>
                                    <div className="flex-1">
                                        <div className="h-4 bg-white/5 rounded mb-2 w-3/4"></div>
                                        <div className="h-3 bg-white/5 rounded w-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {displayTestimonials.map((testimonial, index) => {
                            // Check if it's a dynamic testimonial or static
                            const isDynamic = 'id' in testimonial && 'rating' in testimonial;

                            return (
                                <div key={index} className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.04] transition-colors relative group">
                                    <Quote className="absolute top-8 right-8 h-10 w-10 text-white/5 rotate-180" />

                                    {isDynamic && (testimonial as Testimonial).rating && (
                                        <div className="mb-4">
                                            <StarRating rating={(testimonial as Testimonial).rating} readonly size="sm" />
                                        </div>
                                    )}

                                    <p className="text-slate-300 leading-relaxed mb-8 italic">
                                        "{isDynamic ? (testimonial as Testimonial).text : (testimonial as any).content}"
                                    </p>

                                    <div className="flex items-center gap-4">
                                        {isDynamic ? (
                                            <>
                                                {(testimonial as Testimonial).showPhoto && (testimonial as Testimonial).photoURL ? (
                                                    <img
                                                        src={(testimonial as Testimonial).photoURL}
                                                        alt={(testimonial as Testimonial).displayName}
                                                        className="h-12 w-12 rounded-full object-cover border border-white/10"
                                                    />
                                                ) : (
                                                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm border border-white/10">
                                                        {(testimonial as Testimonial).showName ? (testimonial as Testimonial).displayName.charAt(0) : 'A'}
                                                    </div>
                                                )}
                                                <div>
                                                    <div className="text-white font-bold">
                                                        {(testimonial as Testimonial).showName ? (testimonial as Testimonial).displayName : 'Anonymous'}
                                                    </div>
                                                    <div className="text-slate-500 text-sm">Client • {(testimonial as Testimonial).projectTitle}</div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <img src={(testimonial as any).image} alt={(testimonial as any).name} className="h-12 w-12 rounded-full object-cover border border-white/10" />
                                                <div>
                                                    <div className="text-white font-bold">{(testimonial as any).name}</div>
                                                    <div className="text-slate-500 text-sm">{(testimonial as any).role}, {(testimonial as any).company}</div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;

