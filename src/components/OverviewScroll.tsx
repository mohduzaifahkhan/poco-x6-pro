'use client';

import { useEffect, useRef, useState } from 'react';

interface OverviewScrollProps {
    progress: number; // 0 to 1
}

const FRAME_COUNT = 240;

export function OverviewScroll({ progress }: OverviewScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Load images
    useEffect(() => {
        let loadedCount = 0;
        const imgElements: HTMLImageElement[] = [];

        // Pre-allocate array
        imgElements.length = FRAME_COUNT;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const num = i.toString().padStart(3, '0');
            // Using the new path we created
            img.src = `/images/overview-sequence/ezgif-frame-${num}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setLoaded(true);
                }
            };
            // Store in correct index (0-based)
            imgElements[i - 1] = img;
        }

        setImages(imgElements);
    }, []);

    // Draw frame
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions
        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Only set these if they change to avoid flickering
        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.scale(dpr, dpr);
        }

        ctx.clearRect(0, 0, width, height);

        // Calculate frame index
        const totalFrames = FRAME_COUNT - 1;
        const frameIndex = Math.min(
            Math.floor(progress * totalFrames),
            totalFrames
        );

        const img = images[frameIndex];

        if (img && img.complete) {
            // Draw Image Contain
            const imgAspect = img.width / img.height;
            const canvasAspect = width / height;

            let drawWidth, drawHeight, x, y;

            if (imgAspect > canvasAspect) {
                // Image is wider than canvas (relative to aspect)
                drawWidth = width;
                drawHeight = width / imgAspect;
                x = 0;
                y = (height - drawHeight) / 2;
            } else {
                // Image is taller than canvas
                drawHeight = height;
                drawWidth = height * imgAspect;
                x = (width - drawWidth) / 2;
                y = 0;
            }

            ctx.drawImage(img, x, y, drawWidth, drawHeight);
        }

    }, [progress, loaded, images]);

    return (
        <div className="fixed inset-0 z-0 flex items-center justify-center bg-black">
            <canvas
                ref={canvasRef}
                className="block"
            />

            {/* Loading Indicator */}
            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
                    <div className="text-white/50 text-sm animate-pulse tracking-widest uppercase">
                        Loading Overview...
                    </div>
                </div>
            )}
        </div>
    );
}
