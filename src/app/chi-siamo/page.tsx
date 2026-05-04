import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChiSiamoSection from "@/components/sections/ChiSiamoSection";
import ProcessoSection from "@/components/sections/ProcessoSection";
import CtaBannerSection from "@/components/sections/CtaBannerSection";
import { Badge } from "@/components/ui/badge";
import { Cpu, Printer, ScanLine, Layers, Zap, GraduationCap, FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Chi Siamo | Centro di Fresaggio Dentale Digitale",
  description:
    "GIS Centro Fresaggio, fondato nel 2020 a Lecce, è il centro di produzione dentale digitale specializzato in fresatura CAD/CAM, stampa 3D e restauri di precisione. Scopri la nostra missione.",
};

const valori = [
  {
    titolo: "Innovazione",
    descrizione:
      "Adottiamo costantemente gli ultimi progressi nella tecnologia CAD/CAM, investendo in soluzioni digitali che ridefiniscono gli standard del settore dentale.",
  },
  {
    titolo: "Qualità",
    descrizione:
      "Ogni restauro è il risultato di un processo rigoroso: materiali certificati CE, macchinari di precisione e controllo qualità finale su ogni manufatto.",
  },
  {
    titolo: "Efficienza",
    descrizione:
      "Ottimizziamo ogni fase del workflow digitale per garantire tempi di produzione rapidi senza mai compromettere la qualità del risultato finale.",
  },
  {
    titolo: "Collaborazione",
    descrizione:
      "Formiamo e supportiamo sia il nostro team interno sia i professionisti esterni, offrendo programmi di aggiornamento e opportunità di sviluppo professionale.",
  },
  {
    titolo: "Focus sul cliente",
    descrizione:
      "Il nostro approccio pratico e centrato sul cliente ci consente di offrire non solo prodotti superiori, ma anche un supporto e un servizio di eccellenza in ogni fase.",
  },
];

const tecnologie = [
  {
    icon: Cpu,
    nome: "Macchine di Fresatura CAD/CAM",
    descrizione: "Per restaurazioni ultra precise con tempi di produzione rapidi.",
  },
  {
    icon: Printer,
    nome: "Stampanti 3D",
    descrizione: "Superano i limiti tradizionali del settore dentale digitale.",
  },
  {
    icon: ScanLine,
    nome: "Scanner intraorali e da banco",
    descrizione: "Per flussi di lavoro digitali continui ed efficienti.",
  },
  {
    icon: Layers,
    nome: "Forni di sinterizzazione",
    descrizione: "Per migliorare la resistenza e la durata dei materiali.",
  },
  {
    icon: Zap,
    nome: "Materiali ad alta qualità",
    descrizione: "Selezionati per assicurare restauri affidabili e duraturi.",
  },
];

const partnership = [
  {
    icon: GraduationCap,
    titolo: "Scuole odontotecniche e centri di formazione",
    descrizione:
      "Offriamo supporto, stage e workshop formativi per preparare la nuova generazione di tecnici dentali, contribuendo attivamente alla crescita della professione.",
  },
  {
    icon: FlaskConical,
    titolo: "Partner nel settore dei materiali",
    descrizione:
      "Collaboriamo con i principali produttori di materiali odontoiatrici per testare e integrare soluzioni sempre più innovative ed efficienti.",
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Chi siamo</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              La nostra storia
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Fondato nel 2020 a Lecce, GIS Centro Fresaggio è cresciuto rapidamente fino a
              diventare un punto di riferimento nell&apos;industria dentale digitale, guidato
              dalla passione per l&apos;innovazione, la qualità e l&apos;efficienza.
            </p>
          </div>
        </div>

        <ChiSiamoSection compact />

        {/* Missione */}
        <section className="py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm font-semibold text-primary-foreground/70 uppercase tracking-wider mb-4">
                La nostra missione
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
                Rivoluzionare l&apos;industria dentale attraverso tecnologie avanzate
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed mb-4">
                Ci impegniamo a offrire soluzioni odontotecniche all&apos;avanguardia capaci di coniugare
                precisione, durata ed eccellenza estetica, per rispondere alle esigenze dei professionisti
                dentali e dei loro pazienti.
              </p>
              <p className="text-primary-foreground/70 leading-relaxed">
                Presso GIS Centro Fresaggio l&apos;eccellenza non è solo un obiettivo, ma uno standard
                che guida ogni aspetto del nostro lavoro. Crediamo che l&apos;unione tra artigianalità
                e tecnologia possa dare vita a un futuro in cui i restauri dentali siano sempre più
                precisi, efficienti e accessibili.
              </p>
            </div>
          </div>
        </section>

        {/* Valori */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">I nostri valori</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Cosa ci guida ogni giorno
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {valori.map(({ titolo, descrizione }) => (
                <div key={titolo} className="p-6 rounded-2xl border border-border bg-muted/30 space-y-3">
                  <Badge variant="secondary" className="text-primary border-primary/20 bg-primary/8">
                    {titolo}
                  </Badge>
                  <p className="text-muted-foreground leading-relaxed text-sm">{descrizione}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tecnologie */}
        <section className="py-20 bg-muted/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Tecnologie ed attrezzature</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Investiamo nell&apos;innovazione
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Il nostro impegno per l&apos;innovazione si riflette nell&apos;investimento in macchinari
                all&apos;avanguardia che garantiscono precisione, efficienza ed eccellenza.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tecnologie.map(({ icon: Icon, nome, descrizione }) => (
                <div key={nome} className="flex gap-4 p-6 rounded-2xl border border-border bg-background">
                  <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{nome}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{descrizione}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership strategiche */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Partnership strategiche</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Costruiamo l&apos;industria dentale del futuro
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Oltre alla collaborazione con studi dentistici e laboratori odontotecnici, lavoriamo
                attivamente con diverse realtà del settore per promuovere l&apos;innovazione.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {partnership.map(({ icon: Icon, titolo, descrizione }) => (
                <div key={titolo} className="p-8 rounded-2xl border border-primary/20 bg-primary/4 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">{titolo}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{descrizione}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProcessoSection />
        <CtaBannerSection />
      </main>
      <Footer />
    </>
  );
}
