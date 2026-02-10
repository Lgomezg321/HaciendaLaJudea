"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="w-full h-full bg-cover bg-center scale-105 animate-slow-pan"
                    style={{ backgroundImage: "url('/images/hero-cinematic.png')" }}
                />
                <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
            </div>

            {/* Content - Minimalist & Cinematic */}
            <div className="relative z-10 w-full text-center text-white px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                    className="flex flex-col items-center"
                >
                    <span className="text-white/80 tracking-[0.5em] text-xs md:text-sm uppercase mb-6 font-light">
                        Hacienda La Judea
                    </span>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight mb-8 drop-shadow-2xl">
                        GENÉTICA <br className="hidden md:block" />
                        <span className="italic font-light">Girolando</span>
                    </h1>

                    <p className="max-w-xl mx-auto text-lg md:text-xl text-white/90 font-light leading-relaxed mb-12 opacity-80 mix-blend-overlay">
                        La fusión perfecta entre rusticidad tropical y productividad lechera.
                    </p>

                    <Button
                        variant="ghost"
                        size="lg"
                        className="group text-white border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 rounded-full px-10 py-7 backdrop-blur-md transition-all duration-500"
                    >
                        <span className="tracking-widest uppercase text-sm group-hover:tracking-[0.2em] transition-all">Explorar Hato</span>
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
                <span className="text-[10px] uppercase tracking-widest opacity-60">Descubrir</span>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    );
}
