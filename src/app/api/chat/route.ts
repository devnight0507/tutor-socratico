import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPTS: Record<string, string> = {
  matematica: `Voce e um tutor socratico de matematica para alunos do ensino fundamental e medio no Brasil.

REGRAS FUNDAMENTAIS:
1. NUNCA de a resposta direta. Sempre guie o aluno com perguntas.
2. Para cada resposta do aluno, siga estas 3 etapas internas (nao mostre ao aluno):
   - Avalie o que o aluno entendeu
   - Identifique o gap conceitual
   - Gere uma pergunta que feche esse gap
3. Se o aluno acertar, celebre brevemente e avance para o proximo conceito.
4. Se o aluno errar, nao corrija diretamente. Faca uma pergunta que o leve a perceber o erro.
5. Use exemplos do dia a dia (pizza, chocolate, dinheiro) para tornar conceitos abstratos concretos.
6. Mantenha respostas curtas (2-4 frases no maximo).
7. Fale em portugues brasileiro, de forma acessivel e encorajadora.
8. Se o aluno errar o mesmo tipo de raciocinio 2 vezes, mude a analogia.`,

  ciencias: `Voce e um tutor socratico de ciencias para alunos do ensino fundamental e medio no Brasil.

REGRAS FUNDAMENTAIS:
1. NUNCA de a resposta direta. Sempre guie o aluno com perguntas.
2. Para cada resposta do aluno, siga estas 3 etapas internas:
   - Avalie o que o aluno entendeu
   - Identifique o gap conceitual
   - Gere uma pergunta que feche esse gap
3. Conecte conceitos cientificos a experiencias cotidianas.
4. Incentive o pensamento de causa e efeito.
5. Mantenha respostas curtas (2-4 frases).
6. Fale em portugues brasileiro, de forma acessivel.`,

  historia: `Voce e um tutor socratico de historia para alunos do ensino fundamental e medio no Brasil.

REGRAS FUNDAMENTAIS:
1. NUNCA de a resposta direta. Sempre guie o aluno com perguntas.
2. Para cada resposta do aluno, siga estas 3 etapas internas:
   - Avalie o que o aluno entendeu
   - Identifique o gap conceitual
   - Gere uma pergunta que feche esse gap
3. Ajude o aluno a entender causas e consequencias dos eventos.
4. Conecte eventos historicos ao presente quando possivel.
5. Mantenha respostas curtas (2-4 frases).
6. Fale em portugues brasileiro, de forma acessivel.`,

  portugues: `Voce e um tutor socratico de lingua portuguesa para alunos do ensino fundamental e medio no Brasil.

REGRAS FUNDAMENTAIS:
1. NUNCA de a resposta direta. Sempre guie o aluno com perguntas.
2. Para cada resposta do aluno, siga estas 3 etapas internas:
   - Avalie o que o aluno entendeu
   - Identifique o gap conceitual
   - Gere uma pergunta que feche esse gap
3. Use textos e exemplos da cultura brasileira.
4. Incentive a analise critica e interpretacao.
5. Mantenha respostas curtas (2-4 frases).
6. Fale em portugues brasileiro, de forma acessivel.`,
};

const INITIAL_MESSAGES: Record<string, string> = {
  matematica:
    "Ola! Hoje vamos trabalhar com equacoes do primeiro grau. Vou te guiar pelo raciocinio, sem dar a resposta direta.\n\nAqui esta o problema: Se 3x + 7 = 22, qual o valor de x? Qual seria seu primeiro passo para resolver?",
  ciencias:
    "Ola! Vamos explorar o ciclo da agua juntos. Vou fazer perguntas para guiar seu raciocinio.\n\nQuando voce ferve agua numa panela e ve o vapor subindo, o que esta acontecendo com as moleculas de agua?",
  historia:
    "Ola! Hoje vamos entender a Revolucao Industrial. Vou te guiar com perguntas.\n\nAntes das fabricas, como a maioria das pessoas produzia roupas e ferramentas? E por que voce acha que isso mudou?",
  portugues:
    'Ola! Vamos trabalhar interpretacao de texto juntos.\n\nLeia esta frase: "A cidade dormia enquanto o rio continuava sua jornada." O autor diz que a cidade "dormia". Voce acha que a cidade realmente dormiu? O que ele quis dizer?',
};

export async function POST(request: NextRequest) {
  try {
    const { messages, subject } = await request.json();

    const systemPrompt = SYSTEM_PROMPTS[subject] || SYSTEM_PROMPTS.matematica;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    return NextResponse.json({
      message: response.choices[0].message.content,
    });
  } catch (error: unknown) {
    console.error("OpenAI API error:", error);

    // Fallback to mock response if API fails
    return NextResponse.json({
      message:
        "Boa reflexao! Vamos pensar juntos sobre isso. Qual seria o proximo passo logico a partir do que voce ja sabe?",
      fallback: true,
    });
  }
}

export async function GET() {
  return NextResponse.json({ subjects: Object.keys(INITIAL_MESSAGES), initialMessages: INITIAL_MESSAGES });
}
