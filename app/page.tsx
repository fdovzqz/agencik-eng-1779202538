export default function Home() {
  return (
    /* Café Tierra hero — v1 */
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-crema via-crema to-terracota/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-terracota/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-verde-oliva/20 blur-3xl"
      />

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-20 text-center">
        <p className="text-sm uppercase tracking-widest text-cafe">
          Cafetería artesanal · CDMX
        </p>

        <h1 className="font-serif text-5xl font-bold leading-tight text-tierra md:text-7xl">
          Café de origen, hecho con calma
          <br className="hidden md:block" /> en el corazón de la ciudad.
        </h1>

        <p className="max-w-2xl text-lg text-tierra/80 md:text-xl">
          Granos seleccionados de Chiapas, Veracruz y Oaxaca. Tostado en casa,
          servido lento. Te esperamos en Roma Norte.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=cafeterias+roma+norte+cdmx"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center rounded-full bg-tierra px-8 py-4 text-base font-medium text-crema shadow-sm transition-colors duration-200 hover:bg-cafe focus:outline-none focus:ring-2 focus:ring-tierra/40 focus:ring-offset-2 focus:ring-offset-crema"
        >
          Visítanos en Roma Norte
        </a>
      </section>
    </main>
  );
}
