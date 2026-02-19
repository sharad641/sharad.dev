
import React from 'react';
import { motion } from 'framer-motion';

const GridBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Perspective Grid */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_80%,transparent)]">
                <div
                    className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:perspective(1000px)_rotateX(60deg)] origin-top h-[200%] w-full -mt-[20%]"
                />
            </div>

            {/* Glowing Orbs/Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/10 rounded-[100%] blur-[100px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
        </div>
    );
};

export default GridBackground;
