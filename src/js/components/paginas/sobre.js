function sobre(app) {
    app.innerHTML = `
        <section class="bem-container" style="padding: 3rem 1rem;">
            <!-- Hero / Apresentação -->
            <div style="
                background: linear-gradient(135deg, #1e1e1e 0%, #0f172a 100%);
                border-radius: 16px;
                padding: 3rem 2rem;
                text-align: center;
                border: 1px solid rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
                margin-bottom: 3rem;
            ">
                <span style="
                    background: rgba(229, 9, 20, 0.2);
                    color: #ef4444;
                    padding: 6px 16px;
                    border-radius: 20px;
                    font-size: 0.85rem;
                    font-weight: 700;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                ">Projeto Acadêmico • SENAC</span>

                <h1 style="font-size: 2.8rem; margin: 1.5rem 0 0.8rem; color: #ffffff; font-weight: 800;">
                    Sobre o <span style="color: #e50914;">SENAC</span>FLIX
                </h1>
                
                <p style="font-size: 1.15rem; color: #94a3b8; max-width: 750px; margin: 0 auto 2rem; line-height: 1.6;">
                    Uma plataforma web moderna e interativa criada para explorar catálogos de filmes, séries e conteúdos em alta em tempo real, munida de um assistente de IA conversacional e tradução automática.
                </p>

                <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                    <a href="#inicio" class="bem-btn bem-btn--primary bem-btn--lg">🚀 Explorar Início</a>
                    <a href="#filmes" class="bem-btn bem-btn--outline bem-btn--lg">🎬 Ver Filmes</a>
                </div>
            </div>

            <!-- Recursos & Arquitetura -->
            <h2 style="font-size: 1.8rem; color: #ffffff; margin-bottom: 1.5rem; text-align: center;">
                Tecnologias & Arquitetura do Sistema
            </h2>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                <div class="bem-card" style="background: #1e293b; border-radius: 12px; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-size: 2.5rem; margin-bottom: 1rem;">🎬</div>
                    <h3 style="color: #ffffff; font-size: 1.2rem; margin-bottom: 0.5rem;">TMDB API Integration</h3>
                    <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.5;">
                        Consumo assíncrono da API do The Movie Database (TMDB) para trazer pôsteres em alta definição, sinopses, notas, gêneros e detalhes completos de filmes e séries.
                    </p>
                </div>

                <div class="bem-card" style="background: #1e293b; border-radius: 12px; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-size: 2.5rem; margin-bottom: 1rem;">🤖</div>
                    <h3 style="color: #ffffff; font-size: 1.2rem; margin-bottom: 0.5rem;">Chatbot IA (Ollama / Gemma4)</h3>
                    <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.5;">
                        Assistente virtual flutuante em formato de robô pulsante, integrado ao modelo de IA Gemma4 rodando localmente, preparado para responder dúvidas e realizar tradução de textos.
                    </p>
                </div>

                <div class="bem-card" style="background: #1e293b; border-radius: 12px; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-size: 2.5rem; margin-bottom: 1rem;">💾</div>
                    <h3 style="color: #ffffff; font-size: 1.2rem; margin-bottom: 0.5rem;">Estratégia de Persistência</h3>
                    <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.5;">
                        Uso do padrão <code style="color: #ef4444;">memoriaPermanente</code> via <code style="color: #ef4444;">LocalStorage</code> para garantir a preservação do histórico de conversa e configurações do usuário sem perdas após F5.
                    </p>
                </div>

                <div class="bem-card" style="background: #1e293b; border-radius: 12px; padding: 1.5rem; border: 1px solid rgba(255,255,255,0.08);">
                    <div style="font-size: 2.5rem; margin-bottom: 1rem;">⚡</div>
                    <h3 style="color: #ffffff; font-size: 1.2rem; margin-bottom: 0.5rem;">SPA Vanilla JS & Microframework</h3>
                    <p style="color: #94a3b8; font-size: 0.95rem; line-height: 1.5;">
                        Desenvolvimento em JavaScript moderno ES Modules puro com rotas dinâmicas, sem dependências pesadas, utilizando estilização modular inspirada na metodologia BEM.
                    </p>
                </div>
            </div>

            <!-- Rodapé Informativo -->
            <div style="text-align: center; color: #64748b; font-size: 0.9rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.08);">
                Desenvolvido como projeto de aprendizado para o SENAC • 2026
            </div>
        </section>
    `;
}

export default {
    url: '#sobre',
    label: 'Sobre o projeto',
    pagina: sobre
};