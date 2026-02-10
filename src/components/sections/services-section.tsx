import { ScrollSection } from "@/components/layout/scroll-section";
import { Dna, Milk, Sprout, Syringe } from "lucide-react";

const SERVICES = [
    {
        title: "Biotecnología FIV",
        description: "400-500 preñeces anuales con una tasa de éxito del 60%. Aspiración de donadoras gestantes hasta los 100 días.",
        icon: Dna,
        colSpan: "md:col-span-2",
        bg: "bg-forest text-white"
    },
    {
        title: "Nutrición 'Los Ranchos'",
        description: "Planta de concentrados certificada ISO 9001. Raciones personalizadas para máximo rendimiento.",
        icon: Sprout,
        colSpan: "md:col-span-1",
        bg: "bg-offwhite text-forest border border-forest/10"
    },
    {
        title: "Sanidad del Hato",
        description: "Planes sanitarios rigurosos que han reducido la mortalidad de terneras del 10% al 5%.",
        icon: Syringe,
        colSpan: "md:col-span-1",
        bg: "bg-offwhite text-forest border border-forest/10"
    },
    {
        title: "Eficiencia Reproductiva",
        description: "Intervalo Entre Partos (IEP) de 362 días. Un estándar de clase mundial.",
        icon: Milk,
        colSpan: "md:col-span-2",
        bg: "bg-gold text-forest"
    }
];

export function ServicesSection() {
    return (
        <section id="servicios" className="py-32 bg-white">
            <div className="container mx-auto px-4">
                <ScrollSection>
                    <div className="text-center mb-16">
                        <h2 className="text-gold font-bold uppercase tracking-widest text-sm mb-2">Tecnología & Servicios</h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold text-forest">
                            Ciencia Aplicada al Campo
                        </h3>
                        <p className="mt-4 text-forest/70 max-w-2xl mx-auto">
                            Implementamos tecnología de punta para des-riesgar la inversión del ganadero y asegurar la rentabilidad.
                        </p>
                    </div>
                </ScrollSection>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {SERVICES.map((item, index) => (
                        <ScrollSection key={index} delay={index * 0.1} className={item.colSpan}>
                            <div className={`h-full p-8 rounded-2xl flex flex-col justify-between min-h-[300px] hover:shadow-xl transition-shadow ${item.bg}`}>
                                <div className="bg-black/5 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                                    <item.icon size={24} />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold mb-3 font-serif">{item.title}</h4>
                                    <p className="opacity-80 leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        </ScrollSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
