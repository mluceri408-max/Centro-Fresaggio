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
    descrizione:
      "Corone e ponti realizzati su misura in zirconio, ceramica e disilicato di litio tramite fresatura CAD/CAM di precisione, per adattamento perfetto ed estetica naturale.",
  },
  {
    id: "protesi-implantari",
    icon: Zap,
    immagine: "/servizi/protesi-implantari.png",
    titolo: "Protesi implantari",
    descrizione:
      "Sovrastrutture protesiche complete: corone avvitate e cementate, bar e protesi full-arch compatibili con tutti i principali sistemi implantari presenti sul mercato.",
  },
  {
    id: "stampa-laser-melting",
    icon: Flame,
    immagine: "/servizi/stampa-laser-melting.png",
    titolo: "Stampa laser melting",
    descrizione:
      "Strutture metalliche in lega cobalto-cromo prodotte con tecnologia SLM (Selective Laser Melting) per protesi scheletrate e corone con geometrie di alta precisione.",
  },
  {
    id: "soluzioni-cad-cam",
    icon: Cpu,
    immagine: "/servizi/soluzioni-cad-cam.png",
    titolo: "Soluzioni digitali CAD/CAM",
    descrizione:
      "Workflow completamente digitale dalla scansione alla fresatura: tempi di produzione ridotti, precisione submicrometrica e qualità costante garantita su ogni restauro.",
  },
  {
    id: "progettazione-cad",
    icon: PenTool,
    immagine: "/servizi/progettazione-cad.png",
    titolo: "Progettazione CAD",
    descrizione:
      "Design tridimensionale del restauro con software CAD professionali. Il file viene condiviso preventivamente con lo studio per approvazione prima di avviare la lavorazione.",
  },
  {
    id: "disilicato-litio",
    icon: Sparkles,
    immagine: "/servizi/disilicato-litio.png",
    titolo: "Disilicato di litio",
    descrizione:
      "Corone, faccette e restauri in disilicato di litio pressato o fresato: estetica naturale e alta resistenza meccanica, ideali per il settore anteriore e posteriore.",
  },
  {
    id: "pmma",
    icon: Layers,
    immagine: "/servizi/pmma.png",
    titolo: "PMMA monostrato e multistrato",
    descrizione:
      "Provvisori di lunga durata e protesi in PMMA monostrato e multistrato fresati da blocchi ad alta densità per estetica ottimale e resistenza all'usura nel tempo.",
  },
  {
    id: "moncone-titanio",
    icon: Wrench,
    immagine: "/servizi/moncone-titanio.png",
    titolo: "Moncone in titanio premilled",
    descrizione:
      "Monconi personalizzati in titanio lavorati da barre premilled certificate per massima precisione di connessione implantare, biocompatibilità e durata nel lungo periodo.",
  },
  {
    id: "allineatori",
    icon: ScanLine,
    immagine: "/servizi/allineatori.png",
    titolo: "Allineatori invisibili",
    descrizione:
      "Allineatori trasparenti e ritentori realizzati con workflow digitale integrato — dalla scansione intraoral alla termoformatura — per trattamenti ortodontici discreti ed efficaci.",
  },
  {
    id: "scheletrato-laser",
    icon: Grid3x3,
    immagine: "/servizi/scheletrato-laser.png",
    titolo: "Scheletrato in laser melting",
    descrizione:
      "Protesi parziali scheletrate in cobalto-cromo prodotte con laser melting: geometrie complesse ad alta precisione, per comfort, stabilità e adattamento ottimali.",
  },
  {
    id: "ceramizzazione",
    icon: Paintbrush,
    immagine: "/servizi/ceramizzazione.png",
    titolo: "Ceramizzazione",
    descrizione:
      "Stratificazione ceramica manuale eseguita da tecnici specializzati con caratterizzazione cromatica personalizzata per estetica superiore e naturalezza su ogni restauro.",
  },
  {
    id: "dentiere",
    icon: Smile,
    immagine: "/servizi/dentiere.png",
    titolo: "Dentiere complete e parziali",
    descrizione:
      "Dentiere complete e parziali realizzate su misura con materiali di ultima generazione, ottimizzate per comfort, funzionalità masticatoria e naturalezza estetica.",
  },
  {
    id: "stampa-3d",
    icon: Printer,
    immagine: "/servizi/stampa-3d.png",
    titolo: "Stampa 3D",
    descrizione:
      "Guide chirurgiche, modelli anatomici e provvisori in resina prodotti con stampanti 3D di alta precisione per semplificare e accelerare il workflow clinico dello studio.",
  },
  {
    id: "formazione",
    icon: GraduationCap,
    immagine: "/servizi/formazione.png",
    titolo: "Formazione ed educazione",
    descrizione:
      "Corsi, workshop e programmi di aggiornamento professionale per tecnici dentali e studi dentistici sul workflow digitale CAD/CAM e sulle tecnologie più innovative del settore.",
  },
];

interface Props {
  preview?: boolean;
}

export default function ServiziSection({ preview = false }: Props) {
  const displayed = preview ? servizi.slice(0, 3) : servizi;

  return (
    <section id="servizi" className={`py-20 ${preview ? "bg-muted/30" : "bg-background"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {preview ? (
          /* Home preview header — title+desc left, button right */
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground uppercase mb-4 leading-tight">
                Tecnologia digitale per<br className="hidden sm:block" /> ogni esigenza clinica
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
        ) : (
          /* Full page header — centered */
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-bold text-primary uppercase tracking-widest mb-3">
              I nostri servizi
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground uppercase mb-4">
              Tecnologia digitale per ogni esigenza clinica
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dal caso semplice alla riabilitazione complessa, offriamo un&apos;ampia gamma di soluzioni
              odontotecniche: fresatura CAD/CAM, laser melting, stampa 3D e molto altro.
            </p>
          </div>
        )}

        {/* Cards grid */}
        <div className={`grid gap-5 ${preview ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {displayed.map(({ id, immagine, titolo, descrizione }) => (
            <div
              key={id}
              id={id}
              className="group flex flex-col rounded-3xl bg-primary overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* White image container */}
              <div className="m-4 rounded-2xl bg-white overflow-hidden flex items-center justify-center aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={immagine}
                  alt={titolo}
                  className="w-[85%] h-[85%] object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title + optional content */}
              <div className="flex flex-col flex-1 px-5 pb-6 pt-2 text-center">
                <h3 className="text-sm font-bold text-white uppercase tracking-wide leading-snug">
                  {titolo}
                </h3>

                {!preview && (
                  <>
                    <p className="text-white/65 text-xs mt-3 leading-relaxed flex-1">
                      {descrizione}
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <Link
                        href={`/contatti?servizio=${id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80 uppercase tracking-wider hover:text-white transition-colors"
                      >
                        Richiedi info <ArrowRight className="w-3.5 h-3.5" />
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
