"use client";

import { useMemo, useState } from "react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const bmiCategory = (bmi) => {
  if (bmi < 18.5) return "Alipaino";
  if (bmi < 25) return "Normaali paino";
  if (bmi < 30) return "Ylipaino";
  return "Lihavuus";
};

export default function BmiCalculator() {
  const [weightKg, setWeightKg] = useState(87);
  const [heightCm, setHeightCm] = useState(170);

  const bmi = useMemo(() => {
    const heightM = clamp(heightCm, 100, 250) / 100;
    const safeWeight = clamp(weightKg, 30, 200);
    const value = safeWeight / (heightM * heightM);
    return Math.round(value * 100) / 100;
  }, [weightKg, heightCm]);

  const category = useMemo(() => bmiCategory(bmi), [bmi]);

  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start">
      <div className="space-y-8">
        <div className="rounded-2xl bg-white/80 backdrop-blur shadow-lg ring-1 ring-gray-900/5 p-6 transition hover:shadow-xl">
          <label className="block text-sm font-medium text-gray-700">
            Paino
          </label>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-2xl font-semibold">{weightKg} kg</div>
            <div className="text-xs text-gray-500">Valitse painosi (kg)</div>
          </div>
          <input
            aria-label="Paino kilogrammoina"
            type="range"
            min={30}
            max={200}
            step={1}
            value={weightKg}
            onChange={(e) => setWeightKg(Number(e.target.value))}
            className="range range-primary mt-4"
          />
          <div className="flex justify-between text-xs opacity-70 mt-1">
            <span>30 kg</span>
            <span>200 kg</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white/80 backdrop-blur shadow-lg ring-1 ring-gray-900/5 p-6 transition hover:shadow-xl">
          <label className="block text-sm font-medium text-gray-700">
            Pituus
          </label>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-2xl font-semibold">{heightCm} cm</div>
            <div className="text-xs text-gray-500">Valitse pituutesi (cm)</div>
          </div>
          <input
            aria-label="Pituus senttimetreinä"
            type="range"
            min={100}
            max={250}
            step={1}
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="range range-primary mt-4"
          />
          <div className="flex justify-between text-xs opacity-70 mt-1">
            <span>100 cm</span>
            <span>250 cm</span>
          </div>
        </div>
      </div>

      <aside className="rounded-2xl bg-white shadow-xl ring-1 ring-gray-900/5 p-6 md:p-8 sticky top-6">
        <div className="text-sm uppercase tracking-wide font-semibold text-gray-600">
          BMI‑indeksisi on
        </div>
        <div className="mt-3 text-5xl md:text-6xl font-extrabold text-gray-900">
          {bmi.toFixed(2)}
        </div>
        <div className="mt-2 inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-sm font-medium shadow-sm">
          {category}
        </div>

        <div className="mt-6 text-sm text-gray-600 leading-relaxed">
          Painoindeksi (Body Mass Index, BMI) lasketaan kaavalla
          <span className="font-medium"> paino / (pituus m)^2</span>. Tämä
          laskuri on suuntaa antava eikä korvaa terveydenhuollon ammattilaisen
          arviota.
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-gray-200 p-3 hover:shadow-sm transition bg-white">
            <div className="text-xs text-gray-500">Paino</div>
            <div className="font-semibold">{weightKg} kg</div>
          </div>
          <div className="rounded-lg border border-gray-200 p-3 hover:shadow-sm transition bg-white">
            <div className="text-xs text-gray-500">Pituus</div>
            <div className="font-semibold">{heightCm} cm</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
