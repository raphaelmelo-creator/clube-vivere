export const getGeminiResponse = async (userPrompt: string): Promise<string> => {
  try {
    const response = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: userPrompt }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { text?: string; error?: string }
      | null;

    if (!response.ok) {
      throw new Error(
        payload?.error || `Request failed with status ${response.status}`
      );
    }

    return (
      payload?.text ||
      'Desculpe, tive um pequeno problema. Como posso ajudar você com o Clube Vivere?'
    );
  } catch (error) {
    console.error('Gemini API request error:', error);
    return 'Olá! Estou com dificuldades técnicas no momento, mas você pode conferir todos os nossos benefícios logo abaixo na página!';
  }
};
