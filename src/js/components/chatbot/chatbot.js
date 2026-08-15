import { memoriaPermanente } from '../services/storageStrategy.js';
import { enviarMensagemOllama } from '../services/ollamaService.js';

const STORAGE_KEY = 'senacflix_chat_historico';

/**
 * Renderiza o widget do Chatbot e inicializa todos os ouvintes de eventos.
 */
function inicializarChatbot() {
    // Evita duplicação caso a função seja chamada mais de uma vez
    if (document.getElementById('chatbot-widget-container')) {
        return;
    }

    // Estrutura HTML do Widget
    const widgetHTML = `
        <div id="chatbot-widget-container" class="chatbot-widget">
            <!-- Janela do Chat -->
            <div id="chatbot-window" class="chatbot-window chatbot-hidden">
                <!-- Cabeçalho -->
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v2a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm-3 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-5.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1h-5z"/>
                            </svg>
                        </div>
                        <div class="chatbot-title-container">
                            <span class="chatbot-title">
                                Assistente Senacflix
                            </span>
                            <span class="chatbot-subtitle">Gemma4 IA • Q&A e Tradução</span>
                        </div>
                    </div>
                    <div class="chatbot-header-actions">
                        <button id="chatbot-btn-clear" class="chatbot-icon-btn" title="Limpar Histórico">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                        <button id="chatbot-btn-close" class="chatbot-icon-btn" title="Minimizar Chat">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Presets Rápidos -->
                <div class="chatbot-presets">
                    <button class="chatbot-preset-chip" data-prompt="Recomende 3 filmes populares de ação do Senacflix">🎥 Indicar Filmes</button>
                    <button class="chatbot-preset-chip" data-prompt="Traduza o seguinte texto para o inglês: 'Estou adorando assistir filmes online'">🌐 Traduzir Texto</button>
                    <button class="chatbot-preset-chip" data-prompt="O que é o Senacflix e como ele funciona?">❓ Sobre Senacflix</button>
                </div>

                <!-- Lista de Mensagens -->
                <div id="chatbot-messages" class="chatbot-messages"></div>

                <!-- Rodapé / Form de Envio -->
                <form id="chatbot-form" class="chatbot-footer">
                    <textarea id="chatbot-input" class="chatbot-input" placeholder="Digite sua pergunta ou texto para traduzir..." rows="1"></textarea>
                    <button type="submit" id="chatbot-send-btn" class="chatbot-send-btn" title="Enviar mensagem">
                        <svg viewBox="0 0 24 24">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                    </button>
                </form>
            </div>

            <!-- Botão Flutuante do Robô Pulsante -->
            <button id="chatbot-toggle-btn" class="chatbot-toggle-btn" title="Abrir Chatbot IA">
                <span class="chatbot-status-dot"></span>
                <svg viewBox="0 0 24 24">
                    <path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v2a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm-3 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-5.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1h-5z"/>
                </svg>
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetHTML);

    // Elementos da DOM
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatbotBtnClose = document.getElementById('chatbot-btn-close');
    const chatbotBtnClear = document.getElementById('chatbot-btn-clear');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');
    const presetChips = document.querySelectorAll('.chatbot-preset-chip');

    // Estado da Aplicação
    let historicoMensagens = carregarHistorico();

    // Renderizar histórico inicial
    renderizarMensagens();

    // Toggle de visibilidade da janela do chatbot
    chatbotToggleBtn.addEventListener('click', () => {
        const isHidden = chatbotWindow.classList.contains('chatbot-hidden');
        if (isHidden) {
            chatbotWindow.classList.remove('chatbot-hidden');
            chatbotInput.focus();
            rolarParaOFim();
        } else {
            chatbotWindow.classList.add('chatbot-hidden');
        }
    });

    chatbotBtnClose.addEventListener('click', () => {
        chatbotWindow.classList.add('chatbot-hidden');
    });

    // Limpar Histórico
    chatbotBtnClear.addEventListener('click', () => {
        if (confirm('Deseja realmente apagar o histórico de mensagens?')) {
            historicoMensagens = [];
            salvarHistorico(historicoMensagens);
            renderizarMensagens();
        }
    });

    // Submissão de Preset Chips
    presetChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            if (prompt) {
                chatbotInput.value = prompt;
                enviarMensagem(prompt);
            }
        });
    });

    // Auto-adjust de altura da textarea
    chatbotInput.addEventListener('input', () => {
        chatbotInput.style.height = 'auto';
        chatbotInput.style.height = Math.min(chatbotInput.scrollHeight, 90) + 'px';
    });

    // Enviar ao pressionar Enter (Shift + Enter pula linha)
    chatbotInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            chatbotForm.dispatchEvent(new Event('submit'));
        }
    });

    // Envio do formulário
    chatbotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const texto = chatbotInput.value.trim();
        if (!texto) return;

        chatbotInput.value = '';
        chatbotInput.style.height = 'auto';
        await enviarMensagem(texto);
    });

    /**
     * Envia a mensagem do usuário para a API Ollama e renderiza as respostas.
     */
    async function enviarMensagem(textoUsuario) {
        const horaAtual = obterHoraAtual();

        // Adiciona mensagem do usuário ao histórico
        const msgUsuario = { role: 'user', content: textoUsuario, time: horaAtual };
        historicoMensagens.push(msgUsuario);
        salvarHistorico(historicoMensagens);
        renderizarMensagens();

        // Desabilita input enquanto carrega
        chatbotInput.disabled = true;
        chatbotSendBtn.disabled = true;

        // Exibe indicador de carregamento
        exibirTypingIndicator();

        try {
            // Formata histórico no padrão exigido pelo Ollama [{ role, content }]
            const historicoPayload = historicoMensagens.map(msg => ({
                role: msg.role,
                content: msg.content
            }));

            const respostaIA = await enviarMensagemOllama(historicoPayload);

            removerTypingIndicator();

            // Adiciona resposta do assistente ao histórico
            const msgAssistente = {
                role: 'assistant',
                content: respostaIA,
                time: obterHoraAtual()
            };
            historicoMensagens.push(msgAssistente);
            salvarHistorico(historicoMensagens);
            renderizarMensagens();
        } catch (error) {
            removerTypingIndicator();
            console.error('Erro na resposta do Chatbot:', error);

            const msgErro = {
                role: 'assistant',
                isError: true,
                content: `⚠️ ${error.message || 'Ocorreu um erro ao obter resposta do modelo.'}`,
                time: obterHoraAtual()
            };
            historicoMensagens.push(msgErro);
            salvarHistorico(historicoMensagens);
            renderizarMensagens();
        } finally {
            chatbotInput.disabled = false;
            chatbotSendBtn.disabled = false;
            chatbotInput.focus();
        }
    }

    /**
     * Carrega histórico de mensagens do localStorage através do memoriaPermanente.
     */
    function carregarHistorico() {
        if (memoriaPermanente.existe(STORAGE_KEY)) {
            const dados = memoriaPermanente.buscarDadosLocal(STORAGE_KEY);
            return Array.isArray(dados) ? dados : [];
        }
        return [
            {
                role: 'assistant',
                content: 'Olá! Sou o assistente de IA do Senacflix (modelo Gemma4). Como posso te ajudar hoje com filmes, séries ou traduções?',
                time: obterHoraAtual()
            }
        ];
    }

    /**
     * Salva o histórico no localStorage utilizando memoriaPermanente.
     */
    function salvarHistorico(historico) {
        memoriaPermanente.salvarDadosLocal(STORAGE_KEY, historico);
    }

    /**
     * Renderiza as mensagens na lista da janela do chat.
     */
    function renderizarMensagens() {
        chatbotMessages.innerHTML = '';
        historicoMensagens.forEach(msg => {
            const divMsg = document.createElement('div');
            divMsg.className = `chatbot-msg chatbot-msg-${msg.role} ${msg.isError ? 'chatbot-msg-error' : ''}`;

            const bubble = document.createElement('div');
            bubble.className = 'chatbot-msg-bubble';
            bubble.textContent = msg.content;

            const timeSpan = document.createElement('span');
            timeSpan.className = 'chatbot-msg-time';
            timeSpan.textContent = msg.time || '';

            divMsg.appendChild(bubble);
            divMsg.appendChild(timeSpan);
            chatbotMessages.appendChild(divMsg);
        });
        rolarParaOFim();
    }

    /**
     * Exibe o efeito visual de "digitando..."
     */
    function exibirTypingIndicator() {
        removerTypingIndicator();
        const typingHTML = `
            <div id="chatbot-typing" class="chatbot-msg chatbot-msg-assistant">
                <div class="chatbot-typing-indicator">
                    <span class="chatbot-typing-dot"></span>
                    <span class="chatbot-typing-dot"></span>
                    <span class="chatbot-typing-dot"></span>
                </div>
            </div>
        `;
        chatbotMessages.insertAdjacentHTML('beforeend', typingHTML);
        rolarParaOFim();
    }

    /**
     * Remove o indicador visual de digitando.
     */
    function removerTypingIndicator() {
        const typingEl = document.getElementById('chatbot-typing');
        if (typingEl) typingEl.remove();
    }

    /**
     * Rola o container de mensagens suavemente para o final.
     */
    function rolarParaOFim() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    /**
     * Retorna a hora atual formatada (HH:MM).
     */
    function obterHoraAtual() {
        const agora = new Date();
        return agora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

export default inicializarChatbot;
