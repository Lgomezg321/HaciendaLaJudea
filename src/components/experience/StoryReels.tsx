"use client";

import { Play, Instagram } from "lucide-react";

const REELS = [
    {
        id: 1,
        thumbnail: "/placeholder-girolando.jpg",
        title: "Ordeño 5AM",
        views: "1.2k"
    },
    {
        id: 2,
        thumbnail: "/placeholder-brahman.jpg",
        title: "Llegada de Terneras",
        views: "856"
    },
    {
        id: 3,
        thumbnail: "/placeholder-ranch.jpg",
        title: "Preparación de Pista",
        views: "2.5k"
    },
    {
        id: 4,
        thumbnail: "/hero-main.jpg",
        title: "Día de Campo",
        views: "930"
    }
];

export function StoryReels() {
    return (
        <section className="py-20 bg-background text-foreground overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-sm font-bold tracking-widest uppercase opacity-70">El Día a Día</span>
                        <h2 className="text-4xl font-serif mt-2">Historias de la Finca</h2>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-sm font-bold border-b border-foreground/30 pb-1 mt-4 md:mt-0 hover:text-gold hover:border-gold transition-colors">
                        <Instagram className="w-4 h-4" />
                        Síguenos en Instagram
                    </a>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory">
                    {REELS.map((reel) => (
                        <div key={reel.id} className="min-w-[280px] md:min-w-[320px] aspect-[9/16] relative rounded-xl overflow-hidden cursor-pointer group snap-center shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                            <div className="absolute inset-0 bg-neutral-800"></div>
                            <div className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${reel.thumbnail})` }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <h3 className="text-white font-serif text-xl mb-1">{reel.title}</h3>
                                <p className="text-white/70 text-sm flex items-center gap-1">
                                    <Play className="w-3 h-3 fill-white/70" /> {reel.views} vistas
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
