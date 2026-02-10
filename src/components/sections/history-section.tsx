export function HistorySection() {
    return (
        <section id="historia" className="relative py-32 bg-offwhite overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-16 items-center">

                    {/* Cinematic Text Column */}
                    <div className="w-full md:w-1/2 space-y-12 z-10">
                        <div>
                            <span className="text-forest/60 uppercase tracking-[0.2em] text-sm font-medium">Desde 1964</span>
                            <h2 className="text-5xl md:text-7xl font-serif text-forest mt-4 leading-none">
                                Un Legado <br /> <span className="text-gold italic">Viviente</span>
                            </h2>
                        </div>

                        <p className="text-xl text-forest/80 font-light leading-relaxed max-w-md">
                            Lo que comenzó como una visión en Zaragoza, hoy es referente de la ganadería tropical.
                            <br /><br />
                            60 años transformando la rusticidad en productividad, con un relevo generacional que une la sabiduría del campo con la precisión de la ciencia.
                        </p>

                        <div className="flex gap-8 pt-4">
                            <div>
                                <p className="text-4xl font-bold text-forest">60+</p>
                                <p className="text-sm uppercase tracking-wider text-forest/60">Años de Historia</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-forest">#1</p>
                                <p className="text-sm uppercase tracking-wider text-forest/60">Gyr en Colombia</p>
                            </div>
                        </div>
                    </div>

                    {/* Image Composition */}
                    <div className="w-full md:w-1/2 relative h-[80vh]">
                        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-forest rounded-lg overflow-hidden translate-x-8 -translate-y-8 z-0 opacity-20" />

                        <div className="relative z-10 w-full h-full rounded-lg overflow-hidden shadow-2xl">
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-[2s] hover:scale-105"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595116709841-3968603673f8?q=80&w=2670&auto=format&fit=crop')" }}
                            />
                            {/* Overlay Card */}
                            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 max-w-xs shadow-lg border-l-4 border-gold">
                                <p className="font-serif italic text-forest text-lg">"La verdadera genética se prueba en el potrero, no en la foto."</p>
                                <p className="text-xs uppercase tracking-widest text-forest/60 mt-2">— Joaquín Emilio Gómez</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
