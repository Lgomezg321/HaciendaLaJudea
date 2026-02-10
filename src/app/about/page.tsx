import Link from "next/link";
import { Clock, MapPin, Users, Award } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-offwhite">
            {/* Hero */}
            <section className="relative h-[50vh] w-full flex items-center justify-center bg-forest overflow-hidden">
                <div className="absolute inset-0 bg-[url('/placeholder-history.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                <div className="relative z-10 text-center max-w-3xl px-4">
                    <span className="text-gold font-serif italic text-xl mb-2 block">Nuestra Historia</span>
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">El Legado</h1>
                    <p className="text-white/80 text-lg">Más de 20 años construyendo el futuro de la ganadería tropical.</p>
                </div>
            </section>

            {/* Timeline / History */}
            <section className="py-24 px-4 max-w-4xl mx-auto">
                <div className="prose prose-lg prose-forest mx-auto">
                    <h2 className="font-serif text-4xl text-forest mb-8 text-center">Orígenes</h2>
                    <p>
                        Hacienda La Judea nació con una visión clara: transformar la ganadería tradicional mediante la aplicación de biotecnología y genética de punta. Lo que comenzó como un proyecto familiar en [Año Pendiente], se ha convertido hoy en un referente nacional en la cría de Girolando y Brahman.
                    </p>
                    <p>
                        Ubicados en [Ubicación Pendiente], nuestras tierras ofrecen las condiciones ideales para testear la rusticidad de nuestros animales. Cada ejemplar que sale de La Judea ha sido probado bajo sol, agua y garrapata, garantizando que funcionará en cualquier finca del trópico bajo.
                    </p>
                </div>

                {/* Milestones Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                    <div className="p-8 border border-forest/10 rounded-lg bg-white shadow-sm">
                        <Clock className="w-8 h-8 text-gold mb-4" />
                        <h3 className="text-xl font-serif text-forest mb-2">Fundación</h3>
                        <p className="text-muted-foreground">Inicio de operaciones y adquisición de las primeras donadoras Brahman de alta genética.</p>
                    </div>
                    <div className="p-8 border border-forest/10 rounded-lg bg-white shadow-sm">
                        <Award className="w-8 h-8 text-gold mb-4" />
                        <h3 className="text-xl font-serif text-forest mb-2">Primeros Campeonatos</h3>
                        <p className="text-muted-foreground">Reconocimiento nacional por la calidad fenotípica de nuestros ejemplares en ferias expo.</p>
                    </div>
                    <div className="p-8 border border-forest/10 rounded-lg bg-white shadow-sm">
                        <Users className="w-8 h-8 text-gold mb-4" />
                        <h3 className="text-xl font-serif text-forest mb-2">Alianzas Internacionales</h3>
                        <p className="text-muted-foreground">Importación de semen y embriones de los mejores toros probados de Brasil.</p>
                    </div>
                    <div className="p-8 border border-forest/10 rounded-lg bg-white shadow-sm">
                        <MapPin className="w-8 h-8 text-gold mb-4" />
                        <h3 className="text-xl font-serif text-forest mb-2">Expansión</h3>
                        <p className="text-muted-foreground">Ampliación de nuestras instalaciones y apertura del programa de venta de novillas preñadas.</p>
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-24 bg-forest text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-serif mb-8">Nuestra Filosofía</h2>
                    <blockquote className="text-2xl md:text-3xl font-light italic leading-relaxed">
                        "No vendemos genética que no usaríamos en nuestro propio hato. La honestidad y los resultados son nuestra mejor carta de presentación."
                    </blockquote>
                </div>
            </section>
        </div>
    );
}
