import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Crown,
  Zap,
  Flame,
  Cpu,
  PenTool,
  Sparkles,
  Layers,
  Wrench,
  ScanLine,
  Grid3x3,
  Paintbrush,
  Smile,
  Printer,
  GraduationCap,
  ArrowRight,
} from "lucide-react";



export const servizi = [
  {
    id: "corone-ponti",
    icon: Crown,
    immagine: "/servizi/corone-ponti.png",
    titolo: "Corone e ponti personalizzati",
    descrizione: "Zirconio, ceramica e disilicato di litio fresati CAD/CAM per adattamento perfetto ed estetica naturale.",
  },
  {
    id: "protesi-implantari",
    icon: Zap,
    immagine: "/servizi/protesi-implantari.png",
    titolo: "Protesi implantari",
    descrizione: "Corone avvitate, cementate, bar e full-arch compatibili con i principali sistemi implantari sul mercato.",
  },
  {
    id: "stampa-laser-melting",
    icon: Flame,
    immagine: "/servizi/stampa-laser-melting.png",
    titolo: "Stampa laser melting",
    descrizione: "Strutture in cobalto-cromo con tecnologia SLM per protesi scheletrate e corone ad alta precisione geometrica.",
  },
  {
    id: "soluzioni-cad-cam",
    icon: Cpu,
    immagine: "/servizi/soluzioni-cad-cam.png",
    titolo: "Soluzioni digitali CAD/CAM",
    descrizione: "Workflow digitale completo: tempi ridotti, precisione submicrometrica e qualità costante su ogni restauro.",
  },
  {
    id: "progettazione-cad",
    icon: PenTool,
    immagine: "/servizi/progettazione-cad.png",
    titolo: "Progettazione CAD",
    descrizione: "Progettazione 3D condivisa preventivamente con lo studio per approvazione prima di avviare la lavorazione.",
  },
  {
    id: "disilicato-litio",
    icon: Sparkles,
    immagine: "/servizi/disilicato-litio.png",
    titolo: "Disilicato di litio",
    descrizione: "Corone e faccette in disilicato pressato o fresato: alta resistenza meccanica ed estetica naturale.",
  },
  {
    id: "pmma",
    icon: Layers,
    immagine: "/servizi/pmma.png",
    titolo: "PMMA monostrato e multistrato",
    descrizione: "Protesi e provvisori in PMMA mono e multistrato fresati ad alta densità per estetica ottimale e durata.",
  },
  {
    id: "moncone-titanio",
    icon: Wrench,
    immagine: "/servizi/moncone-titanio.png",
    titolo: "Moncone in titanio premilled",
    descrizione: "Monconi in titanio da barre premilled certificate per massima precisione implantare e lunga durata.",
  },
  {
    id: "allineatori",
    icon: ScanLine,
    immagine: "/servizi/allineatori.png",
    titolo: "Allineatori invisibili",
    descrizione: "Allineatori trasparenti con workflow digitale integrato per trattamenti ortodontici discreti ed efficaci.",
  },
  {
    id: "scheletrato-laser",
    icon: Grid3x3,
    immagine: "/servizi/scheletrato-laser.png",
    titolo: "Scheletrato in laser melting",
    descrizione: "Protesi scheletrate in cobalto-cromo con laser melting per comfort, stabilità e adattamento ottimali.",
  },
  {
    id: "ceramizzazione",
    icon: Paintbrush,
    immagine: "/servizi/ceramizzazione.png",
    titolo: "Ceramizzazione",
    descrizione: "Ceramizzazione manuale con caratterizzazione cromatica su misura per estetica superiore e naturalezza.",
  },
  {
    id: "dentiere",
    icon: Smile,
    immagine: "/servizi/dentiere.png",
    titolo: "Dentiere complete e parziali",
    descrizione: "Dentiere su misura con materiali avanzati per comfort, funzionalità masticatoria e naturalezza estetica.",
  },
  {
    id: "stampa-3d",
    icon: Printer,
    immagine: "/servizi/stampa-3d.png",
    titolo: "Stampa 3D",
    descrizione: "Guide chirurgiche, modelli e provvisori in resina stampati in 3D per accelerare il workflow clinico.",
  },
  {
    id: "formazione",
    icon: GraduationCap,
    immagine: "/servizi/formazione.png",
    titolo: "Formazione ed educazione",
    descrizione: "Corsi e workshop su CAD/CAM digitale e le più recenti tecnologie per tecnici e studi dentistici.",
  },
];

interface Props {
  preview?: boolean;
}

export default function ServiziSection({ preview = false }: Props) {
  const displayed = preview ? servizi.slice(0, 3) : servizi;

  return (
    <section
      id="servizi"
      className={preview ? "py-20" : "pb-20"}
      style={
        preview
          ? { background: "linear-gradient(135deg, #ffffff 0%, #d8d8d8 100%)" }
          : { backgroundImage: "url('/sfondo-servizi.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }
      }
    >
      {/* Full page header — full-width gradient */}
      {!preview && (
        <div
          className="py-16 mb-12 text-center"
          style={{ background: "linear-gradient(to right, #0d6585, #062030)" }}
        >
          <p className="text-3xl sm:text-4xl font-bold text-white uppercase mb-4">
            I nostri servizi
          </p>
          <p className="text-white/75 leading-relaxed max-w-3xl mx-auto px-4 text-center">
            Dal caso semplice alla riabilitazione complessa, offriamo un&apos;ampia gamma di soluzioni odontotecniche: fresatura CAD/CAM, laser melting, stampa 3D e molto altro.
          </p>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {preview && (
          /* Home preview header — title+desc left, button right */
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <h2 className="text-4xl sm:text-5xl font-bold uppercase mb-4 leading-tight" style={{ color: "#004f76" }}>
                Tecnologia digitale<br /> per ogni esigenza clinica
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Dal caso più complesso alla riabilitazione complessa offriamo un&apos;ampia
                gamma di soluzioni odontotecniche: fresatura CAD/CAM, Laser Melting,
                stampa 3D e molto altro.
              </p>
            </div>
            <Link
              href="/servizi"
              className={buttonVariants({
                className:
                  "shrink-0 bg-foreground text-background hover:bg-foreground/85 text-xs font-bold tracking-widest uppercase px-7 py-3 rounded-full gap-2",
              })}
            >
              I NOSTRI SERVIZI <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Cards grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {displayed.map(({ id, immagine, titolo, descrizione }) => (
            <div
              key={id}
              id={id}
              className="group flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-[260px] sm:h-[400px] lg:h-[500px] w-full mx-auto"
              style={{ background: "linear-gradient(135deg, #0e5778 65%, #031e2e 100%)" }}
            >
              {/* White image container — rounded 3 corners, bottom-left diagonally cut */}
              <div className="relative m-2 sm:m-3 rounded-tl-xl rounded-tr-xl rounded-br-xl sm:rounded-tl-2xl sm:rounded-tr-2xl sm:rounded-br-2xl bg-white flex-1 min-h-0">
                {/* Inner wrapper clips the hover scale without touching the triangle */}
                <div className="absolute inset-0 overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-br-2xl flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={immagine}
                    alt={titolo}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* Diagonal cut — sibling del wrapper, nessuna linea bianca */}
                <div
                  className="absolute bottom-0 left-0 pointer-events-none z-10"
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "linear-gradient(to top right, #0e5778 50%, transparent 50%)",
                  }}
                />
              </div>

              {/* Title + optional content */}
              <div className="flex flex-col shrink-0 h-[80px] sm:h-[120px] lg:h-[140px] px-2 sm:px-5 text-center items-center justify-center">
                <h3 className="text-[10px] sm:text-sm lg:text-base font-bold text-white uppercase tracking-wide leading-snug">
                  {titolo}
                </h3>

                {!preview && (
                  <>
                    <p className="hidden sm:block text-white/60 text-[10px] mt-1.5 leading-snug w-full">
                      {descrizione}
                    </p>
                    <div className="mt-2 pt-2 border-t border-white/20 w-full text-center">
                      <Link
                        href={`/contatti?servizio=${id}`}
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-white/80 uppercase tracking-wider hover:text-white transition-colors"
                      >
                        Richiedi info <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </>
                )}

                {preview && (
                  <div className="mt-2">
                    <Link
                      href="/servizi"
                      className="inline-flex items-center gap-1 text-xs font-bold text-white/70 uppercase tracking-wider hover:text-white transition-colors"
                    >
                      Scopri di più <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
