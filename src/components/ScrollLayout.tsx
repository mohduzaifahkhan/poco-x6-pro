'use client';

import { useRef, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import { ScrollyVideo } from './ScrollyVideo';
import { cn } from '@/lib/utils';

export function ScrollLayout() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Section Opacities & Transforms
    const opacityIntro = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const yIntro = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    const opacityPerf = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
    const yPerf = useTransform(scrollYProgress, [0.15, 0.45], [50, -50]);

    const opacityChip = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.7], [0, 1, 1, 0]);
    const yChip = useTransform(scrollYProgress, [0.4, 0.7], [50, -50]);

    const opacityCam = useTransform(scrollYProgress, [0.65, 0.75, 0.8, 0.9], [0, 1, 1, 0]);
    const yCam = useTransform(scrollYProgress, [0.65, 0.9], [50, -50]);

    const opacityFinal = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
    const yFinal = useTransform(scrollYProgress, [0.85, 1], [50, 0]);

    // Video Progress Mapping (Linear for full sequence)
    const videoProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={containerRef} className="relative h-[600vh] w-full bg-brand-charcoal">
            {/* Fixed Background Video */}
            <div className="fixed inset-0 z-0">
                {/* Vignette for seamless blending */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,#050505_90%)]" />
                <VideoWrapper progress={videoProgress} />
            </div>

            {/* Fixed Overlays */}
            <div className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center">

                {/* Intro Section */}
                <motion.div style={{ opacity: opacityIntro, y: yIntro }} className="text-center px-4">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent drop-shadow-2xl">
                        POCO X6 Pro
                    </h1>
                    <p className="text-xl md:text-3xl text-white/80 font-medium tracking-tight">
                        Power, redefined.
                    </p>
                </motion.div>

                {/* Performance Section */}
                <motion.div style={{ opacity: opacityPerf, y: yPerf }} className="absolute left-6 md:left-24 top-1/3 md:top-auto max-w-lg">
                    <h2 className="text-4xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                        Engineered<br />for speed.
                    </h2>
                    <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light">
                        Dimensity 8300 Ultra delivers flagship-level power with next-gen efficiency. Every layer optimized for sustained performance.
                    </p>
                </motion.div>

                {/* Chip Section */}
                <motion.div style={{ opacity: opacityChip, y: yChip }} className="absolute right-6 md:right-24 top-1/3 md:top-auto max-w-lg text-right">
                    <h2 className="text-4xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                        Flagship<br />Intelligence.
                    </h2>
                    <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light">
                        Smarter performance that adapts in real time.<br />Speed you feel. Efficiency you trust.
                    </p>
                </motion.div>

                {/* Camera Section */}
                <motion.div style={{ opacity: opacityCam, y: yCam }} className="absolute bottom-24 md:bottom-32 w-full text-center px-4">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
                        Designed to impress.
                    </h2>
                    <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
                        Immersive display with stunning clarity and smoothness. Advanced camera hardware captures detail, depth, and light with precision.
                    </p>
                </motion.div>

                {/* Final Section */}
                <motion.div style={{ opacity: opacityFinal, y: yFinal }} className="text-center px-4">
                    <h2 className="text-5xl md:text-8xl font-bold mb-10 text-white tracking-tighter">
                        Built for power.
                    </h2>
                    <div className="flex flex-col md:flex-row gap-6 justify-center pointer-events-auto">
                        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-bold text-lg hover:shadow-[0_0_40px_rgba(0,80,255,0.4)] transition-all transform hover:scale-105">
                            Discover Poco X6 Pro
                        </button>
                        <button className="px-10 py-4 rounded-full bg-white/5 border border-white/10 text-white font-medium text-lg hover:bg-white/10 transition-all backdrop-blur-md">
                            View Full Specs
                        </button>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}

// Wrapper to extract motion value to number for Canvas component
// (Canvas expects number, but useTransform returns MotionValue)
// Actually ScrollyVideo can accept progress as number, but we need to subscribe.
// Or we can just pass the motion value and handle it inside ScrollyVideo via useMotionValueEvent
// But to keep ScrollyVideo simple, let's make a wrapper that renders ScrollyVideo with state.
function VideoWrapper({ progress }: { progress: any }) {
    const [prog, setProg] = useState(0);

    useMotionValueEvent(progress, "change", (latest) => {
        setProg(latest as number);
    });

    return <ScrollyVideo progress={prog} />;
}
