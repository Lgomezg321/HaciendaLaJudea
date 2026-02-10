import Link from "next/link";
import { ArrowRight, Dna, TrendingUp, Sun } from "lucide-react";

export default function GeneticsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-offwhite">
            {/* Hero Section */}
            <section className="relative h-[60vh] w-full overflow-hidden bg-forest flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('/placeholder-genetics.jpg')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <span className="text-gold font-serif italic text-xl mb-2 block">Nuestra Colección</span>
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Genética de Élite</h1>
                    <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto">
                        Seleccionamos rigurosamente las mejores líneas de sangre para garantizar productividad y adaptación en el trópico.
                    </p>
                </div>
            </section>

            {/* Intro Stats */}
            <section className="py-16 px-4 bg-white border-b border-forest/5">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div>
                        <div className="flex justify-center mb-4"><Dna className="w-10 h-10 text-gold" /></div>
                        <h3 className="text-4xl font-serif text-forest mb-2">100%</h3>
                        <p className="text-muted-foreground uppercase tracking-widest text-xs">Trazabilidad Genética</p>
                    </div>
                    <div>
                        <div className="flex justify-center mb-4"><TrendingUp className="w-10 h-10 text-gold" /></div>
                        <h3 className="text-4xl font-serif text-forest mb-2">+15L</h3>
                        <p className="text-muted-foreground uppercase tracking-widest text-xs">Promedio Diario / Vaca</p>
                    </div>
                    <div>
                        <div className="flex justify-center mb-4"><Sun className="w-10 h-10 text-gold" /></div>
                        <h3 className="text-4xl font-serif text-forest mb-2">35°C</h3>
                        <p className="text-muted-foreground uppercase tracking-widest text-xs">Adaptabilidad Térmica</p>
                    </div>
                </div>
            </section>

            {/* Breeds List */}
            <section className="py-24 px-4">
                <div className="max-w-7xl mx-auto space-y-32">

                    {/* Girolando */}
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-full md:w-1/2 aspect-[4/5] bg-forest/10 rounded-lg relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('/placeholder-girolando.jpg')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6">
                            <span className="text-gold font-bold tracking-widest text-sm uppercase">La Reina del Trópico</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-forest">Girolando</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                El equilibrio perfecto entre la rusticidad del Gir y la productividad del Holstein. Nuestras vacas Girolando son máquinas de producir leche a bajo costo en pastoreo.
                            </p>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center gap-3 text-forest">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Resistencia a ectoparásitos
                                </li>
                                <li className="flex items-center gap-3 text-forest">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Alta fertilidad y longevidad
                                </li>
                                <li className="flex items-center gap-3 text-forest">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Docilidad y facilidad de manejo
                                </li>
                            </ul>
                            <div className="pt-6">
                                <button className="px-8 py-3 bg-forest text-white rounded-sm hover:bg-forest/90 transition-all">Ver Catálogo Girolando</button>
                            </div>
                        </div>
                    </div>

                    {/* Brahman */}
                    <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                        <div className="w-full md:w-1/2 aspect-[4/5] bg-forest/10 rounded-lg relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('/placeholder-brahman.jpg')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6 md:text-right">
                            <span className="text-gold font-bold tracking-widest text-sm uppercase">La Base de Todo</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-forest">Brahman</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Estructura, ganancia de peso y habilidad materna. Nuestro hato Brahman Rojo y Blanco es seleccionado por su funcionalidad y capacidad de transmitir características deseables.
                            </p>
                            <ul className="space-y-3 pt-4 flex flex-col md:items-end">
                                <li className="flex items-center gap-3 text-forest flex-row-reverse">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Excelente conversión alimenticia
                                </li>
                                <li className="flex items-center gap-3 text-forest flex-row-reverse">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Habilidad materna superior
                                </li>
                                <li className="flex items-center gap-3 text-forest flex-row-reverse">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    Adaptación a suelos difíciles
                                </li>
                            </ul>
                            <div className="pt-6">
                                <button className="px-8 py-3 border border-forest text-forest rounded-sm hover:bg-forest hover:text-white transition-all">Ver Catálogo Brahman</button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-forest text-center text-white">
                <div className="max-w-2xl mx-auto px-4">
                    <h2 className="text-4xl font-serif mb-6">¿Interesado en mejorar su hato?</h2>
                    <p className="text-white/70 mb-8 text-lg">
                        Contáctenos para conocer la disponibilidad de novillas, toros y pajillas.
                    </p>
                    <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-forest font-bold rounded-sm hover:bg-white transition-all">
                        Consultar Disponibilidad <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
