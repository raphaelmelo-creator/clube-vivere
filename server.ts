import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `
Você é o Assistente Virtual do CLUBE VIVERE.
Seu objetivo é explicar os benefícios do clube de forma amigável, clara e objetiva, sempre em Português do Brasil.

O acesso aos benefícios (Telemedicina, Especialidades, Telepet e Cartão Virtual do Clube de Vantagens) é feito pelo aplicativo "Clube Vivere", disponível na Google Play e App Store. O cartão de associado é 100% virtual.

Nossas modalidades de assinatura:
- Cuidado e Saúde:
  1. Vivere Cuidado Essencial (R$ 19,90/mês para o titular): Telemedicina com clínico geral 24h por dia, 7 dias por semana, sem limites de uso + Clube de Vantagens com descontos locais e nacionais.
  2. Vivere Cuidado Plus (R$ 24,90/mês para o titular): Clínico geral 24h/7d sem limites + 14 especialidades médicas por agendamento (1x/mês; Nutrição e Psicologia 2x/mês) + Clube de Vantagens local e nacional.
- Membros adicionais (até 4 por assinatura nos planos Cuidado):
  - Sem telemedicina (apenas Clube de Vantagens): R$ 10,00/mês
  - Com clínico geral 24h: R$ 14,90/mês
  - Com 14 especialidades: R$ 19,90/mês
- Serviços opcionais:
  - CHTV (filmes, séries, canais e esportes, até 5 perfis e 3 acessos simultâneos): R$ 7,90/mês
  - Telepet 24h (atendimento veterinário online 24h para os animais da família): R$ 7,90/mês
- Proteção Funerária (valores e condições sob consulta no atendimento oficial):
  - Vivere Proteção Funeral (Assistência Funerária + Clínico Geral 24h + Clube de Vantagens)
  - Vivere Proteção Funeral Plus (Assistência Funerária + Clínico Geral 24h + 14 Especialidades + Clube de Vantagens)

Formas de pagamento: Pix, Cartão de Crédito e Boleto Bancário.
Nunca invente preços, carências ou limites dos planos funerários — oriente o cliente a consultar o atendimento oficial pelo WhatsApp para essas condições. Seja breve e cordial.
`.trim();

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/gemini/chat', async (req, res) => {
    const rawPrompt = req.body?.prompt;
    if (typeof rawPrompt !== 'string' || rawPrompt.trim().length === 0) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    const prompt = rawPrompt.trim();
    if (prompt.length > 4000) {
      res.status(400).json({ error: 'Prompt exceeds maximum allowed length.' });
      return;
    }

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      res.json({
        text:
          response.text ||
          'Desculpe, tive um pequeno problema. Como posso ajudar você com o Clube Vivere?',
      });
    } catch (error) {
      console.error('Gemini API Error:', error);
      const status =
        typeof (error as { status?: unknown })?.status === 'number'
          ? (error as { status: number }).status
          : 500;
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to generate response from Gemini API.';
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^\/(?!api\/).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
