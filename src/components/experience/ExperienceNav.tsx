"use client";

import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll"; // Optional, but anchor tags work too. Let's use standard anchor tags with smooth scroll for simplicity first, or standard simple logic.

// Actually standard anchors with css scroll-smooth work well in Next.js app router if it's just hash links.
// Let's make a sticky nav.

export function ExperienceNav() {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = window.innerHeight * 0.6; // approx
            if (window.scrollY > 100) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { name: "Razas", id: "genetics" },
        { name: "Transparencia", id: "quality" },
        { name: "Catálogo", id: "catalog" },
        { name: "Rentabilidad", id: "calculator" },
        { name: "Historias", id: "stories" },
        { name: "Contacto", id: "contact-form" },
    ];

    return (
        <div className={`w-full z-50 transition-all duration-300 ${isSticky ? "fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-md border-b border-forest/5 py-4" : "relative bg-offwhite py-6 border-b border-forest/10"}`}>
            <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
                <nav className="flex items-center justify-center min-w-max gap-8">
                    {links.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            className="text-forest/70 hover:text-gold font-serif text-sm uppercase tracking-widest font-bold transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>
        </div>
    );
}
