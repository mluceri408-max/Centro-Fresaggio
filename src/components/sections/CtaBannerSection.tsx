import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CtaBannerSection() {
  return (
    <section className="py-12 sm:py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-primary-foreground mb-4 uppercase">
          PRONTO A COLLABORARE CON <span style={{ color: "#00d2ff" }}>GIS CENTRO FRESAGGIO</span>?
        </h2>
        <p className="text-primary-foreground/75 text-base sm:text-lg max-w-5xl mx-auto mb-8 leading-relaxed text-center">
          Contattaci per scoprire come la nostra tecnologia CAD/CAM può supportare il tuo studio con restauri di qualità superiore e tempi di consegna rapidi.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contatti" className={buttonVariants({ size: "lg", variant: "secondary", className: "gap-2" })}>
            Contattaci <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
