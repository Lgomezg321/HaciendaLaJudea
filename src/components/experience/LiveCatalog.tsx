"use client";

import { useState } from "react";
import { Search, Filter, ArrowRight } from "lucide-react";
import Image from "next/image";

// Mock Data
const ANIMALS = [
    {
        id: 1,
        name: "Judea 458 F1",
        breed: "Girolando",
        purpose: "Leche",
        age: "24 meses",
        status: "Disponible",
        father: "Teatro",
        image: "/placeholder-girolando.jpg",
        lineage: "Hija directa de récord nacional de leche"
    },
    {
        id: 2,
        name: "Don Hernán 300",
        breed: "Brahman",
        purpose: "Carne",
        age: "30 meses",
        status: "En Exhibición",
        father: "Mr. V8",
        image: "/placeholder-brahman.jpg",
        lineage: "Linaje puro de campeones de pista"
    },
    {
        id: 3,
        name: "Princesa 55",
        breed: "Girolando",
        purpose: "Leche",
        age: "18 meses",
        status: "Vendido",
        father: "Gengis Khan",
        image: "/placeholder-girolando.jpg",
        lineage: "Madre con lactancia > 5000L"
    },
    {
        id: 4,
        name: "Embriones Elite A",
        breed: "Gyr",
        purpose: "Leche",
        age: "N/A",
        status: "Disponible",
        father: "Sansão",
        image: "/placeholder-ranch.jpg",
        lineage: "Paquete de 5 embriones sexados"
    },
    {
        id: 5,
        name: "Toro Reproductor X",
        breed: "Brahman",
        purpose: "Reprod",
        age: "48 meses",
        status: "Disponible",
        father: "Jdh Wellington",
        image: "/placeholder-brahman.jpg",
        lineage: "Ideal para cruces comerciales"
    },
    {
        id: 6,
        name: "Lote de Novillas",
        breed: "Girolando",
        purpose: "Leche",
        age: "15 meses",
        status: "Disponible",
        father: "Varios",
        image: "/hero-main.jpg",
        lineage: "Lote homogéneo para iniciar hato"
    }
];

export function LiveCatalog() {
    const [filterBreed, setFilterBreed] = useState("Todos");
    const [filterStatus, setFilterStatus] = useState("Todos");

    const filteredAnimals = ANIMALS.filter((animal) => {
        const breedMatch = filterBreed === "Todos" || animal.breed === filterBreed;
        const statusMatch = filterStatus === "Todos" || animal.status === filterStatus;
        return breedMatch && statusMatch;
    });

    return (
        <section className="py-16 bg-offwhite">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-forest text-sm font-bold tracking-widest uppercase">Catálogo Vivo</span>
                    <h2 className="text-4xl text-forest font-serif mt-2">Nuestros Ejemplares</h2>
                    <p className="text-forest/60 max-w-2xl mx-auto mt-4">
                        Explore nuestra genética disponible en tiempo real. Filtre por raza o estado y descargue la ficha técnica individual.
                    </p>
                </div>

                {/* Filters */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-forest/10 mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        <button
                            onClick={() => setFilterBreed("Todos")}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filterBreed === "Todos" ? "bg-forest text-white" : "bg-forest/5 text-forest hover:bg-forest/10"}`}
                        >
                            Todas las Razas
                        </button>
                        <button
                            onClick={() => setFilterBreed("Girolando")}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filterBreed === "Girolando" ? "bg-forest text-white" : "bg-forest/5 text-forest hover:bg-forest/10"}`}
                        >
                            Girolando
                        </button>
                        <button
                            onClick={() => setFilterBreed("Brahman")}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filterBreed === "Brahman" ? "bg-forest text-white" : "bg-forest/5 text-forest hover:bg-forest/10"}`}
                        >
                            Brahman
                        </button>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <Filter className="w-5 h-5 text-forest/50" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-white border border-forest/20 rounded-md px-4 py-2 text-forest text-sm focus:outline-none focus:border-gold"
                        >
                            <option value="Todos">Todos los Estados</option>
                            <option value="Disponible">Disponible</option>
                            <option value="En Exhibición">En Exhibición</option>
                            <option value="Vendido">Vendido</option>
                        </select>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredAnimals.map((animal) => (
                        <div key={animal.id} className="group bg-white rounded-xl overflow-hidden border border-forest/10 hover:border-gold/50 transition-all hover:shadow-lg">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={animal.image}
                                    alt={animal.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                        ${animal.status === 'Disponible' ? 'bg-green-500 text-white' :
                                            animal.status === 'Vendido' ? 'bg-red-500 text-white' :
                                                'bg-gold text-forest'}
                    `}>
                                        {animal.status}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <span className="text-gold text-xs font-bold tracking-wider uppercase">{animal.breed}</span>
                                        <h3 className="text-xl font-serif text-forest">{animal.name}</h3>
                                    </div>
                                </div>

                                <div className="space-y-2 mt-4 text-sm text-forest/70">
                                    <div className="flex justify-between border-b border-forest/5 pb-2">
                                        <span>Edad:</span>
                                        <span className="font-medium">{animal.age}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-forest/5 pb-2">
                                        <span>Padre:</span>
                                        <span className="font-medium">{animal.father}</span>
                                    </div>
                                    <div className="pt-2">
                                        <p className="italic text-xs">"{animal.lineage}"</p>
                                    </div>
                                </div>

                                <button className="w-full mt-6 py-3 border border-forest/20 text-forest font-medium rounded-sm hover:bg-forest hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-forest">
                                    Ver Genealogía Completa <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
