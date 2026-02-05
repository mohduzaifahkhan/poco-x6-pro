'use client';

import { useRef, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { ProcessorScroll } from './ProcessorScroll';

export function ProcessorLayout() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // --- Transforms for Text Sections ---

    // 1. Title Sequence (0 - 20%)
    const opacityTitle = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const scaleTitle = useTransform(scrollYProgress, [0, 0.2], [1, 1.2]);
    const blurTitle = useTransform(scrollYProgress, [0, 0.15], ["0px", "10px"]);

    // 2. Architecture Detail (25% - 45%)
    const opacityArch = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const yArch = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    // 3. Efficiency Stats (50% - 70%)
    const opacityStats = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]);
    const xStats = useTransform(scrollYProgress, [0.5, 0.7], [-50, 0]);

    // 4. Final Conclusion (75% - 95%)
    const opacityOutro = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);
    const scaleOutro = useTransform(scrollYProgress, [0.8, 1], [0.9, 1]);

    // Video Progress (0 - 100%)
    const videoProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-black">

            {/* Fixed Background Canvas */}
            <div className="fixed inset-0 z-0">
                <VideoWrapper progress={videoProgress} />
                {/* Cinematic Vignette */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80" />
            </div>

            {/* Fixed Content Overlay */}
            <div className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">

                {/* 1. Main Title Intro */}
                <motion.div
                    style={{ opacity: opacityTitle, scale: scaleTitle, filter: blurTitle }}
                    className="text-center z-20 mix-blend-difference"
                >
                    <h2 className="text-xl md:text-3xl text-brand-cyan tracking-[0.5em] uppercase font-medium mb-4">
                        MediaTek
                    </h2>
                    <h1 className="text-6xl md:text-9xl font-houstender font-black tracking-tighter text-white drop-shadow-[0_0_80px_rgba(0,214,255,0.3)]">
                        DIMENSITY<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-cyan">
                            8300-ULTRA
                        </span>
                    </h1>
                </motion.div>

                {/* 2. Architecture Highlight */}
                <motion.div
                    style={{ opacity: opacityArch, y: yArch }}
                    className="absolute bottom-24 left-8 md:left-24 max-w-xl text-left"
                >
                    <div className="h-1 w-20 bg-brand-cyan mb-6" />
                    <h3 className="text-4xl md:text-7xl font-houstender font-bold text-white mb-4 leading-tight">
                        4nm Process<br />Technology
                    </h3>
                    <p className="text-xl text-gray-400 font-light leading-relaxed">
                        Built on TSMC's enhanced 4nm process. Experience peak performance with significantly reduced power consumption.
                    </p>
                </motion.div>

                {/* 3. Efficiency Stats */}
                <motion.div
                    style={{ opacity: opacityStats, x: xStats }}
                    className="absolute top-1/3 right-8 md:right-24 max-w-lg text-right"
                >
                    <h3 className="text-8xl font-houstender font-black text-transparent bg-clip-text bg-white/10 mb-2">
                        +20%
                    </h3>
                    <h4 className="text-3xl font-bold text-white mb-4">
                        Peak Performance
                    </h4>
                    <p className="text-lg text-gray-400">
                        Compared to previous generation.
                        <br />Faster application launching, smoother gaming.
                    </p>
                </motion.div>

                {/* 4. Outro */}
                <motion.div
                    style={{ opacity: opacityOutro, scale: scaleOutro }}
                    className="text-center max-w-4xl px-4"
                >
                    <h2 className="text-5xl md:text-8xl font-houstender font-bold text-white mb-8 tracking-tight">
                        Flagship Level<br />Performance
                    </h2>
                    <p className="text-xl md:text-2xl text-brand-cyan font-medium">
                        The most powerful processor in its class.
                    </p>
                </motion.div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                style={{ opacity: opacityTitle }}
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

    return <ProcessorScroll progress={prog} />;
}
