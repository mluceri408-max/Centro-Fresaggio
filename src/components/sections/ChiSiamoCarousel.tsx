"use client";

import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  titolo: string;
  paragrafi: string[];
};

const slides: Slide[] = [
  {
    titolo: "Affidati a chi fa della qualità una professione",
    paragrafi: [
      "Supportiamo laboratori odontotecnici con un team di più di 10 persone, esperto in fresaggio digitale e project management. Ogni progetto è seguito in ogni dettaglio, dalla consulenza iniziale fino alla consegna, con soluzioni su misura anche per i casi più complessi.",
      "Tecnologia all'avanguardia, formazione continua e attenzione alla qualità sono la nostra garanzia per risultati rapidi, precisi e affidabili. Affidati a un partner che unisce competenza, trasparenza e supporto costante.",
    ],
  },
];

export default function ChiSiamoCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <section id="chi-siamo-carousel" className="relative -mt-20 z-10 flex items-center overflow-hidden bg-transparent">

      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Sfondo%20banner.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* "Scopri chi siamo" nel tab in cima all'arco */}
      <a
        href="#chi-siamo-carousel"
        className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors"
      >
        <span className="text-xs font-bold tracking-widest uppercase">Scopri chi siamo</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Slide precedente"
        className="absolute left-3 sm:left-5 top-[58%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Slide successivo"
        className="absolute right-3 sm:right-5 top-[58%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-14 sm:px-20 pt-24 pb-14">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-8 items-stretch">

          {/* Left: content box con pellicola trasparente */}
          <div className="relative rounded-2xl overflow-hidden p-8 lg:p-10 flex flex-col gap-6">
            {/* Box background: pellicola trasparente */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Pellicola%20trasparente.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ opacity: 0.32 }}
            />

            <div className="relative z-10 space-y-5">
              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight uppercase">
                {slide.titolo}
              </h2>

              {/* Paragraphs */}
              <div className="space-y-3">
                {slide.paragrafi.map((p, i) => (
                  <p key={i} className="text-white/80 text-sm leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* CTA button */}
            <div className="relative z-10">
              <button className="border text-white/90 hover:bg-white/10 transition-colors text-xs font-bold tracking-widest uppercase px-6 py-2.5 rounded-full" style={{ borderColor: "#00d2ff" }}>
                Scarica il nostro catalogo
              </button>
            </div>
          </div>

          {/* Right: photo */}
          <div className="hidden lg:block relative rounded-2xl overflow-hidden min-h-[16rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/foto-banner1.png"
              alt="GIS Centro Fresaggio — qualità professionale"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Vai al slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-6" : "bg-white/35 w-2"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
