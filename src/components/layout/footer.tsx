import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-forest text-offwhite border-t border-gold/20">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-3xl font-serif font-bold text-white mb-4">
                            Hacienda <span className="text-gold">La Judea</span>
                        </h3>
                        <p className="text-white/70 max-w-sm leading-relaxed mb-6">
                            60 años transformando la tradición en ciencia.
                            Líderes en genética Gyr, Girolando y Brahman para el trópico bajo.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gold transition-colors text-white hover:text-forest">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gold transition-colors text-white hover:text-forest">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h4 className="text-lg font-bold text-gold uppercase tracking-widest mb-6">Contacto</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-white/80">
                                <MapPin className="text-gold shrink-0 mt-1" size={18} />
                                <span>Vereda Zaragoza<br />Cartago, Valle del Cauca</span>
                            </li>
                            <li className="flex items-center gap-3 text-white/80">
                                <Phone className="text-gold shrink-0" size={18} />
                                <a href="tel:3136490050" className="hover:text-gold transition-colors">313 649 00 50</a>
                            </li>
                            <li className="flex items-center gap-3 text-white/80">
                                <Mail className="text-gold shrink-0" size={18} />
                                <a href="mailto:lajudeayelechero40@gmail.com" className="hover:text-gold transition-colors text-sm">lajudeayelechero40@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Enlaces */}
                    <div>
                        <h4 className="text-lg font-bold text-gold uppercase tracking-widest mb-6">Navegación</h4>
                        <ul className="space-y-3">
                            <li><a href="#historia" className="text-white/70 hover:text-gold transition-colors">Nuestra Historia</a></li>
                            <li><a href="#razas" className="text-white/70 hover:text-gold transition-colors">Catálogo de Razas</a></li>
                            <li><a href="#servicios" className="text-white/70 hover:text-gold transition-colors">Servicios Biotecnológicos</a></li>
                            <li><a href="#contacto" className="text-white/70 hover:text-gold transition-colors">Agendar Visita</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
                    <p>&copy; {new Date().getFullYear()} Hacienda La Judea. Todos los derechos reservados.</p>
                    <p>Desarrollado con excelencia.</p>
                </div>
            </div>
        </footer>
    );
}
