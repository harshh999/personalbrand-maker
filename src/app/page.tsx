import BrandEngine from '@/components/BrandEngine';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-slate-200 selection:bg-indigo-500/30">
      {/* Background Gradients */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-indigo-900/20 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 antialiased">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 shadow-xl shadow-indigo-500/20 flex items-center justify-center">
              <span className="text-white font-black text-sm">BE</span>
            </div>
            Brand Engine
          </h1>
          <p className="mt-2 text-sm text-slate-400">Synthesize your personal brand into high-signal artifacts.</p>
        </header>

        <BrandEngine />
      </div>
    </main>
  );
}
