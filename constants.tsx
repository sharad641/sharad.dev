import {
    Code2,
    Rocket,
    Globe,
    Zap,
    Layout,
    Server,
    Database,
    BrainCircuit,
    TrendingUp,
    Search,
    Handshake,
    Cpu,
    ShieldCheck,
    Layers,
    Target,
    BarChart3
} from 'lucide-react';
import { Service, Project, Testimonial, FAQItem, NavItem, WhyChooseMeItem } from './types';

export const NAV_ITEMS: NavItem[] = [
    { label: 'Work', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Book Call', href: '#contact' },
];

export const SOCIAL_LINKS = {
    github: { url: "https://github.com/sharad641", label: "Github" },
    linkedin: { url: "https://linkedin.com/in/sharad-patil", label: "LinkedIn" },
    twitter: { url: "https://twitter.com", label: "Twitter" },
    email: { url: "mailto:sharadpatil02003@gmail.com", label: "Email" },
    phone: { url: "tel:+916364060716", label: "Phone" }
};

export const HERO_CONTENT = {
    badge: "Available for New Projects",
    headline: "I Build Premium Websites & Apps That Grow Your Business",
    subheadline: "Direct access to a senior full-stack developer. I turn your ideas into high-quality, modern web products. Fast delivery, clean code, and no agency fees.",
    ctaPrimary: "Start a Project",
    ctaSecondary: "View My Work"
};

export const WHY_CHOOSE_ME_ITEMS: WhyChooseMeItem[] = [
    {
        title: "Fast Delivery",
        description: "I value your time. I build core features quickly so you can launch and get feedback sooner.",
        icon: Rocket
    },
    {
        title: "Direct Access",
        description: "You work directly with me. No middlemen, no miscommunication. Just clear, direct updates.",
        icon: Handshake
    },
    {
        title: "Future-Proof Code",
        description: "I write clean, organized code that is easy to maintain and scale as your business grows.",
        icon: ShieldCheck
    }
];

export const SERVICES: Service[] = [
    {
        id: 'mvp',
        title: 'New Project Launch',
        description: 'Have an idea? I builder your initial product (MVP) with all essential features to get you to market fast.',
        icon: Rocket,
        features: ['4-6 Week Launch', 'Modern Tech Stack', 'Mobile Friendly'],
        bestFor: "Founders",
        timeline: "4-6 Weeks"
    },
    {
        id: 'scale',
        title: 'App Scaling & Fixes',
        description: 'App running slow? I optimize your existing code, fix bugs, and make it handle more users smoothly.',
        icon: TrendingUp,
        features: ['Speed Optimization', 'Bug Fixing', 'Database Tuning'],
        bestFor: "Growing Apps",
        timeline: "2-4 Weeks"
    },
    {
        id: 'tech-audit',
        title: 'Code Review',
        description: 'Worried about your code quality? I review your current app and give you a plan to improve security and speed.',
        icon: Search,
        features: ['Code Check', 'Security Audit', 'Improvement Plan'],
        bestFor: "Business Owners",
        timeline: "1 Week"
    },
    {
        id: 'fractional-cto',
        title: 'Tech Consultation',
        description: 'Need expert advice? I help you choose the right tech, hire developers, and plan your product roadmap.',
        icon: BrainCircuit,
        features: ['Tech Guidance', 'Hiring Help', 'Roadmap Planning'],
        bestFor: "Startups",
        timeline: "Ongoing"
    }
];

export const PROJECTS: Project[] = [
    {
        id: 'vtu-notes',
        title: 'VTU Notes Platform',
        category: 'Education Platform',
        description: 'A popular academic platform serving 30k+ students. Built for high performance and zero downtime.',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2000&auto=format&fit=crop',
        techStack: ['React', 'Firebase', 'Netlify', 'Algolia'],
        stats: [
            { label: 'Users', value: '30k+' },
            { label: 'Downloads', value: '42k+' },
            { label: 'Uptime', value: '99%' }
        ],
        link: 'https://vtunotesforall.in',
        github: 'https://github.com/sharad641/VTU-NOTES',
        problem: "Students needed a better way to find study materials online.",
        solution: "Built a fast, offline-capable web app that works great even on slow networks.",
        outcomes: ["Used by 40% of students", "Reduced costs by 60%"]
    },
    {
        id: 'legal-deck',
        title: 'LegalDeck',
        category: 'Legal Tech',
        description: 'A secure platform connecting clients with lawyers. Features booking, chat, and document handling.',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop',
        techStack: ['Next.js', 'PostgreSQL', 'Socket.io', 'Tailwind'],
        stats: [
            { label: 'Lawyers', value: '50+' },
            { label: 'Sessions', value: '1.2k+' },
            { label: 'Rating', value: '4.9/5' }
        ],
        link: '#',
        github: 'https://github.com/sharad641/LegalDeck',
        problem: "Finding legal help was disjointed and confusing.",
        solution: "Created an all-in-one platform for appointments, chat, and files.",
        outcomes: ["Helped 1,200+ clients", "Saved lawyers time"]
    },

];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: '1',
        name: 'Sarah Jenkins',
        role: 'Founder',
        company: 'HealthTech AI',
        content: "Sharad is amazing. He spotted technical issues we missed and fixed them before they became problems. Highly recommended.",
        image: 'https://picsum.photos/100/100?random=1'
    },
    {
        id: '2',
        name: 'David Chen',
        role: 'CTO',
        company: 'FinFlow',
        content: "We needed to handle more users, fast. Sharad upgraded our system in just 3 weeks. It works perfectly now.",
        image: 'https://picsum.photos/100/100?random=2'
    }
];

export const FAQS: FAQItem[] = [
    {
        question: "What are your working hours?",
        answer: "I align my schedule to overlap with US/EU time zones for easy communication during key project phases."
    },
    {
        question: "How much does a project cost?",
        answer: "Projects typically start from $3,000. I focus on quality and delivering real value for your business."
    },
    {
        question: "Do you offer support after launch?",
        answer: "Yes! I provide a 30-day warranty for bug fixes and can stay on for ongoing support if needed."
    },
    {
        question: "Is my idea safe?",
        answer: "100%. I am happy to sign an NDA (Non-Disclosure Agreement) before we discuss any details."
    }
];

export const PROCESS_STEPS = [
    {
        number: '01',
        title: 'Discovery',
        description: 'We discuss your idea and business goals. I help you figure out exactly what needs to be built.',
        icon: Search
    },
    {
        number: '02',
        title: 'Planning',
        description: 'I create a clear plan and design. We confirm everything before writing a single line of code.',
        icon: Layout
    },
    {
        number: '03',
        title: 'Development',
        description: 'I build your project using modern tools. You get regular updates and can see progress weekly.',
        icon: Zap
    },
    {
        number: '04',
        title: 'Launch',
        description: 'We test everything, launch it to the world, and I verify it runs smoothly with real users.',
        icon: TrendingUp
    }
];

export const ABOUT_CONTENT = {
    title: "About Me",
    highlight: "More Than Code",
    bio: [
        "I'm a developer who cares about your business success. I specialize in building fast, scalable web applications that help startups grow. My goal is to turn your vision into a reliable, high-performing product.",
        "With experience scaling platforms to over 30,000 users, I know what it takes to build software that lasts. I don't just complete tasks; I act as a technical partner to help you make the right product decisions.",
        "Whether you are launching a new idea or upgrading an existing app, I bring the expertise to get it done right."
    ],
    stats: [
        { label: "Users Served", value: "30k+" },
        { label: "Uptime", value: "99%" },
        { label: "Projects", value: "12+" }
    ]
};
