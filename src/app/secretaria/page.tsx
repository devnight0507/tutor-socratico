"use client";

import Link from "next/link";

const SCHOOL_STATS = {
  totalAlunos: 342,
  alunosAtivos: 287,
  totalProfessores: 18,
  mediaGeral: 68.5,
  sessoesSemana: 1847,
  tempoMedio: "23min",
};

const TEACHERS = [
  {
    name: "Prof. Maria Santos",
    subject: "Matematica",
    students: 45,
    avgProgress: 62,
    activeRate: 78,
  },
  {
    name: "Prof. Carlos Lima",
    subject: "Ciencias",
    students: 42,
    avgProgress: 71,
    activeRate: 85,
  },
  {
    name: "Prof. Ana Ferreira",
    subject: "Historia",
    students: 48,
    avgProgress: 74,
    activeRate: 82,
  },
  {
    name: "Prof. Roberto Alves",
    subject: "Portugues",
    students: 44,
    avgProgress: 69,
    activeRate: 80,
  },
  {
    name: "Prof. Julia Martins",
    subject: "Matematica",
    students: 40,
    avgProgress: 58,
    activeRate: 72,
  },
];

const GRADE_DATA = [
  { serie: "6o ano", alunos: 62, media: 59, engajamento: 71, alertas: 8 },
  { serie: "7o ano", alunos: 58, media: 64, engajamento: 76, alertas: 5 },
  { serie: "8o ano", alunos: 72, media: 70, engajamento: 82, alertas: 4 },
  { serie: "9o ano", alunos: 68, media: 74, engajamento: 88, alertas: 2 },
  { serie: "1o EM", alunos: 82, media: 72, engajamento: 79, alertas: 6 },
];

const SUBJECT_OVERVIEW = [
  { name: "Matematica", avgLevel: 61, sessions: 482, trend: "stable", hardestTopic: "Funcoes quadraticas" },
  { name: "Ciencias", avgLevel: 69, sessions: 395, trend: "up", hardestTopic: "Quimica organica" },
  { name: "Historia", avgLevel: 72, sessions: 310, trend: "up", hardestTopic: "Era Vargas" },
  { name: "Portugues", avgLevel: 67, sessions: 360, trend: "stable", hardestTopic: "Concordancia verbal" },
];

export default function SecretariaPage() {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900/50 border-r border-slate-700/50 p-4 flex flex-col sticky top-0 h-screen overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-sm">
            🎓
          </div>
          <span className="font-semibold text-sm">Tutor Socratico</span>
        </Link>

        <div className="mb-4">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 px-2">
            Secretaria Educacional
          </p>
          <div className="nav-link active mb-1 text-sm">
            <span>📊</span>
            <span>Visao Geral</span>
          </div>
          <div className="nav-link mb-1 text-sm">
            <span>👨‍🏫</span>
            <span>Professores</span>
          </div>
          <div className="nav-link mb-1 text-sm">
            <span>📚</span>
            <span>Turmas</span>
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
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Painel da Secretaria</h1>
            <p className="text-slate-400 text-sm">
              Visao geral da escola, professores e desempenho dos alunos
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="card text-center">
              <p className="text-2xl font-bold text-indigo-400">{SCHOOL_STATS.totalAlunos}</p>
              <p className="text-xs text-slate-400 mt-1">Total Alunos</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-emerald-400">{SCHOOL_STATS.alunosAtivos}</p>
              <p className="text-xs text-slate-400 mt-1">Ativos (7 dias)</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-purple-400">{SCHOOL_STATS.totalProfessores}</p>
              <p className="text-xs text-slate-400 mt-1">Professores</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-amber-400">{SCHOOL_STATS.mediaGeral}%</p>
              <p className="text-xs text-slate-400 mt-1">Media Geral</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-cyan-400">{SCHOOL_STATS.sessoesSemana}</p>
              <p className="text-xs text-slate-400 mt-1">Sessoes/Semana</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-rose-400">{SCHOOL_STATS.tempoMedio}</p>
              <p className="text-xs text-slate-400 mt-1">Tempo Medio</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* By Grade */}
            <div className="card">
              <h3 className="font-semibold mb-4">Desempenho por Serie</h3>
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-slate-500 uppercase tracking-wider">
                    <th className="text-left pb-3">Serie</th>
                    <th className="text-left pb-3">Alunos</th>
                    <th className="text-left pb-3">Media</th>
                    <th className="text-left pb-3">Engajamento</th>
                    <th className="text-left pb-3">Alertas</th>
                  </tr>
                </thead>
                <tbody>
                  {GRADE_DATA.map((g) => (
                    <tr key={g.serie} className="border-t border-slate-700/30">
                      <td className="py-2.5 text-sm">{g.serie}</td>
                      <td className="py-2.5 text-sm text-slate-400">{g.alunos}</td>
                      <td className="py-2.5">
                        <span
                          className={`text-sm font-medium ${
                            g.media >= 70
                              ? "text-emerald-400"
                              : g.media >= 60
                              ? "text-amber-400"
                              : "text-red-400"
                          }`}
                        >
                          {g.media}%
                        </span>
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="progress-bar w-16">
                            <div
                              className="progress-fill bg-indigo-500"
                              style={{ width: `${g.engajamento}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-400">{g.engajamento}%</span>
                        </div>
                      </td>
                      <td className="py-2.5">
                        {g.alertas > 0 ? (
                          <span className="badge badge-danger">{g.alertas}</span>
                        ) : (
                          <span className="text-xs text-slate-600">0</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* By Subject */}
            <div className="card">
              <h3 className="font-semibold mb-4">Visao por Disciplina</h3>
              {SUBJECT_OVERVIEW.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between py-3 border-b border-slate-700/30 last:border-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium">{s.name}</p>
                      <span
                        className={`text-xs ${
                          s.trend === "up" ? "text-emerald-400" : "text-slate-500"
                        }`}
                      >
                        {s.trend === "up" ? "↑" : "→"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {s.sessions} sessoes | Dificuldade: {s.hardestTopic}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="progress-bar w-24">
                      <div
                        className={`progress-fill ${
                          s.avgLevel >= 70 ? "bg-emerald-500" : s.avgLevel >= 60 ? "bg-amber-500" : "bg-red-500"
                        }`}
                        style={{ width: `${s.avgLevel}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-10 text-right">{s.avgLevel}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Teachers */}
          <div className="card">
            <h3 className="font-semibold mb-4">Desempenho dos Professores</h3>
            <table className="w-full">
              <thead>
                <tr className="text-xs text-slate-500 uppercase tracking-wider">
                  <th className="text-left pb-3">Professor</th>
                  <th className="text-left pb-3">Disciplina</th>
                  <th className="text-left pb-3">Alunos</th>
                  <th className="text-left pb-3">Media Progresso</th>
                  <th className="text-left pb-3">Taxa Engajamento</th>
                </tr>
              </thead>
              <tbody>
                {TEACHERS.map((t) => (
                  <tr key={t.name} className="border-t border-slate-700/30">
                    <td className="py-3 text-sm font-medium">{t.name}</td>
                    <td className="py-3 text-sm text-slate-400">{t.subject}</td>
                    <td className="py-3 text-sm text-slate-400">{t.students}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="progress-bar w-20">
                          <div
                            className={`progress-fill ${
                              t.avgProgress >= 70
                                ? "bg-emerald-500"
                                : t.avgProgress >= 60
                                ? "bg-amber-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${t.avgProgress}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400">{t.avgProgress}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span
                        className={`badge ${
                          t.activeRate >= 80
                            ? "badge-success"
                            : t.activeRate >= 70
                            ? "badge-warning"
                            : "badge-danger"
                        }`}
                      >
                        {t.activeRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
