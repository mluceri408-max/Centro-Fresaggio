export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center items-center overflow-hidden bg-[#000f1f]">
      {/* Background video */}
      <video
        src="/hero-bg.mov"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-7xl lg:text-8xl font-bold text-white uppercase leading-none tracking-tight mb-2">
          Innovazione
          <br />
          e digitalizzazione
        </h1>
        <p
          className="text-base sm:text-lg font-semibold uppercase tracking-widest mb-4"
          style={{ color: "#00d2ff" }}
        >
          Il tuo partner d&apos;eccellenza per strutture dentali
        </p>
        {/* Slogan */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/slogan.png"
          alt="Slogan GIS Centro Fresaggio"
          className="mx-auto mt-10 w-auto max-w-[220px] sm:max-w-[260px]"
        />
      </div>
    </section>
  );
}
