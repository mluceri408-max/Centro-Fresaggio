"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

const contatti = [
  { icon: Phone, label: "Telefono", value: "0832 15 63 902", href: "tel:+390832156390" },
  { icon: Phone, label: "Mobile", value: "340 409 2617", href: "tel:+393404092617" },
  { icon: Mail, label: "Email", value: "info@giscentrofresaggio.com", href: "mailto:info@giscentrofresaggio.com" },
  { icon: MapPin, label: "Indirizzo", value: "Via B. Bonifacio 36, 73100 Lecce (LE)", href: null },
  { icon: Clock, label: "Orari", value: "Lun–Ven: 8:00–18:00", href: null },
];

interface Props {
  slim?: boolean;
}

export default function ContattiSection({ slim = false }: Props) {
  const [inviato, setInviato] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    studio: "",
    email: "",
    telefono: "",
    messaggio: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: collegare a servizio di invio email (es. Resend)
    setInviato(true);
  }

  const formContent = inviato ? (
    <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
      <CheckCircle2 className="w-12 h-12 text-primary" />
      <h3 className="font-semibold text-foreground text-lg">Messaggio inviato!</h3>
      <p className="text-muted-foreground text-sm">
        Grazie per averci contattato. Ti risponderemo entro 24 ore lavorative.
      </p>
      <Button variant="outline" onClick={() => setInviato(false)}>
        Invia un altro messaggio
      </Button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nome" className="text-xs font-bold uppercase tracking-widest" style={{ color: "#004f76" }}>Nome e cognome</Label>
          <Input
            id="nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="studio" className="text-xs font-bold uppercase tracking-widest" style={{ color: "#004f76" }}>Studio / Laboratorio</Label>
          <Input
            id="studio"
            name="studio"
            value={form.studio}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="telefono" className="text-xs font-bold uppercase tracking-widest" style={{ color: "#004f76" }}>Telefono</Label>
          <Input
            id="telefono"
            name="telefono"
            type="tel"
            value={form.telefono}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest" style={{ color: "#004f76" }}>Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="messaggio" className="text-xs font-bold uppercase tracking-widest" style={{ color: "#004f76" }}>Messaggio</Label>
        <Textarea
          id="messaggio"
          name="messaggio"
          value={form.messaggio}
          onChange={handleChange}
          rows={4}
          required
        />
      </div>
      <Button
        type="submit"
        className="w-full font-bold tracking-widest uppercase text-white"
        style={{ background: "linear-gradient(to bottom right, #ea6830, #c94022)" }}
      >
        Invia richiesta
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        Inviando il modulo accetti la nostra{" "}
        <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>.
      </p>
    </form>
  );

  /* ─── Slim variant (home page) ─── */
  if (slim) {
    return (
      <section id="contatti" className="py-20" style={{ background: "linear-gradient(135deg, #ffffff 0%, #d8d8d8 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "#00d2ff" }}>
              Contattaci
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase mb-4" style={{ color: "#004f76" }}>
              Unisciti alla nostra rete
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Che tu sia un dentista alla ricerca di restauri affidabili o un laboratorio
              interessato a una collaborazione, GIS Centro Fresaggio è il partner ideale per
              i tuoi obiettivi. Ti risponderemo entro 24 ore lavorative.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold uppercase tracking-wide" style={{ color: "#004f76" }}>Invia una richiesta</CardTitle>
                <CardDescription>
                  Compila il form per ricevere informazioni sui nostri servizi.
                </CardDescription>
              </CardHeader>
              <CardContent>{formContent}</CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  /* ─── Full variant (contatti page) ─── */
  return (
    <section id="contatti" className="py-20" style={{ background: "linear-gradient(135deg, #ffffff 0%, #d8d8d8 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "#00d2ff" }}>Contattaci</p>
          <h2 className="text-4xl sm:text-5xl font-bold uppercase mb-4" style={{ color: "#004f76" }}>
            Unisciti alla nostra rete
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Che tu sia un dentista alla ricerca di restauri affidabili o un laboratorio interessato
            a una collaborazione, GIS Centro Fresaggio è il partner ideale per i tuoi obiettivi.
            Ti risponderemo entro 24 ore lavorative.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info column */}
          <div className="space-y-4">
            {contatti.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                      {value}
                    </a>
                  ) : (
                    <div className="text-sm font-medium text-foreground">{value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Invia una richiesta</CardTitle>
              <CardDescription>
                Compila il form per un preventivo o per qualsiasi informazione sui nostri servizi CAD/CAM.
              </CardDescription>
            </CardHeader>
            <CardContent>{formContent}</CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
