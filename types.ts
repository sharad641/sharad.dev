
import { LucideIcon } from 'lucide-react';

export interface NavItem {
    label: string;
    href: string;
}

export interface WhyChooseMeItem {
    title: string;
    description: string;
    icon: LucideIcon;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    features: string[];
    bestFor?: string;
    timeline?: string;
    startingPrice?: string;
}

export interface ProjectStat {
    label: string;
    value: string;
}

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    techStack: string[];
    stats: ProjectStat[];
    link?: string;
    github?: string;
    problem?: string;
    solution?: string;
    outcomes?: string[];
}

export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
    image: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}
