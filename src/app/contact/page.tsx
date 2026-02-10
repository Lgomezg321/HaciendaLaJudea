import { LiveCatalog } from "@/components/experience/LiveCatalog";
import { MilkQualityDashboard } from "@/components/experience/MilkQualityDashboard";
import { ProfitabilityCalculator } from "@/components/experience/ProfitabilityCalculator";
import { StoryReels } from "@/components/experience/StoryReels";
import { ExperienceNav } from "@/components/experience/ExperienceNav";
import { GeneticEngineering } from "@/components/experience/GeneticEngineering";
import { Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react";
import Link from "next/link"; // Ensure Link is imported

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen bg-offwhite">

            {/* Hero / Intro */}
            <section className="bg-forest text-white py-24 px-4 text-center">
                <span className="text-gold font-serif italic text-xl mb-4 block">Genéticamente más lechera</span>
                <h1 className="text-5xl md:text-7xl font-serif mb-6">Hacienda La Judea</h1>
                <p className="text-white/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                    60 años de obsesión por la perfección genética nos han enseñado que la verdadera rentabilidad no es un secreto, es una ciencia. Y hoy, abrimos nuestros libros para usted.
                </p>
            </section>

            {/* Navigation Menu */}
            <ExperienceNav />

            {/* 0. Genetics (Science) - NEW */}
            <div id="genetics" className="scroll-mt-20">
                <GeneticEngineering />
            </div>

            {/* 1. Milk Transparency (Authority) */}
            <div id="quality" className="scroll-mt-20">
                <MilkQualityDashboard />
            </div>

            {/* 2. Interactive Catalog (Product) */}
            <div id="catalog" className="scroll-mt-20">
                <LiveCatalog />
            </div>

            {/* 3. Profitability Tool (Utility/Conversion) */}
            <div id="calculator" className="scroll-mt-20">
                <ProfitabilityCalculator />
            </div>

            {/* 4. Social Proof (Trust) */}
            <div id="stories" className="scroll-mt-20">
                <StoryReels />
            </div>

            {/* 5. Contact Form (Final Action) */}
            <div id="contact-form" className="flex-1 grid grid-cols-1 lg:grid-cols-2 border-t border-forest/10 scroll-mt-20">

                {/* Contact Info (Left) */}
                <div className="bg-forest text-white p-12 md:p-24 flex flex-col justify-center">
                    <span className="text-gold font-serif italic text-xl mb-4 block">Hablemos de Negocios</span>
                    <h2 className="text-5xl font-serif mb-8">Contacto</h2>
                    <p className="text-white/80 text-lg mb-12 max-w-md">
                        Ya vio la calidad, la genética y los números. Ahora dé el siguiente paso para transformer su ganadería.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <MapPin className="w-6 h-6 text-gold mt-1" />
                            <div>
                                <h3 className="font-serif text-xl mb-1">Ubicación</h3>
                                <p className="text-white/70">Cartago, Valle del Cauca</p>
                                <p className="text-white/70">Km 5 Vía al Aeropuerto, Colombia</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Phone className="w-6 h-6 text-gold mt-1" />
                            <div>
                                <h3 className="font-serif text-xl mb-1">Teléfono / WhatsApp</h3>
                                <p className="text-white/70">+57 300 123 4567</p>
                                <p className="text-white/70 text-sm mt-1">Lunes a Viernes: 8am - 5pm</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Mail className="w-6 h-6 text-gold mt-1" />
                            <div>
                                <h3 className="font-serif text-xl mb-1">Email</h3>
                                <p className="text-white/70">contacto@haciendalajudea.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 pt-16 border-t border-white/10">
                        <p className="text-sm text-white/50 mb-4 uppercase tracking-widest">Síguenos</p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-forest transition-all"><Instagram className="w-5 h-5" /></Link>
                            <Link href="#" className="p-3 bg-white/5 rounded-full hover:bg-gold hover:text-forest transition-all"><Facebook className="w-5 h-5" /></Link>
                        </div>
                    </div>
                </div>

                {/* Form (Right) */}
                <div className="bg-offwhite p-12 md:p-24 flex flex-col justify-center">
                    <form className="max-w-md w-full mx-auto space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-forest mb-2">Nombre Completo</label>
                            <input type="text" id="name" className="w-full px-4 py-3 rounded-sm border border-forest/20 bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold" placeholder="Juan Pérez" />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-forest mb-2">Correo Electrónico</label>
                            <input type="email" id="email" className="w-full px-4 py-3 rounded-sm border border-forest/20 bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold" placeholder="juan@ejemplo.com" />
                        </div>

                        <div>
                            <label htmlFor="interest" className="block text-sm font-medium text-forest mb-2">Interés Principal</label>
                            <select id="interest" className="w-full px-4 py-3 rounded-sm border border-forest/20 bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold">
                                <option value="">Seleccione una opción</option>
                                <option value="girolando">Compra de Girolando</option>
                                <option value="brahman">Compra de Brahman</option>
                                <option value="embryos">Embriones / Semen</option>
                                <option value="visit">Visita Técnica</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-forest mb-2">Mensaje</label>
                            <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-sm border border-forest/20 bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold" placeholder="¿Cómo podemos ayudarle?"></textarea>
                        </div>

                        <button type="submit" className="w-full py-4 bg-forest text-white font-bold rounded-sm hover:bg-forest/90 transition-all shadow-lg hover:shadow-xl translate-y-0 hover:-translate-y-1">
                            Agendar Visita / Consultar
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
