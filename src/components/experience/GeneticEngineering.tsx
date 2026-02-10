"use client";

import { Droplet, Shield, Zap, TrendingUp, Thermometer, Activity } from "lucide-react";

export function GeneticEngineering() {
    return (
        <section className="py-20 bg-forest text-white overflow-hidden relative">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('/hero-main.jpg')] bg-fixed bg-cover bg-center mix-blend-overlay"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-bold tracking-widest uppercase">Portafolio Genético</span>
                    <h2 className="text-4xl md:text-5xl font-serif mt-2">Nuestras Razas</h2>
                    <p className="text-white/70 max-w-3xl mx-auto mt-6 text-lg font-light leading-relaxed">
                        Cada cruce tiene un propósito. Diseñamos animales específicos para desafiar las condiciones del trópico sin sacrificar rentabilidad.
                    </p>
                </div>

                {/* Grid Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* --- HÍBRIDOS (F1) --- */}

                    {/* Girolando */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-gold text-forest text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Híbrido F1</div>
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            <Droplet className="text-forest w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Girolando</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Holstein + Gyr</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "El Estándar de Oro". La máxima eficiencia lechera para el trópico. Combina la capacidad voluminosa del Holstein con la termorregulación del Gyr.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Producción: 15-25L / día
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Resistencia: Muy Alta
                            </li>
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Ideal para: Lechería Especializada
                            </li>
                        </ul>
                    </div>

                    {/* Guzolando */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-gold text-forest text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Híbrido F1</div>
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            <Shield className="text-forest w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Guzolando</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Holstein + Guzerat</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "Rusticidad Extrema". Diseñado para terrenos difíciles y sequías. Doble propósito real con una longevidad excepcional.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Doble Propósito: Carne/Leche
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Rusticidad: Extrema
                            </li>
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Ideal para: Pastoreo Extensivo
                            </li>
                        </ul>
                    </div>

                    {/* Bramolando */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-gold text-forest text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Híbrido F1</div>
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            <TrendingUp className="text-forest w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Bramolando</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Holstein + Brahman</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "La Armadura Tropical". Vigor híbrido explosivo para producción de carne con habilidad materna lechera.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Ganancia Peso: Elevada
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Adaptación: Todo Terreno
                            </li>
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Ideal para: Cría y Levante
                            </li>
                        </ul>
                    </div>

                    {/* --- RAZAS PURAS (Indicus) --- */}

                    {/* Gyr */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-forest text-white border-l border-b border-white/10 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Raza Pura</div>
                        <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-6 border border-white/20 group-hover:scale-110 transition-transform">
                            <span className="text-white font-black text-xs">GYR</span>
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Gyr</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Bos Indicus</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "La Reina de la Leche Tropical". Selección genética milenaria para producir leche en climas tórridos. Base materna indispensable.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Habilidad Materna: Superior
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Templamento: Dócil
                            </li>
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Rusticidad: Alta
                            </li>
                        </ul>
                    </div>

                    {/* Guzerat */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-forest text-white border-l border-b border-white/10 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Raza Pura</div>
                        <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-6 border border-white/20 group-hover:scale-110 transition-transform">
                            <span className="text-white font-black text-xs">GUZ</span>
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Guzerat</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Bos Indicus</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "Imponente y Ancestral". Cuernos en lira y porte majestuoso. La raza cebuina más longeva y rústica del mundo.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Fertilidad: Longeva
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Resistencia: Máxima
                            </li>
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Doble Propósito: Carne/Leche
                            </li>
                        </ul>
                    </div>

                    {/* Brahman */}
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-forest text-white border-l border-b border-white/10 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Raza Pura</div>
                        <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-6 border border-white/20 group-hover:scale-110 transition-transform">
                            <span className="text-white font-black text-xs">BRH</span>
                        </div>
                        <h3 className="text-2xl font-serif mb-2">Brahman</h3>
                        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-4">Red & Grey</p>
                        <p className="text-white/80 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                            "El Rey de la Carne". Estructura, precocidad y musculatura. La base indiscutible para la ganadería de carne tropical.
                        </p>
                        <ul className="space-y-3 text-sm text-white/70">
                            <li className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gold" /> Conversión: Eficiente
                            </li>
                            <li className="flex items-center gap-2">
                                <Thermometer className="w-4 h-4 text-gold" /> Adaptabilidad: Global
                            </li>
                            <li className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-gold" /> Calidad de Carne: Premium
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
