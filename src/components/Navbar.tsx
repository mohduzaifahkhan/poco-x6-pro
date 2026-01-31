'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Performance', href: '#performance' },
    { name: 'Camera', href: '#camera' },
    { name: 'Battery', href: '#battery' },
    { name: 'Specs', href: '#specs' },
    { name: 'Buy', href: '#buy' },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: scrolled ? 1 : 0.8, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={cn(
                'fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between px-6 md:px-12 transition-all duration-300',
                scrolled
                    ? 'bg-brand-charcoal/70 backdrop-blur-xl border-b border-white/5'
                    : 'bg-transparent'
            )}
        >
            <div className="flex items-center gap-4">
                <Link href="/" className="text-xl font-bold tracking-tight text-white">
                    POCO <span className="text-white/50 font-medium">X6 Pro</span>
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            <div className="flex items-center">
                <button
                    className={cn(
                        'px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300',
                        'bg-gradient-to-r from-brand-blue to-brand-cyan text-white hover:shadow-[0_0_15px_rgba(0,80,255,0.5)]'
                    )}
                >
                    Discover
                </button>
            </div>
        </motion.nav>
    );
}
