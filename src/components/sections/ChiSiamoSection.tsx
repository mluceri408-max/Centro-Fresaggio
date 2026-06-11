import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

const punti = [
  "Fresatura CAD/CAM con macchine di ultima generazione",
  "Stampa 3D per guide chirurgiche, modelli e provvisori",
  "Scanner intraorali e da banco per workflow digitale completo",
  "Forni di sinterizzazione per massima resistenza dei materiali",
  "Materiali certificati CE con tracciabilità completa",
  "Formazione continua per tecnici e professionisti del settore",
];

interface Props {
  compact?: boolean;
}

export default function ChiSiamoSection({ compact = false }: Props) {
  return (
    <section id="chi-siamo" className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Visual — valori dalla seconda inserzione */}
          <div className="order-1 lg:order-2 flex flex-col justify-center gap-8">
            {[
              { titolo: "Innovazione", descrizione: "Adottare costantemente gli ultimi progressi nella tecnologia CAD/CAM", icona: "/icona-innovazione.png" },
              { titolo: "Qualità", descrizione: "Fornire precisione e durata in ogni restauro", icona: "/icona-qualita.png" },
              { titolo: "Efficienza", descrizione: "Ottimizzazione dei tempi senza compromettere la qualità", icona: "/icona-efficienza.png" },
            ].map(({ titolo, descrizione, icona }) => (
              <div key={titolo} className="flex flex-col gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={icona} alt={titolo} className="w-10 h-10 mb-1 object-contain" />
                <span className="text-base font-bold uppercase tracking-wide" style={{ color: "#00d2ff" }}>
                  {titolo}
                </span>
                <span className="text-muted-foreground text-sm leading-snug">{descrizione}</span>
              </div>
            ))}
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 uppercase" style={{ color: "#004f76" }}>
                Il partner tecnologico per il tuo studio dentistico
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Fondato nel 2020, GIS Centro Fresaggio è cresciuto rapidamente diventando un punto di
                riferimento nel settore della produzione dentale digitale. Il nostro obiettivo è colmare
                il divario tra l&apos;artigianato tradizionale e i progressi digitali moderni, offrendo
                restauri con precisione e durata senza precedenti grazie a tecnologia CAD/CAM e stampa 3D.
              </p>
            </div>

            <ul className="space-y-3">
              {punti.map((punto) => (
                <li key={punto} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#00d2ff" }} />
                  <span>{punto}</span>
                </li>
              ))}
            </ul>

            {!compact && (
              <Link href="/chi-siamo" className={buttonVariants({ className: "gap-2 w-fit" })}>
                Scopri la nostra storia <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
