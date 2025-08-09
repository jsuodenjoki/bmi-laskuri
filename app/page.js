import { getSEOTags } from "@/libs/seo";
import BmiCalculator from "./bmi-laskuri/ui/BmiCalculator";

export const metadata = getSEOTags({
  title: "BMI‑laskuri – Painoindeksilaskuri",
  description:
    "Laske BMI helposti. Syötä paino ja pituus, niin painoindeksilaskuri kertoo BMI‑arvon ja luokan. Moderni, nopea ja selkeä BMI laskuri.",
  keywords: [
    "bmi laskuri",
    "painoindeksi",
    "bmi",
    "painoindeksilaskuri",
    "bmi calculator",
  ],
  canonicalUrlRelative: "/bmi-laskuri",
  openGraph: {
    title: "BMI‑laskuri – Laske painoindeksisi nopeasti",
    description:
      "Syötä paino (kg) ja pituus (cm) – näet heti BMI‑arvosi ja viitteellisen luokan.",
  },
});

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-sky-50/60 to-sky-100">
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <header className="mb-10 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            BMI–laskuri – Painoindeksilaskuri
          </h1>
          <p className="mt-4 max-w-3xl text-base md:text-lg text-gray-600">
            Painoindeksilaskurin käyttäminen on helppoa. Syötä paino ja pituus,
            niin laskuri laskee sinulle painoindeksin (Body Mass Index, BMI).
            Huomioithan, että BMI on suuntaa antava mittari eikä kerro koko
            totuutta terveydestäsi.
          </p>
        </header>

        <BmiCalculator />
      </section>
    </main>
  );
}
