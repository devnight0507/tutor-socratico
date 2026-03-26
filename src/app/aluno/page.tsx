"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Message {
  role: "ai" | "user";
  content: string;
}

const SUBJECTS = [
  { id: "matematica", name: "Matematica", icon: "🔢", color: "indigo" },
  { id: "ciencias", name: "Ciencias", icon: "🔬", color: "emerald" },
  { id: "historia", name: "Historia", icon: "📜", color: "amber" },
  { id: "portugues", name: "Portugues", icon: "📖", color: "purple" },
];

const SOCRATIC_CONVERSATIONS: Record<string, Message[]> = {
  matematica: [
    {
      role: "ai",
      content:
        "Ola! Hoje vamos trabalhar com equacoes do primeiro grau. Vou te guiar pelo raciocinio, sem dar a resposta direta. Vamos comecar?\n\nAqui esta o problema: Se 3x + 7 = 22, qual o valor de x?",
    },
  ],
  ciencias: [
    {
      role: "ai",
      content:
        "Ola! Vamos explorar o ciclo da agua juntos. Vou fazer perguntas para guiar seu raciocinio.\n\nPrimeira pergunta: Quando voce ferve agua numa panela e ve o vapor subindo, o que esta acontecendo com as moleculas de agua?",
    },
  ],
  historia: [
    {
      role: "ai",
      content:
        "Ola! Hoje vamos entender a Revolucao Industrial. Vou te guiar com perguntas.\n\nPense nisso: antes das fabricas, como a maioria das pessoas produzia roupas e ferramentas? E por que isso mudou?",
    },
  ],
  portugues: [
    {
      role: "ai",
      content:
        'Ola! Vamos trabalhar interpretacao de texto. Vou te ajudar a pensar criticamente sobre o que voce le.\n\nLeia esta frase: "A cidade dormia enquanto o rio continuava sua jornada." O autor diz que a cidade "dormia". Voce acha que a cidade realmente dormiu? O que ele quis dizer com isso?',
    },
  ],
};

// OpenAI API integration for real Socratic responses

export default function AlunoPage() {
  const [selectedSubject, setSelectedSubject] = useState("matematica");
  const [messages, setMessages] = useState<Message[]>(
    SOCRATIC_CONVERSATIONS.matematica
  );
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [stats, setStats] = useState({
    sessoes: 12,
    acertos: 78,
    sequencia: 5,
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setMessages(SOCRATIC_CONVERSATIONS[subjectId] || []);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role === "ai" ? "assistant" : "user",
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, subject: selectedSubject }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: data.message },
      ]);
      setStats((prev) => ({ ...prev, sessoes: prev.sessoes + 1 }));
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "Desculpe, tive um problema tecnico. Pode repetir sua resposta?" },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900/50 border-r border-slate-700/50 p-4 flex flex-col sticky top-0 h-screen overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-sm">
            🎓
          </div>
          <span className="font-semibold text-sm">Tutor Socratico</span>
        </Link>

        <div className="mb-6">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 px-2">
            Disciplinas
          </p>
          {SUBJECTS.map((subject) => (
            <button
              key={subject.id}
              onClick={() => handleSubjectChange(subject.id)}
              className={`w-full nav-link mb-1 text-sm ${
                selectedSubject === subject.id ? "active" : ""
              }`}
            >
              <span>{subject.icon}</span>
              <span>{subject.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <div className="card bg-slate-800/50 p-3">
            <p className="text-xs text-slate-500 mb-2">Seu Progresso</p>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Sessoes hoje</span>
              <span className="text-indigo-400 font-medium">{stats.sessoes}</span>
            </div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Taxa de acerto</span>
              <span className="text-emerald-400 font-medium">{stats.acertos}%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Sequencia</span>
              <span className="text-amber-400 font-medium">{stats.sequencia} dias 🔥</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-slate-700/50 flex items-center px-6 justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl">
              {SUBJECTS.find((s) => s.id === selectedSubject)?.icon}
            </span>
            <div>
              <h2 className="font-semibold text-sm">
                {SUBJECTS.find((s) => s.id === selectedSubject)?.name}
              </h2>
              <p className="text-xs text-slate-500">Metodo Socratico com IA</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge badge-success">Nivel: Intermediario</span>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages flex flex-col">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message-bubble ${
                msg.role === "ai" ? "message-ai" : "message-user"
              }`}
            >
              {msg.role === "ai" && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs">
                    🤖
                  </div>
                  <span className="text-xs text-indigo-400 font-medium">
                    Tutor IA
                  </span>
                </div>
              )}
              <p className="whitespace-pre-line">{msg.content}</p>
            </div>
          ))}
          {isTyping && (
            <div className="message-bubble message-ai">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs">
                  🤖
                </div>
                <span className="text-xs text-indigo-400 font-medium">
                  Tutor IA
                </span>
              </div>
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex gap-3 max-w-3xl mx-auto">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Digite sua resposta..."
              className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl text-sm font-medium transition-colors"
            >
              Enviar
            </button>
          </div>
          <p className="text-center text-xs text-slate-600 mt-2">
            O tutor faz perguntas para guiar seu raciocinio, nao da respostas diretas.
          </p>
        </div>
      </div>
    </div>
  );
}
