"use client";

import Link from "next/link";
import { useState } from "react";

const STUDENTS = [
  {
    id: 1,
    name: "Ana Silva",
    serie: "8o ano",
    avatar: "AS",
    status: "online",
    lastActive: "Agora",
    progress: {
      matematica: { level: 72, trend: "up", sessions: 24, lastTopic: "Equacoes 1o grau" },
      ciencias: { level: 58, trend: "down", sessions: 12, lastTopic: "Ciclo da agua" },
      historia: { level: 85, trend: "up", sessions: 18, lastTopic: "Rev. Industrial" },
      portugues: { level: 63, trend: "stable", sessions: 15, lastTopic: "Figuras de linguagem" },
    },
    overallProgress: 70,
    weeklyActivity: [3, 5, 2, 4, 6, 3, 4],
    strengths: ["Algebra", "Historia Moderna"],
    difficulties: ["Quimica", "Interpretacao"],
  },
  {
    id: 2,
    name: "Bruno Costa",
    serie: "8o ano",
    avatar: "BC",
    status: "offline",
    lastActive: "2h atras",
    progress: {
      matematica: { level: 45, trend: "down", sessions: 8, lastTopic: "Fracoes" },
      ciencias: { level: 82, trend: "up", sessions: 22, lastTopic: "Ecossistemas" },
      historia: { level: 55, trend: "stable", sessions: 10, lastTopic: "Colonizacao" },
      portugues: { level: 71, trend: "up", sessions: 19, lastTopic: "Concordancia" },
    },
    overallProgress: 63,
    weeklyActivity: [1, 2, 0, 3, 1, 0, 2],
    strengths: ["Biologia", "Gramatica"],
    difficulties: ["Matematica", "Historia"],
  },
  {
    id: 3,
    name: "Carla Mendes",
    serie: "9o ano",
    avatar: "CM",
    status: "online",
    lastActive: "Agora",
    progress: {
      matematica: { level: 91, trend: "up", sessions: 32, lastTopic: "Funcoes" },
      ciencias: { level: 88, trend: "up", sessions: 28, lastTopic: "Tabela periodica" },
      historia: { level: 76, trend: "stable", sessions: 20, lastTopic: "Era Vargas" },
      portugues: { level: 82, trend: "up", sessions: 25, lastTopic: "Dissertacao" },
    },
    overallProgress: 84,
    weeklyActivity: [5, 6, 4, 7, 5, 6, 5],
    strengths: ["Matematica", "Ciencias"],
    difficulties: [],
  },
  {
    id: 4,
    name: "Daniel Rocha",
    serie: "7o ano",
    avatar: "DR",
    status: "offline",
    lastActive: "1 dia",
    progress: {
      matematica: { level: 38, trend: "down", sessions: 5, lastTopic: "Numeros inteiros" },
      ciencias: { level: 42, trend: "down", sessions: 6, lastTopic: "Sistema solar" },
      historia: { level: 50, trend: "stable", sessions: 8, lastTopic: "Grecia antiga" },
      portugues: { level: 55, trend: "up", sessions: 11, lastTopic: "Tipos de texto" },
    },
    overallProgress: 46,
    weeklyActivity: [1, 0, 1, 0, 0, 1, 0],
    strengths: ["Leitura"],
    difficulties: ["Matematica", "Ciencias", "Engajamento"],
  },
  {
    id: 5,
    name: "Elena Souza",
    serie: "9o ano",
    avatar: "ES",
    status: "online",
    lastActive: "Agora",
    progress: {
      matematica: { level: 67, trend: "up", sessions: 18, lastTopic: "Geometria" },
      ciencias: { level: 73, trend: "up", sessions: 20, lastTopic: "Genetica" },
      historia: { level: 69, trend: "stable", sessions: 16, lastTopic: "Guerra Fria" },
      portugues: { level: 78, trend: "up", sessions: 22, lastTopic: "Analise literaria" },
    },
    overallProgress: 72,
    weeklyActivity: [4, 3, 5, 4, 3, 4, 5],
    strengths: ["Portugues", "Biologia"],
    difficulties: ["Geometria"],
  },
];

function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up") return <span className="text-emerald-400 text-xs">↑</span>;
  if (trend === "down") return <span className="text-red-400 text-xs">↓</span>;
  return <span className="text-slate-500 text-xs">→</span>;
}

function ProgressLevel({ level }: { level: number }) {
  let color = "bg-emerald-500";
  if (level < 50) color = "bg-red-500";
  else if (level < 70) color = "bg-amber-500";

  return (
    <div className="flex items-center gap-2">
      <div className="progress-bar w-20">
        <div className={`progress-fill ${color}`} style={{ width: `${level}%` }} />
      </div>
      <span className="text-xs text-slate-400 w-8">{level}%</span>
    </div>
  );
}

function MiniChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-0.5 h-8">
      {data.map((v, i) => (
        <div
          key={i}
          className="w-2 bg-indigo-500/60 rounded-t"
          style={{ height: `${(v / max) * 100}%`, minHeight: v > 0 ? "3px" : "1px" }}
        />
      ))}
    </div>
  );
}

export default function ProfessorPage() {
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
  const student = STUDENTS.find((s) => s.id === selectedStudent);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900/50 border-r border-slate-700/50 p-4 flex flex-col sticky top-0 h-screen overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-sm">
            🎓
          </div>
          <span className="font-semibold text-sm">Tutor Socratico</span>
        </Link>

        <div className="mb-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 px-2">
            Painel do Professor
          </p>
          <div className="nav-link active mb-1 text-sm">
            <span>📊</span>
            <span>Meus Alunos</span>
          </div>
          <div className="nav-link mb-1 text-sm">
            <span>📈</span>
            <span>Relatorios</span>
          </div>
          <div className="nav-link mb-1 text-sm">
            <span>⚙️</span>
            <span>Configuracoes</span>
          </div>
        </div>

        <div className="mt-auto">
          <div className="card bg-slate-800/50 p-3">
            <p className="text-xs text-slate-500 mb-2">Resumo da Turma</p>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Alunos ativos</span>
              <span className="text-emerald-400 font-medium">3/5</span>
            </div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Media geral</span>
              <span className="text-indigo-400 font-medium">67%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Alertas</span>
              <span className="text-red-400 font-medium">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Meus Alunos</h1>
              <p className="text-slate-400 text-sm">
                Acompanhamento de evolucao e dificuldades
              </p>
            </div>
            <div className="flex gap-2">
              <span className="badge badge-success">3 online</span>
              <span className="badge badge-danger">2 precisam atencao</span>
            </div>
          </div>

          {/* Alert Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="card border-red-500/30 bg-red-500/5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-xs font-medium">
                  DR
                </div>
                <div>
                  <p className="text-sm font-medium">Daniel Rocha - Baixo engajamento</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Apenas 3 sessoes na ultima semana. Nivel caindo em matematica e ciencias.
                    Pode precisar de intervencao.
                  </p>
                </div>
              </div>
            </div>
            <div className="card border-amber-500/30 bg-amber-500/5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium">
                  BC
                </div>
                <div>
                  <p className="text-sm font-medium">Bruno Costa - Dificuldade em Matematica</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Nivel 45% em matematica com tendencia de queda. Parado em fracoes ha 2 semanas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Students Table */}
          <div className="card">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-slate-500 uppercase tracking-wider">
                  <th className="text-left pb-3">Aluno</th>
                  <th className="text-left pb-3">Matematica</th>
                  <th className="text-left pb-3">Ciencias</th>
                  <th className="text-left pb-3">Historia</th>
                  <th className="text-left pb-3">Portugues</th>
                  <th className="text-left pb-3">Atividade</th>
                  <th className="text-left pb-3">Geral</th>
                </tr>
              </thead>
              <tbody>
                {STUDENTS.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedStudent(s.id === selectedStudent ? null : s.id)}
                    className="border-t border-slate-700/30 cursor-pointer hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-medium">
                            {s.avatar}
                          </div>
                          <div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-800 ${
                              s.status === "online" ? "bg-emerald-400" : "bg-slate-500"
                            }`}
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.serie}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <ProgressLevel level={s.progress.matematica.level} />
                        <TrendIcon trend={s.progress.matematica.trend} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <ProgressLevel level={s.progress.ciencias.level} />
                        <TrendIcon trend={s.progress.ciencias.trend} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <ProgressLevel level={s.progress.historia.level} />
                        <TrendIcon trend={s.progress.historia.trend} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <ProgressLevel level={s.progress.portugues.level} />
                        <TrendIcon trend={s.progress.portugues.trend} />
                      </div>
                    </td>
                    <td className="py-3">
                      <MiniChart data={s.weeklyActivity} />
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-sm font-semibold ${
                          s.overallProgress >= 70
                            ? "text-emerald-400"
                            : s.overallProgress >= 50
                            ? "text-amber-400"
                            : "text-red-400"
                        }`}
                      >
                        {s.overallProgress}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Student Detail Panel */}
          {student && (
            <div className="card mt-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium">
                    {student.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold">{student.name}</h3>
                    <p className="text-xs text-slate-500">{student.serie} - Ultimo acesso: {student.lastActive}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-slate-500 hover:text-slate-300"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                {Object.entries(student.progress).map(([subject, data]) => (
                  <div key={subject} className="bg-slate-800/50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-slate-400 capitalize">{subject}</p>
                      <TrendIcon trend={data.trend} />
                    </div>
                    <p className="text-2xl font-bold mb-1">{data.level}%</p>
                    <p className="text-xs text-slate-500">{data.sessions} sessoes</p>
                    <p className="text-xs text-slate-500">Ultimo: {data.lastTopic}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-2">Pontos Fortes</p>
                  <div className="flex gap-2 flex-wrap">
                    {student.strengths.length > 0 ? (
                      student.strengths.map((s) => (
                        <span key={s} className="badge badge-success">{s}</span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-600">Dados insuficientes</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-2">Dificuldades</p>
                  <div className="flex gap-2 flex-wrap">
                    {student.difficulties.length > 0 ? (
                      student.difficulties.map((d) => (
                        <span key={d} className="badge badge-danger">{d}</span>
                      ))
                    ) : (
                      <span className="text-xs text-emerald-500">Nenhuma dificuldade identificada</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
