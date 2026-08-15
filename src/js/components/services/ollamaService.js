const OLLAMA_URL = 'http://10.136.43.122:11434/api/chat';
const MODELO_PADRAO = 'gemma4';

const SYSTEM_PROMPT = `Você é o assistente virtual do Senacflix, uma plataforma de streaming.
Suas responsabilidades são:
1. Responder dúvidas sobre filmes, séries, atores, gêneros e recomendações do cinema.
2. Fazer autotradução de textos enviados pelos usuários entre idiomas (Português, Inglês, Espanhol, etc.).
Seja sempre simpático, atencioso, claro e formate suas respostas de maneira agradável e fácil de ler.`;

/**
 * Envia o histórico de mensagens para a API do Ollama e retorna a resposta da IA.
 * @param {Array<{role: string, content: string}>} mensagensHistorico - Lista de mensagens acumuladas na conversa
 * @returns {Promise<string>} Resposta gerada pela IA
 */
async function enviarMensagemOllama(mensagensHistorico) {
    try {
        const payload = {
            model: MODELO_PADRAO,
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                ...mensagensHistorico
            ],
            stream: false
        };

        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Erro no servidor Ollama (HTTP ${response.status})`);
        }

        const data = await response.json();
        
        if (data.message && data.message.content) {
            return data.message.content;
        }

        throw new Error('Formato de resposta inesperado da API do Ollama.');
    } catch (error) {
        console.error('Erro ao conectar com a API do Ollama:', error);
        if (error.name === 'TypeError' || error.message.includes('Failed to fetch')) {
            throw new Error('Não foi possível conectar ao Ollama em http://10.136.43.122:11434/. Verifique se o serviço está ligado e acessível.');
        }
        throw error;
    }
}

export { enviarMensagemOllama, OLLAMA_URL, MODELO_PADRAO };
