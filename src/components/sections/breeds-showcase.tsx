"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Droplet, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const BREEDS = [
    {
        name: "Girolando",
        subtitle: "La Reina del Trópico",
        stats: [
            { label: "Producción", value: "30-38L" },
            { label: "Adaptabilidad", value: "Alta" },
        ],
        description: "El cruce perfecto entre Gyr y Holstein. Garantiza picos de producción consistentes en clima cálido.",
        color: "bg-forest",
        image: "/images/hero-cinematic.png" // Using the hero image as a premium placeholder for now
    },
    {
        name: "Brahman Rojo",
        subtitle: "La Base de la Resistencia",
        stats: [
            { label: "Habilidad Materna", value: "Top" },
            { label: "Rusticidad", value: "Extrema" },
        ],
        description: "Selección genética enfocada en habilidad materna y ganancia de peso para cría comercial.",
        color: "bg-earth",
        image: "https://images.unsplash.com/photo-1541625602330-2277dbd98008?q=80&w=2670&auto=format&fit=crop" // Placeholder
    },
    {
        name: "Gyr Lechero",
        subtitle: "Persistencia Láctea",
        stats: [
            { label: "Lactancia", value: "Persistente" },
            { label: "Control", value: "#1 ASOCÚ" },
        ],
        description: "Nuestra columna vertebral. Vacas longevas que producen leche de calidad con bajos insumos.",
        color: "bg-gold",
        image: "https://images.unsplash.com/photo-1595116709841-3968603673f8?q=80&w=2670&auto=format&fit=crop" // Placeholder
    },
];

export function BreedsShowcase() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[400vh] bg-charcoal">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* Intro Title Overlay */}
                <div className="absolute top-10 left-10 z-20 pointer-events-none mix-blend-difference text-white">
                    <span className="uppercase tracking-[0.5em] text-xs font-bold">Catálogo</span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mt-2">Nuestras Razas</h2>
                </div>

                <motion.div style={{ x }} className="flex">
                    {BREEDS.map((breed, index) => (
                        <div key={index} className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center overflow-hidden">
                            {/* Cinematic Background per Slide */}
                            <div className="absolute inset-0 z-0">
                                <div
                                    className="w-full h-full bg-cover bg-center grayscale-[30%] hover:grayscale-0 transition-all duration-1000 scale-105"
                                    style={{ backgroundImage: `url('${breed.image}')` }}
                                />
                                <div className={`absolute inset-0 opacity-40 mix-blend-multiply ${breed.color}`} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                            </div>

                            {/* Floating Minimal Content */}
                            <div className="relative z-10 max-w-4xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                                <div>
                                    <h3 className="text-6xl md:text-8xl font-serif text-white opacity-90 mb-2">{breed.name}</h3>
                                    <p className="text-gold text-xl tracking-widest uppercase mb-8">{breed.subtitle}</p>

                                    <div className="flex gap-8">
                                        {breed.stats.map((stat, i) => (
                                            <div key={i} className="border-l border-white/30 pl-4">
                                                <p className="text-white/60 text-xs uppercase tracking-wider">{stat.label}</p>
                                                <p className="text-2xl text-white font-medium">{stat.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="md:border-l md:border-white/10 md:pl-12">
                                    <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-8">
                                        {breed.description}
                                    </p>
                                    <Button variant="outline" className="rounded-full border-white/30 text-white hover:bg-white hover:text-charcoal px-8 py-6 transition-all">
                                        Ver Ejemplares
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Final CTA Slide */}
                    <div className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center bg-forest text-center px-4">
                        <div className="max-w-2xl">
                            <h3 className="text-5xl md:text-7xl font-serif text-white mb-8">
                                ¿Buscas Genética<br />Específica?
                            </h3>
                            <Button className="bg-gold text-forest hover:bg-white hover:text-forest text-xl px-12 py-8 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform">
                                Contactar Ahora
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
