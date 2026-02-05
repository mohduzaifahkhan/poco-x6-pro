'use client';

import { useRef, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { OverviewScroll } from './OverviewScroll';

export function OverviewLayout() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // --- Text Overlay Animations ---

    // 1. Intro (0-20%)
    const opacityIntro = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const scaleIntro = useTransform(scrollYProgress, [0, 0.2], [1, 1.2]);

    // 2. Display Feature (25-45%)
    const opacityDisplay = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const yDisplay = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    // 3. Design Feature (50-70%)
    const opacityDesign = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]);
    const xDesign = useTransform(scrollYProgress, [0.5, 0.7], [-50, 0]);

    // 4. Final/Outro (80-100%)
    const opacityOutro = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const scaleOutro = useTransform(scrollYProgress, [0.8, 1], [0.9, 1]);

    // Video Progress (0 - 100%)
    const videoProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={containerRef} className="relative h-[600vh] w-full bg-black">

            {/* Fixed Background Canvas */}
            <div className="fixed inset-0 z-0">
                <VideoWrapper progress={videoProgress} />
                {/* Vignette Overlay */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-60" />
            </div>

            {/* Fixed Content Overlay */}
            <div className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">

                {/* 1. Intro */}
                <motion.div
                    style={{ opacity: opacityIntro, scale: scaleIntro }}
                    className="text-center z-20"
                >
                    <h1 className="text-6xl md:text-9xl font-houstender font-bold text-white drop-shadow-2xl mb-4">
                        POCO X6 Pro
                    </h1>
                    <p className="text-xl md:text-2xl text-brand-cyan tracking-widest uppercase font-medium">
                        The Speed Species
                    </p>
                </motion.div>

                {/* 2. Display */}
                <motion.div
                    style={{ opacity: opacityDisplay, y: yDisplay }}
                    className="absolute left-8 md:left-24 max-w-lg"
                >
                    <h2 className="text-5xl md:text-7xl font-houstender font-bold text-white mb-6">
                        CrystalRes<br />120Hz Flow
                    </h2>
                    <p className="text-lg text-gray-300 font-light leading-relaxed">
                        Experience the most immersive display in its class.
                        Targeting 1.5K resolution for sharper details and smoother motion.
                    </p>
                </motion.div>

                {/* 3. Design */}
                <motion.div
                    style={{ opacity: opacityDesign, x: xDesign }}
                    className="absolute right-8 md:right-24 text-right max-w-lg"
                >
                    <h2 className="text-5xl md:text-7xl font-houstender font-bold text-white mb-6">
                        Premium Design
                    </h2>
                    <p className="text-lg text-gray-300 font-light leading-relaxed">
                        Ultra-slim bezel design. A perfect balance of aesthetics and ergonomics.
                        Feel the premium texture and build quality.
                    </p>
                </motion.div>

                {/* 4. Outro */}
                <motion.div
                    style={{ opacity: opacityOutro, scale: scaleOutro }}
                    className="text-center max-w-2xl px-6"
                >
                    <h2 className="text-4xl md:text-6xl font-houstender font-bold text-white mb-8">
                        Experience the Evolution
                    </h2>
                    <div className="pointer-events-auto">
                        <button className="px-8 py-3 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-bold hover:shadow-[0_0_30px_rgba(0,214,255,0.4)] transition-all">
                            Buy Now
                        </button>
                    </div>
                </motion.div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                style={{ opacity: opacityIntro }}
                className="fixed bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-sm animate-bounce z-20"
            >
                SCROLL TO EXPLORE
            </motion.div>

        </div>
    );
}

function VideoWrapper({ progress }: { progress: any }) {
    const [prog, setProg] = useState(0);

    useMotionValueEvent(progress, "change", (latest) => {
        setProg(latest as number);
    });

    return <OverviewScroll progress={prog} />;
}
