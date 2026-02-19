import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Preloader from './Preloader';
import CustomCursor from './CustomCursor';
import SmoothScroll from './SmoothScroll';
import ScrollProgress from './ScrollProgress';
import CommandPalette from './CommandPalette';
import TechStack from './TechStack';
import Services from './Services';
import Portfolio from './Portfolio';
import Testimonials from './Testimonials';
import Process from './Process';
import Contact from './Contact';
import About from './About';
import Footer from './Footer';
import BackToTop from './BackToTop';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-black text-slate-200 cursor-none">
            <Preloader />
            <CustomCursor />
            <ScrollProgress />
            <Navbar />
            <CommandPalette />
            <SmoothScroll>
                <main>
                    <Hero />
                    <TechStack />
                    <About />
                    <Portfolio />
                    <Services />
                    <Testimonials />
                    <Process />
                    <Contact />
                </main>
                <Footer />
                <BackToTop />
            </SmoothScroll>
        </div>
    );
};

export default Home;
