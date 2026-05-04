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
    <section id="chi-siamo" className="py-20 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/15 to-accent/10 border border-primary/10 flex items-center justify-center p-8">
                <div className="space-y-3 w-full max-w-xs">
                  {["Innovazione", "Qualità", "Efficienza"].map((word, i) => (
                    <div
                      key={word}
                      className="h-12 rounded-xl bg-white/80 border border-border flex items-center px-4"
                      style={{ marginLeft: `${i * 16}px` }}
                    >
                      <span className="font-semibold text-primary">{word}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg border border-border p-4">
                <div className="text-2xl font-bold text-primary">2020</div>
                <div className="text-xs text-muted-foreground">Anno di fondazione</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Chi siamo</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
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
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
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
