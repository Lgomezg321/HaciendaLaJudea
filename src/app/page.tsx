import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Shield, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-background">
        {/* LCP Optimization: Next/Image with priority */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-main.jpg"
            alt="Vaca Girolando de alta genética - Hacienda La Judea"
            fill
            className="object-cover opacity-30 mix-blend-multiply grayscale-[20%]"
            priority
          />
        </div>

        {/* Soft gradient to Sand color */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/90 z-10"></div>

        <div className="relative z-20 flex h-full flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
          <span className="text-foreground font-serif italic text-xl md:text-2xl mb-4 tracking-wider font-bold opacity-80" style={{ fontFamily: 'var(--font-playfair)' }}>
            Est. 2026
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground mb-4 leading-tight tracking-tight drop-shadow-sm">
            Hacienda <span className="italic opacity-80">La Judea</span>
          </h1>

          {/* Main Slogan / Claim */}
          <h2 className="text-2xl md:text-4xl font-serif text-foreground font-medium italic mb-6 tracking-wide">
            "Genéticamente más lechera"
          </h2>

          <p className="text-lg md:text-xl text-foreground/90 max-w-2xl font-light mb-10 leading-relaxed font-sans">
            60 años perfeccionando el arte de la genética. <br className="hidden md:block" />
            Donde la rusticidad se transforma en rentabilidad líquida.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="px-8 py-4 border-2 border-foreground/30 text-foreground font-bold rounded-sm hover:bg-foreground/5 transition-all">
              Visitar Hacienda
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Teaser */}
      <footer className="bg-foreground text-background/40 py-12 text-center text-sm">
        <p>&copy; 2026 Hacienda La Judea. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
