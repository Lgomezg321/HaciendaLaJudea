"use client";

import { Button } from "@/components/ui/button";
import { ScrollSection } from "@/components/layout/scroll-section";

export function ContactSection() {
    return (
        <section id="contacto" className="py-24 bg-offwhite">
            <div className="container mx-auto px-4">
                <div className="bg-forest rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

                    {/* Text/Form Side */}
                    <div className="p-12 md:p-20 md:w-1/2 flex flex-col justify-center">
                        <ScrollSection>
                            <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Hablemos de Negocios</h2>
                            <h3 className="text-4xl font-serif font-bold text-white mb-6">
                                Inicie su Transformación Ganadera
                            </h3>
                            <p className="text-white/70 mb-8">
                                Ya sea para adquirir genética, embriones o solicitar asesoría técnica, nuestro equipo está listo para atenderle.
                            </p>

                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="Nombre Completo"
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Teléfono / WhatsApp"
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors"
                                    />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Correo Electrónico"
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors"
                                />
                                <textarea
                                    rows={4}
                                    placeholder="¿En qué está interesado? (Ej: Embriones Girolando, Novillas, Asesoría)"
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors resize-none"
                                />
                                <Button className="w-full bg-gold hover:bg-gold/90 text-forest font-bold py-6 text-lg">
                                    Enviar Mensaje
                                </Button>
                            </form>
                        </ScrollSection>
                    </div>

                    {/* Map Side */}
                    <div className="relative md:w-1/2 min-h-[400px]">
                        <div className="absolute inset-0 bg-gray-300">
                            {/* Replace with actual Google Maps Embed */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.8920400000003!2d-75.9!3d4.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNDInMDAuMCJOIDc1wrA1NCcwMC4wIlc!5e0!3m2!1sen!2sco!4v1600000000000!5m2!1sen!2sco"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(100%) contrast(1.2) opacity(0.8)" }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="absolute inset-0 bg-forest/20 pointer-events-none" />
                        </div>
                        <div className="absolute bottom-8 left-8 right-8 bg-white p-6 rounded-xl shadow-lg">
                            <p className="text-forest font-bold">Ubicación Estratégica</p>
                            <p className="text-sm text-gray-600">Vereda Zaragoza, Cartago, Valle del Cauca.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
