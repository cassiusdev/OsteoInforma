"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Law = {
  id?: number;
  title: string;
  description: string;
  category: string;
  official_link: string;
};

type Instruction = {
  id?: number;
  title: string;
  steps: string;
  required_documents: string;
  city: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"laws" | "instructions">("laws");

  const [laws, setLaws] = useState<Law[]>([]);
  const [instructions, setInstructions] = useState<Instruction[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const [editingLaw, setEditingLaw] = useState<Law | null>(null);
  const [editingInstruction, setEditingInstruction] = useState<Instruction | null>(null);

  const [newLaw, setNewLaw] = useState<Law>({
    title: "",
    description: "",
    category: "Federal",
    official_link: "",
  });

  const [newInstruction, setNewInstruction] = useState<Instruction>({
    title: "",
    steps: "",
    required_documents: "",
    city: "Campo Bom",
  });

  useEffect(() => {
    const token = localStorage.getItem("ostomia_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const [lawsRes, instRes] = await Promise.all([
        fetch("http://localhost:8000/laws"),
        fetch("http://localhost:8000/instructions?city=Campo Bom")
      ]);
      if (lawsRes.ok) setLaws(await lawsRes.json());
      if (instRes.ok) setInstructions(await instRes.json());
    } catch (err) {
      console.error("Erro ao carregar dados", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ostomia_token");
    router.push("/admin/login");
  };

  // --- LEIS E DIREITOS ---

  const submitLaw = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    const token = localStorage.getItem("ostomia_token");
    const isEdit = !!editingLaw;
    const url = isEdit ? `http://localhost:8000/laws/${editingLaw.id}` : "http://localhost:8000/laws";
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit ? editingLaw : newLaw;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Erro ao salvar lei");

      setMessage({ text: `Lei ${isEdit ? 'atualizada' : 'cadastrada'} com sucesso!`, type: "success" });
      setNewLaw({ title: "", description: "", category: "Federal", official_link: "" });
      setEditingLaw(null);
      fetchData();
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteLaw = async (id: number) => {
    if (!confirm("Tem certeza que deseja remover esta lei?")) return;
    const token = localStorage.getItem("ostomia_token");
    try {
      const res = await fetch(`http://localhost:8000/laws/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao remover");
      setMessage({ text: "Lei removida com sucesso!", type: "success" });
      fetchData();
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
    }
  };

  // --- INSTRUÇÕES E GUIAS ---

  const submitInstruction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    const token = localStorage.getItem("ostomia_token");
    const isEdit = !!editingInstruction;
    const url = isEdit ? `http://localhost:8000/instructions/${editingInstruction.id}` : "http://localhost:8000/instructions";
    const method = isEdit ? "PUT" : "POST";
    const payload = isEdit ? editingInstruction : newInstruction;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Erro ao salvar instrução");

      setMessage({ text: `Instrução ${isEdit ? 'atualizada' : 'cadastrada'} com sucesso!`, type: "success" });
      setNewInstruction({ title: "", steps: "", required_documents: "", city: "Campo Bom" });
      setEditingInstruction(null);
      fetchData();
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteInstruction = async (id: number) => {
    if (!confirm("Tem certeza que deseja remover esta instrução?")) return;
    const token = localStorage.getItem("ostomia_token");
    try {
      const res = await fetch(`http://localhost:8000/instructions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao remover");
      setMessage({ text: "Instrução removida com sucesso!", type: "success" });
      fetchData();
    } catch (err: any) {
      setMessage({ text: err.message, type: "error" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 h-16 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Link href="/" className="font-bold text-xl text-brand-600">OsteoInforma Admin</Link>
        </div>
        <button onClick={handleLogout} className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors">
          Sair do Sistema
        </button>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto p-6 flex flex-col gap-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>

        <div className="flex border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => { setActiveTab("laws"); setEditingInstruction(null); setMessage(null); }}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${activeTab === "laws" ? "border-brand-600 text-brand-600" : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
          >
            Leis e Direitos
          </button>
          <button
            onClick={() => { setActiveTab("instructions"); setEditingLaw(null); setMessage(null); }}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${activeTab === "instructions" ? "border-brand-600 text-brand-600" : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
          >
            Guias de Campo Bom
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-lg font-medium text-sm flex items-center justify-between ${message.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"
            }`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="text-lg">&times;</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {activeTab === "laws" ? (editingLaw ? "Editar Lei" : "Nova Lei") : (editingInstruction ? "Editar Instrução" : "Nova Instrução")}
              </h2>
              {(editingLaw || editingInstruction) && (
                <button onClick={() => { setEditingLaw(null); setEditingInstruction(null); }} className="text-sm text-brand-600 hover:underline">
                  Cancelar Edição
                </button>
              )}
            </div>

            {activeTab === "laws" ? (
              <form onSubmit={submitLaw} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Título da Lei / Direito</label>
                  <input required value={editingLaw ? editingLaw.title : newLaw.title} onChange={e => editingLaw ? setEditingLaw({ ...editingLaw, title: e.target.value }) : setNewLaw({ ...newLaw, title: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Categoria</label>
                  <select value={editingLaw ? editingLaw.category : newLaw.category} onChange={e => editingLaw ? setEditingLaw({ ...editingLaw, category: e.target.value }) : setNewLaw({ ...newLaw, category: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent">
                    <option value="Federal">Federal</option>
                    <option value="Estadual">Estadual (RS)</option>
                    <option value="Municipal">Municipal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Link Oficial (Opcional)</label>
                  <input value={editingLaw ? editingLaw.official_link : newLaw.official_link} onChange={e => editingLaw ? setEditingLaw({ ...editingLaw, official_link: e.target.value }) : setNewLaw({ ...newLaw, official_link: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Descrição</label>
                  <textarea required value={editingLaw ? editingLaw.description : newLaw.description} onChange={e => editingLaw ? setEditingLaw({ ...editingLaw, description: e.target.value }) : setNewLaw({ ...newLaw, description: e.target.value })} className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent min-h-[120px]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="h-10 mt-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium transition-colors">
                  {editingLaw ? "Atualizar Direito" : "Salvar Direito"}
                </button>
              </form>
            ) : (
              <form onSubmit={submitInstruction} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Título do Procedimento</label>
                  <input required value={editingInstruction ? editingInstruction.title : newInstruction.title} onChange={e => editingInstruction ? setEditingInstruction({ ...editingInstruction, title: e.target.value }) : setNewInstruction({ ...newInstruction, title: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Documentos Necessários</label>
                  <input required value={editingInstruction ? editingInstruction.required_documents : newInstruction.required_documents} onChange={e => editingInstruction ? setEditingInstruction({ ...editingInstruction, required_documents: e.target.value }) : setNewInstruction({ ...newInstruction, required_documents: e.target.value })} className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Passo a Passo</label>
                  <textarea required value={editingInstruction ? editingInstruction.steps : newInstruction.steps} onChange={e => editingInstruction ? setEditingInstruction({ ...editingInstruction, steps: e.target.value }) : setNewInstruction({ ...newInstruction, steps: e.target.value })} className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent min-h-[120px]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="h-10 mt-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium transition-colors">
                  {editingInstruction ? "Atualizar Instrução" : "Salvar Instrução"}
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold px-1">Registros Atuais</h2>

            {activeTab === "laws" ? (
              laws.length === 0 ? (
                <p className="text-slate-500 italic p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200">Nenhum direito cadastrado.</p>
              ) : (
                laws.map(law => (
                  <div key={law.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{law.title}</h3>
                        <span className="text-xs font-medium px-2 py-1 mt-1 inline-block bg-slate-100 dark:bg-slate-800 rounded-md text-slate-600">{law.category}</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingLaw(law); window.scrollTo(0, 0); }} className="text-xs font-medium text-blue-600 hover:underline">Editar</button>
                        <button onClick={() => deleteLaw(law.id!)} className="text-xs font-medium text-red-600 hover:underline">Excluir</button>
                      </div>
                    </div>
                  </div>
                ))
              )
            ) : (
              instructions.length === 0 ? (
                <p className="text-slate-500 italic p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200">Nenhuma instrução cadastrada.</p>
              ) : (
                instructions.map(inst => (
                  <div key={inst.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-lg">{inst.title}</h3>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingInstruction(inst); window.scrollTo(0, 0); }} className="text-xs font-medium text-blue-600 hover:underline">Editar</button>
                        <button onClick={() => deleteInstruction(inst.id!)} className="text-xs font-medium text-red-600 hover:underline">Excluir</button>
                      </div>
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
