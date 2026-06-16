import Link from "next/link";

type Law = {
  id: number;
  title: string;
  description: string;
  category: string;
  official_link: string;
};

async function getLaws(): Promise<Law[]> {
  try {
    const res = await fetch("http://127.0.0.1:8000/laws", { next: { revalidate: 0 } });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Erro ao buscar leis", error);
    return [];
  }
}

export default async function DireitosPage() {
  const laws = await getLaws();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
            <span className="font-semibold text-xl tracking-tight text-slate-900 dark:text-white">OsteoInforma</span>
          </Link>
          <nav className="hidden sm:flex gap-6">
            <Link href="/direitos" className="text-sm font-semibold text-brand-600">
              Meus Direitos
            </Link>
            <Link href="/guia-campo-bom" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Guia Campo Bom
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full p-8 flex-1">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Meus Direitos</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Conheça as legislações vigentes que garantem os seus direitos e isenções.
        </p>

        {laws.length === 0 ? (
          <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center min-h-[200px] text-center">
            <span className="text-slate-500 font-medium mb-2">Nenhum direito cadastrado ainda.</span>
            <span className="text-slate-400 text-sm">Acesse o painel administrativo para adicionar as leis.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {laws.map(law => (
              <article key={law.id} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{law.title}</h2>
                  <span className="px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium rounded-full w-fit">
                    Esfera {law.category}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed whitespace-pre-wrap">
                  {law.description}
                </p>
                {law.official_link && (
                  <a
                    href={law.official_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
                  >
                    Ler lei na íntegra
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
