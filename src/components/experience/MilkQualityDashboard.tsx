"use client";

import { CheckCircle, Droplet, TrendingUp } from "lucide-react";
import Image from "next/image";

export function MilkQualityDashboard() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">

                <div className="flex flex-col lg:flex-row gap-12 items-stretch">

                    {/* Left: Quality Stats */}
                    <div className="flex-1">
                        <span className="text-gold text-sm font-bold tracking-widest uppercase">Transparencia Total</span>
                        <h2 className="text-4xl text-forest font-serif mt-2 mb-8">Calidad que se Mide</h2>
                        <p className="text-forest/70 mb-8 leading-relaxed">
                            No solo prometemos calidad, la demostramos. Nuestros indicadores superan consistentemente el promedio nacional gracias a nuestra estricta selección genética y manejo sanitario.
                        </p>

                        <div className="space-y-6">
                            {/* Stat Row */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-forest">Grasa</span>
                                    <span className="text-gold font-bold">4.2%</span>
                                </div>
                                <div className="h-4 bg-forest/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-forest w-[85%] rounded-full relative">
                                        <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-l from-white/20 to-transparent"></div>
                                    </div>
                                </div>
                                <p className="text-xs text-forest/50 mt-1">Promedio Nacional: 3.6%</p>
                            </div>

                            {/* Stat Row */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-forest">Proteína</span>
                                    <span className="text-gold font-bold">3.5%</span>
                                </div>
                                <div className="h-4 bg-forest/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-gold w-[75%] rounded-full relative">
                                        <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-l from-white/20 to-transparent"></div>
                                    </div>
                                </div>
                                <p className="text-xs text-forest/50 mt-1">Promedio Nacional: 3.1%</p>
                            </div>

                            {/* Stat Row */}
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="font-bold text-forest">Higiene (RCS)</span>
                                    <span className="text-green-600 font-bold">Excelencia &lt; 150k</span>
                                </div>
                                <div className="h-4 bg-forest/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-600 w-[95%] rounded-full relative">
                                        <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-l from-white/20 to-transparent"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-10">
                            <div className="flex items-center gap-3 p-4 bg-offwhite rounded-lg border border-forest/5">
                                <CheckCircle className="text-green-600 w-6 h-6" />
                                <div>
                                    <p className="font-bold text-forest text-sm">Libre de Brucelosis</p>
                                    <p className="text-xs text-forest/60">Certificado ICA</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-offwhite rounded-lg border border-forest/5">
                                <CheckCircle className="text-green-600 w-6 h-6" />
                                <div>
                                    <p className="font-bold text-forest text-sm">Libre de Tuberculosis</p>
                                    <p className="text-xs text-forest/60">Certificado ICA</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Center: Visual Proof (Image) */}
                    <div className="hidden lg:block w-1/4 relative rounded-2xl overflow-hidden shadow-2xl border border-forest/10">
                        <Image
                            src="/girolando-production.jpg"
                            alt="Ubres de vaca Girolando de alta producción"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-0 p-6 w-full text-center">
                            <p className="text-white font-serif italic text-lg opacity-90">"Máquinas Biológicas"</p>
                            <p className="text-white/70 text-xs uppercase tracking-widest mt-1">Capacidad Comprobada</p>
                        </div>
                    </div>

                    {/* Right: The Route (Timeline) */}
                    <div className="flex-1 bg-offwhite p-10 rounded-2xl relative overflow-hidden border border-forest/10">
                        <div className="absolute top-0 right-0 p-32 bg-gold/5 rounded-full blur-3xl -mr-16 -mt-16"></div>

                        <h3 className="text-2xl font-serif text-forest mb-8 relative z-10">La Ruta de la Leche</h3>

                        <div className="space-y-8 relative z-10 border-l-2 border-forest/10 ml-3 pl-8">
                            {/* Step 1 */}
                            <div className="relative">
                                <span className="absolute -left-[41px] bg-forest text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-offwhite">1</span>
                                <h4 className="font-bold text-forest mb-1">04:00 AM - Ordeño Higiénico</h4>
                                <p className="text-sm text-forest/70">Protocolo de 6 pasos para garantizar asepsia total antes de la extracción.</p>
                            </div>

                            {/* Step 2 */}
                            <div className="relative">
                                <span className="absolute -left-[41px] bg-gold text-forest w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-offwhite">2</span>
                                <h4 className="font-bold text-forest mb-1">04:45 AM - Enfriamiento Inmediato</h4>
                                <p className="text-sm text-forest/70">Choque térmico a 4°C en menos de 20 minutos para detener carga bacteriana.</p>
                            </div>

                            {/* Step 3 */}
                            <div className="relative">
                                <span className="absolute -left-[41px] bg-forest text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-offwhite">3</span>
                                <h4 className="font-bold text-forest mb-1">05:30 AM - Análisis de Laboratorio</h4>
                                <p className="text-sm text-forest/70">Muestreo diario individual para monitoreo de sólidos y salud de ubre.</p>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-forest/10">
                            <div className="flex items-center gap-3">
                                <Droplet className="text-blue-500 w-8 h-8" />
                                <div>
                                    <p className="font-serif text-lg text-forest">Producción Diaria Promedio</p>
                                    <p className="text-2xl font-bold text-forest">18.5 Litros / Vaca</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
