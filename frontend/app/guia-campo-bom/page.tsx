import Link from "next/link";

type Instruction = {
  id: number;
  title: string;
  steps: string;
  required_documents: string;
  city: string;
};

async function getInstructions(): Promise<Instruction[]> {
  try {
    const res = await fetch("http://127.0.0.1:8000/instructions?city=Campo Bom", { next: { revalidate: 0 } });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Erro ao buscar instruções", error);
    return [];
  }
}

export default async function GuiaCampoBomPage() {
  const instructions = await getInstructions();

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
            <Link href="/direitos" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Meus Direitos
            </Link>
            <Link href="/guia-campo-bom" className="text-sm font-semibold text-brand-600">
              Guia Campo Bom
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full p-8 flex-1">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Guia de Campo Bom</h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Instruções práticas, endereços e o passo a passo de como acessar serviços de saúde e benefícios focados na sua cidade.
        </p>

        {instructions.length === 0 ? (
          <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center min-h-[200px] text-center">
            <span className="text-slate-500 font-medium mb-2">Nenhuma instrução cadastrada ainda.</span>
            <span className="text-slate-400 text-sm">Acesse o painel administrativo para adicionar guias.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {instructions.map(inst => (
              <article key={inst.id} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{inst.title}</h2>

                <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    Documentos Necessários
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">{inst.required_documents}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Passo a Passo</h3>
                  <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
                    {inst.steps}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
