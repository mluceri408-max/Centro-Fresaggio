import { ClipboardList, Cpu, Layers, PackageCheck } from "lucide-react";

const passi = [
  {
    numero: "01",
    icon: ClipboardList,
    titolo: "Acquisizione digitale",
    descrizione:
      "Riceviamo la scansione intraoral o l'impronta fisica, che digitalizziamo con i nostri scanner da banco ad alta precisione per avviare il workflow completamente digitale.",
  },
  {
    numero: "02",
    icon: Cpu,
    titolo: "Progettazione CAD",
    descrizione:
      "I nostri tecnici progettano il restauro con software CAD di ultima generazione. Il file viene condiviso con lo studio per l'approvazione prima di avviare la lavorazione.",
  },
  {
    numero: "03",
    icon: Layers,
    titolo: "Fresatura e sinterizzazione",
    descrizione:
      "Lavorazione con macchine CAD/CAM e stampanti 3D di precisione. I materiali vengono poi sinterizzati e rifiniti manualmente dai nostri tecnici con controllo qualità finale.",
  },
  {
    numero: "04",
    icon: PackageCheck,
    titolo: "Consegna e supporto",
    descrizione:
      "Consegna nei tempi concordati con documentazione completa e tracciabilità dei materiali. Il team rimane disponibile per consulenze, revisioni e supporto post-consegna.",
  },
];

export default function ProcessoSection() {
  return (
    <section id="processo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold uppercase mb-4 leading-tight" style={{ color: "#004f76" }}>
            Un{" "}
            <span style={{ color: "#00d2ff" }}>workflow</span>
            {" "}digitale,
            <br />trasparente e affidabile
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ogni restauro segue un percorso rigoroso dall&apos;acquisizione digitale alla consegna finale,
            con il tuo studio sempre informato e coinvolto in ogni fase del processo.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-border" />

          {passi.map(({ numero, icon: Icon, titolo, descrizione }) => (
            <div key={numero} className="relative flex flex-col items-center text-center space-y-4">
              <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary flex items-center justify-center shadow-sm">
                <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-primary-foreground" />
              </div>
              <div className="absolute top-0 right-4 text-5xl font-black text-primary/6 leading-none select-none">
                {numero}
              </div>
              <div>
                <h3 className="text-xs sm:text-base font-bold text-foreground uppercase tracking-wide mb-1 sm:mb-2">{titolo}</h3>
                <p className="hidden sm:block text-sm text-muted-foreground leading-relaxed">{descrizione}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
