const statistiche = [
  {
    valore: "+500",
    label: "Clienti attivi",
    descrizione: "Studi dentistici e laboratori partner in tutta Italia",
  },
  {
    valore: "+15.000",
    label: "Restauri prodotti",
    descrizione: "Manufatti realizzati con tecnologia all'avanguardia",
  },
  {
    valore: "98%",
    label: "Clienti soddisfatti",
    descrizione: "Tasso di soddisfazione rilevato dai nostri partner",
  },
  {
    valore: "24H",
    label: "Tempo di consegna",
    descrizione: "Dal completamento lavorazione alla spedizione",
  },
  {
    valore: "+200",
    label: "Professionisti formati",
    descrizione: "Tecnici e dentisti in percorsi di aggiornamento",
  },
  {
    valore: "100%",
    label: "Materiali certificati",
    descrizione: "Ogni restauro con materiali certificati CE tracciabili",
  },
];

export default function StatisticheSection() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-14">
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-3">
            I nostri numeri
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold uppercase" style={{ color: "#004f76" }}>
            Crescita continua
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-8 sm:gap-y-12 gap-x-4 sm:gap-x-6">
          {statistiche.map(({ valore, label, descrizione }, index) => (
            <div
              key={label}
              className={`text-center ${
                index % 3 !== 2 ? "lg:border-r lg:border-border" : ""
              }`}
            >
              <div className="text-3xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2 tabular-nums">
                {valore}
              </div>
              <div className="text-sm font-bold text-primary uppercase tracking-wider mb-1">
                {label}
              </div>
              <div className="text-xs text-muted-foreground leading-relaxed max-w-[200px] mx-auto">
                {descrizione}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
