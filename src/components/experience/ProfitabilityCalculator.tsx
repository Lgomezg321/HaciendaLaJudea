"use client";

import { useState } from "react";
import { Calculator, DollarSign, TrendingUp } from "lucide-react";

export function ProfitabilityCalculator() {
    const [numCows, setNumCows] = useState(10);
    const [currentAvg, setCurrentAvg] = useState(5); // Litros

    // Logic based on Judea's average uplift (e.g. +12L or +200% compared to national avg)
    const JUDEA_AVG = 12; // Conservative Judea average
    const PRICE_PER_LITER = 2000; // COP approx

    const currentMonthlyIncome = numCows * currentAvg * 30 * PRICE_PER_LITER;
    const projectedMonthlyIncome = numCows * JUDEA_AVG * 30 * PRICE_PER_LITER;
    const difference = projectedMonthlyIncome - currentMonthlyIncome;

    return (
        <section className="py-20 bg-forest text-white relative overflow-hidden">
            {/* Background patterns */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/placeholder-ranch.jpg')] bg-cover bg-center mix-blend-overlay"></div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <Calculator className="w-12 h-12 text-gold mx-auto mb-4" />
                    <h2 className="text-4xl font-serif">Proyecte su Futuro</h2>
                    <p className="text-white/70 max-w-2xl mx-auto mt-4">
                        La genética no es un gasto, es la inversión más segura. Calcule cuánto podría aumentar la rentabilidad de su hato incorporando sangre Judea.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">

                    {/* Inputs */}
                    <div className="space-y-8">
                        <div>
                            <label className="block text-sm font-medium text-gold mb-2 uppercase tracking-wider">Número de Vacas en Producción</label>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={numCows}
                                onChange={(e) => setNumCows(parseInt(e.target.value))}
                                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold"
                            />
                            <div className="flex justify-between mt-2 text-white font-serif text-2xl">
                                <span>{numCows}</span>
                                <span className="text-sm text-white/50 font-sans self-center">Vacas</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gold mb-2 uppercase tracking-wider">Promedio Actual (Litros/Día)</label>
                            <input
                                type="range"
                                min="2"
                                max="25"
                                value={currentAvg}
                                onChange={(e) => setCurrentAvg(parseInt(e.target.value))}
                                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold"
                            />
                            <div className="flex justify-between mt-2 text-white font-serif text-2xl">
                                <span>{currentAvg} L</span>
                                <span className="text-sm text-white/50 font-sans self-center">Promedio Actual</span>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="bg-white text-forest p-8 rounded-xl shadow-2xl transform md:scale-105">
                        <h3 className="font-bold text-forest/50 uppercase tracking-widest text-xs mb-6">Proyección Mensual Estimada</h3>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-forest/10 pb-4">
                                <span className="text-sm font-medium">Ingresos Actuales</span>
                                <span className="font-serif text-2xl text-forest/60">
                                    ${(currentMonthlyIncome / 1000000).toFixed(1)}M
                                </span>
                            </div>

                            <div className="flex justify-between items-end pb-4">
                                <span className="text-sm font-bold text-forest">Con Genética Judea (Est. 12L)</span>
                                <span className="font-serif text-4xl text-forest font-bold">
                                    ${(projectedMonthlyIncome / 1000000).toFixed(1)}M
                                </span>
                            </div>

                            <div className="bg-green-50 p-4 rounded-lg flex items-center gap-4 border border-green-100">
                                <TrendingUp className="text-green-600 w-8 h-8" />
                                <div>
                                    <p className="text-green-800 text-xs font-bold uppercase">Potencial de Incremento</p>
                                    <p className="text-green-700 font-bold text-lg">
                                        + ${(difference / 1000000).toFixed(1)} Millones / Mes
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="text-[10px] text-center text-forest/40 mt-6 mt-4">
                            *Cálculo estimativo basado en precio de $2.000 COP/Litro. Los resultados pueden variar según manejo nutricional.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
