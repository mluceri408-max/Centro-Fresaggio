import Link from "next/link";
import SeamlessVideo from "@/components/ui/SeamlessVideo";

type GalleryItem = { type: "image"; src: string; objectPosition?: string; scale?: number } | { type: "video"; src: string };

const galleryItems: GalleryItem[] = [
  { type: "image", src: "/gallery-1.jpg" },
  { type: "video", src: "/gallery-2.mov" },
  { type: "video", src: "/gallery-5.mov" },
  { type: "image", src: "/gallery-4b.jpg" },
  { type: "video", src: "/gallery-5b.mov" },
  { type: "image", src: "/gallery-6.jpg", objectPosition: "center 70%" },
  { type: "image", src: "/gallery-7.jpg" },
  { type: "image", src: "/gallery-8.jpg" },
  { type: "image", src: "/gallery-9.jpg" },
  { type: "image", src: "/foto-banner1.png" },
];

export default function HeroSection() {
  return (
    <section
      className="relative sm:min-h-[88vh] flex flex-col overflow-hidden pb-24 sm:pb-0"
      style={{ backgroundImage: "url('/hero-bg.png')", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Logo top-left */}
      <div className="absolute top-6 left-6 z-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-gis-bianco.png" alt="GIS Centro Fresaggio" className="h-[58px] w-auto" />
      </div>

      {/* MyGIS button top-right */}
      <div className="absolute top-10 right-6 z-20">
        <Link
          href="/login"
          className="inline-flex items-center bg-white text-[#005077] text-xs font-bold text-sm tracking-widest px-6 py-2.5 rounded-full transition-all duration-300 hover:bg-gradient-to-br hover:from-[#ea6830] hover:to-[#c94022] hover:text-white"
        >
          MyGIS
        </Link>
      </div>

      {/* Texture wave overlay */}
      <div className="absolute top-0 left-0 w-full z-[5] pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/texture-wave.png"
          alt=""
          aria-hidden="true"
          className="w-full h-auto"
          style={{ mixBlendMode: "screen", opacity: 0.9 }}
        />
      </div>

      {/* Gallery scorrevole */}
      <div className="relative z-10 w-full pt-28 px-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="shrink-0 h-[90px] sm:h-[175px] aspect-video rounded-xl sm:rounded-2xl overflow-hidden"
            >
              {item.type === "video" ? (
                <SeamlessVideo src={item.src} className="w-full h-full object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: item.objectPosition ?? "center",
                    transform: item.scale ? `scale(${item.scale})` : undefined,
                    transformOrigin: "center",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Banner menu */}
      <div className="relative z-10 sm:flex-1 flex items-start sm:items-center justify-center w-full px-4 pt-3 sm:pt-0">
        <div className="relative w-4/5 sm:w-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/banner-menu.png"
            alt="Menu navigazione"
            className="w-full h-auto"
          />
          {/* Link trasparenti sovrapposti ai testi */}
          <div className="absolute inset-0 flex items-center">
            <div className="w-[4%]" />
            <Link href="/contatti" className="flex-1 h-full" aria-label="Contatti" />
            <Link href="/servizi" className="flex-1 h-full" aria-label="I Nostri Servizi" />
            <Link href="/chi-siamo" className="flex-1 h-full" aria-label="Chi Siamo" />
          </div>
        </div>
      </div>

      {/* Loghi ISO — sinistra assoluta (solo desktop) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/iso-loghi.png"
        alt="Certificazioni ISO"
        className="hidden sm:block absolute left-4 sm:bottom-36 z-10 sm:h-24 lg:h-28 w-auto"
      />

      {/* Testi */}
      <div className="relative z-10 mt-3 sm:mt-auto mb-3 sm:mb-36 w-full sm:w-fit sm:mx-auto px-4 sm:px-6">
        {/* Loghi ISO — assoluto a sinistra solo mobile */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/iso-loghi.png" alt="Certificazioni ISO" className="sm:hidden absolute left-4 h-14 w-auto" />
        {/* Titolo centrato */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-6xl lg:text-7xl font-bold text-white uppercase leading-none tracking-tight mb-1 sm:mb-2">
            Innovazione
            <br />
            e digitalizzazione
          </h1>
          <p
            className="w-full text-[7px] sm:text-lg font-semibold uppercase tracking-[0.1em] sm:tracking-[0.22em] text-center whitespace-nowrap"
            style={{ color: "#00d2ff" }}
          >
            Il tuo partner d&apos;eccellenza per strutture dentali
          </p>
        </div>
      </div>
    </section>
  );
}
