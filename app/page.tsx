import GenLayerSpinner from "@/components/GenLayerSpinner";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Dark Theme */}
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-6 bg-[#070707] text-white">
        <GenLayerSpinner size={64} />
        <p className="text-sm uppercase tracking-widest text-white/60">
          Dark · Carbon Void
        </p>

        <div className="mt-6 flex items-center gap-8">
          <GenLayerSpinner size={24} />
          <GenLayerSpinner size={32} />
          <GenLayerSpinner size={40} />
        </div>
      </section>

      {/* Light Theme */}
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-6 bg-[#F5F5F5] text-black">
        <GenLayerSpinner size={64} />
        <p className="text-sm uppercase tracking-widest text-black/60">
          Light · Ceramic Node
        </p>

        <div className="mt-6 flex items-center gap-8">
          <GenLayerSpinner size={24} />
          <GenLayerSpinner size={32} />
          <GenLayerSpinner size={40} />
        </div>
      </section>
    </main>
  );
}