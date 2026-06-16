import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
            <span className="font-semibold text-xl tracking-tight text-slate-900 dark:text-white">OsteoInforma</span>
          </div>
          <nav className="hidden sm:flex gap-6">
            <Link href="/direitos" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Meus Direitos
            </Link>
            <Link href="/guia-campo-bom" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Guia Campo Bom
            </Link>
            <Link href="/admin/login" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Área Restrita
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-20 px-6 bg-brand-50 dark:bg-slate-900/50">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Informação de qualidade para o seu <span className="text-brand-600">bem-estar e cidadania.</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              O OsteoInforma é o seu portal dedicado a reunir legislações, direitos e o passo a passo de procedimentos de saúde para pessoas ostomizadas, com foco em Campo Bom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
              <Link
                href="/direitos"
                className="inline-flex h-12 items-center justify-center px-8 rounded-full bg-brand-600 text-white font-medium hover:bg-brand-700 transition-all hover:scale-105 shadow-lg shadow-brand-500/25"
              >
                Conheça Seus Direitos
              </Link>
              <Link
                href="/guia-campo-bom"
                className="inline-flex h-12 items-center justify-center px-8 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Guia de Campo Bom
              </Link>
            </div>
          </div>
        </section>

        <section className="w-full py-20 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-accent-50 flex items-center justify-center text-accent-600 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Legislação Atualizada</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Acesse facilmente leis federais e estaduais que garantem isenções de impostos e outros benefícios sociais.
              </p>
            </div>

            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Foco Local</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Instruções passo a passo sobre onde ir e o que levar em Campo Bom para acessar serviços de saúde, como recebimento de bolsas.
              </p>
            </div>

            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Seguro e Transparente</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Uma plataforma confiável para disseminar informações vitais sem a necessidade de expor dados sensíveis do paciente.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-8 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 mt-auto">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} OsteoInforma. Projeto de Extensão Universitária - ADS UNINTER.
          </p>
        </div>
      </footer>
    </div>
  );
}
