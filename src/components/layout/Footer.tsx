import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const links = {
  azienda: [
    { href: "/chi-siamo", label: "Chi siamo" },
    { href: "/servizi", label: "I nostri servizi" },
    { href: "/contatti", label: "Contatti" },
  ],
  servizi: [
    { href: "/servizi#corone-ponti", label: "Corone e ponti" },
    { href: "/servizi#protesi-implantari", label: "Protesi implantari" },
    { href: "/servizi#stampa-laser-melting", label: "Stampa laser melting" },
    { href: "/servizi#soluzioni-cad-cam", label: "Soluzioni CAD/CAM" },
    { href: "/servizi#stampa-3d", label: "Stampa 3D" },
    { href: "/servizi#formazione", label: "Formazione ed educazione" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_2.5fr] gap-8 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-white.png"
                alt="GIS Centro Fresaggio"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed text-balance max-w-[220px]">
              Centro di fresaggio dentale digitale specializzato in tecnologia CAD/CAM,
              stampa 3D e restauri di precisione dal 2020.
            </p>
          </div>

          {/* Azienda + Contatti */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/50 mb-4">Azienda</h3>
            <ul className="space-y-2">
              {links.azienda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/50 mb-4">Contatti</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+390832156390" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  0832 1563902
                </a>
              </li>
              <li>
                <a href="tel:+393404092617" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  340 4092617
                </a>
              </li>
              <li>
                <a href="tel:+393333924416" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  333 3924416
                </a>
              </li>
              <li>
                <a href="mailto:info@giscentrofresaggio.com" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                  info@giscentrofresaggio.com
                </a>
              </li>
              <li>
                <a href="mailto:amministrazione@giscentrofresaggio.com" className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                  amministrazione@giscentrofresaggio.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Lun–Ven: 8:00–18:00</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Via B. Bonifacio 36, 73100 Lecce (LE)</span>
              </li>
            </ul>
          </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/40">
          <p>© {new Date().getFullYear()} GIS Centro Fresaggio. Tutti i diritti riservati.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary-foreground/70 transition-colors">Privacy Policy</Link>
            <Link href="/cookie" className="hover:text-primary-foreground/70 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
