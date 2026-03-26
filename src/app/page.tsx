"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500 flex items-center justify-center text-2xl">
            🎓
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Tutor Socratico
          </h1>
        </div>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Plataforma educacional com IA que guia o aluno pelo raciocinio,
          conectando estudantes, professores e gestao escolar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <Link href="/aluno" className="group">
          <div className="card hover:border-indigo-500/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-indigo-500/10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
              📚
            </div>
            <h2 className="text-xl font-semibold mb-2">Aluno</h2>
            <p className="text-slate-400 text-sm">
              Aprenda com o tutor IA que guia seu raciocinio com perguntas socraticas
            </p>
            <div className="mt-4 text-indigo-400 text-sm font-medium">
              Entrar como Aluno →
            </div>
          </div>
        </Link>

        <Link href="/professor" className="group">
          <div className="card hover:border-emerald-500/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
              👨‍🏫
            </div>
            <h2 className="text-xl font-semibold mb-2">Professor</h2>
            <p className="text-slate-400 text-sm">
              Acompanhe a evolucao dos alunos e identifique dificuldades
            </p>
            <div className="mt-4 text-emerald-400 text-sm font-medium">
              Entrar como Professor →
            </div>
          </div>
        </Link>

        <Link href="/secretaria" className="group">
          <div className="card hover:border-amber-500/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-amber-500/10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center text-3xl mx-auto mb-4">
              🏫
            </div>
            <h2 className="text-xl font-semibold mb-2">Secretaria</h2>
            <p className="text-slate-400 text-sm">
              Visao geral da escola: alunos, professores e desempenho
            </p>
            <div className="mt-4 text-amber-400 text-sm font-medium">
              Entrar como Secretaria →
            </div>
          </div>
        </Link>
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-500 text-xs">
          Prototipo - Tutor Socratico com IA
        </p>
      </div>
    </div>
  );
}
