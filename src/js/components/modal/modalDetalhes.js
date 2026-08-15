import { buscarDetalhesFilme, buscarDetalhesSerie } from '../services/api.js';

/**
 * Abre o modal de detalhamento completo para um filme ou série por ID.
 * @param {number|string} id - ID do conteúdo no TMDB
 * @param {string} mediaType - Tipo de mídia ('movie' ou 'tv')
 */
async function abrirModalDetalhes(id, mediaType = 'movie') {
    // Remover modal anterior se existir
    fecharModalDetalhes();

    // Criar Overlay com Spinner de Carregamento Inicial
    const overlay = document.createElement('div');
    overlay.id = 'senacflix-modal-overlay';
    overlay.className = 'senacflix-modal-overlay';
    overlay.innerHTML = `
        <div class="senacflix-modal" style="padding: 40px; text-align: center;">
            <button class="senacflix-modal__close" id="btn-fechar-modal-temp">&times;</button>
            <p style="font-size: 1.2rem; color: #94a3b8;">Carregando detalhes completíssimos...</p>
        </div>
    `;

    document.body.appendChild(overlay);

    // Adicionar listener de fechar no botão temporário
    document.getElementById('btn-fechar-modal-temp')?.addEventListener('click', fecharModalDetalhes);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) fecharModalDetalhes();
    });

    try {
        let dados;
        if (mediaType === 'tv') {
            dados = await buscarDetalhesSerie(id);
        } else {
            dados = await buscarDetalhesFilme(id);
        }

        if (!dados) {
            throw new Error('Não foi possível carregar os detalhes do conteúdo.');
        }

        renderizarConteudoModal(overlay, dados, mediaType);
    } catch (error) {
        console.error('Erro ao carregar detalhes:', error);
        overlay.innerHTML = `
            <div class="senacflix-modal" style="padding: 30px; text-align: center;">
                <button class="senacflix-modal__close" onclick="document.getElementById('senacflix-modal-overlay')?.remove()">&times;</button>
                <h2 style="color: #ef4444; margin-bottom: 12px;">Erro ao carregar informações</h2>
                <p style="color: #94a3b8;">${error.message || 'Falha na comunicação com a API.'}</p>
            </div>
        `;
    }
}

/**
 * Renderiza o HTML final do modal com os dados retornados pela API.
 */
function renderizarConteudoModal(overlay, dados, mediaType) {
    const isMovie = mediaType === 'movie';

    const titulo = isMovie ? (dados.title || dados.original_title) : (dados.name || dados.original_name);
    const tituloOriginal = isMovie ? dados.original_title : dados.original_name;
    const dataLancamento = isMovie ? dados.release_date : dados.first_air_date;
    const ano = dataLancamento ? new Date(dataLancamento).getFullYear() : 'N/A';
    const rating = dados.vote_average ? dados.vote_average.toFixed(1) : 'N/A';
    const numVotos = dados.vote_count ? dados.vote_count.toLocaleString('pt-BR') : '0';

    const posterUrl = dados.poster_path
        ? `https://image.tmdb.org/t/p/w500${dados.poster_path}`
        : 'https://via.placeholder.com/500x750?text=Sem+Poster';

    const backdropUrl = dados.backdrop_path
        ? `https://image.tmdb.org/t/p/original${dados.backdrop_path}`
        : '';

    // Duração ou Temporadas
    let infoDuracao = '';
    if (isMovie) {
        infoDuracao = dados.runtime ? `⏱️ ${dados.runtime} minutos` : '';
    } else {
        const temp = dados.number_of_seasons ? `${dados.number_of_seasons} Temporada(s)` : '';
        const ep = dados.number_of_episodes ? `${dados.number_of_episodes} Episódios` : '';
        infoDuracao = `📺 ${[temp, ep].filter(Boolean).join(' • ')}`;
    }

    // Gêneros
    const chipsGeneros = dados.genres && dados.genres.length > 0
        ? dados.genres.map(g => `<span class="senacflix-modal__genre-chip">${g.name}</span>`).join('')
        : '<span class="senacflix-modal__genre-chip">Geral</span>';

    // Produção / Estúdios
    const produtoras = dados.production_companies && dados.production_companies.length > 0
        ? dados.production_companies.map(p => p.name).slice(0, 3).join(', ')
        : 'Informação indisponível';

    const modalHTML = `
        <div class="senacflix-modal">
            <button class="senacflix-modal__close" id="btn-fechar-modal" title="Fechar (Esc)">&times;</button>
            
            <div class="senacflix-modal__hero" style="background-image: url('${backdropUrl}');">
                <div class="senacflix-modal__hero-overlay"></div>
            </div>

            <div class="senacflix-modal__body">
                <img src="${posterUrl}" alt="${titulo}" class="senacflix-modal__poster" />

                <div class="senacflix-modal__details">
                    <h2 class="senacflix-modal__title">${titulo}</h2>
                    ${tituloOriginal && tituloOriginal !== titulo ? `<div class="senacflix-modal__tagline">Título original: ${tituloOriginal}</div>` : ''}
                    ${dados.tagline ? `<div class="senacflix-modal__tagline">"${dados.tagline}"</div>` : ''}

                    <div class="senacflix-modal__meta">
                        <span class="senacflix-modal__badge">⭐ ${rating} (${numVotos} avaliações)</span>
                        <span>📅 ${ano}</span>
                        ${infoDuracao ? `<span>${infoDuracao}</span>` : ''}
                        <span>Status: ${dados.status || 'N/A'}</span>
                    </div>

                    <div class="senacflix-modal__genres">
                        ${chipsGeneros}
                    </div>

                    <div class="senacflix-modal__overview-title">Sinopse</div>
                    <p class="senacflix-modal__overview">
                        ${dados.overview ? dados.overview : 'Nenhuma sinopse fornecida em português.'}
                    </p>

                    <div class="senacflix-modal__extra-grid">
                        <div class="senacflix-modal__extra-item">
                            <span class="senacflix-modal__extra-label">Tipo</span>
                            <span class="senacflix-modal__extra-value">${isMovie ? 'Filme' : 'Série de TV'}</span>
                        </div>
                        <div class="senacflix-modal__extra-item">
                            <span class="senacflix-modal__extra-label">Produtoras</span>
                            <span class="senacflix-modal__extra-value">${produtoras}</span>
                        </div>
                        ${dados.vote_count ? `
                            <div class="senacflix-modal__extra-item">
                                <span class="senacflix-modal__extra-label">Popularidade</span>
                                <span class="senacflix-modal__extra-value">${dados.popularity ? dados.popularity.toFixed(0) : 'N/A'} pts</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;

    overlay.innerHTML = modalHTML;

    // Registrar ouvintes de fechamento
    document.getElementById('btn-fechar-modal')?.addEventListener('click', fecharModalDetalhes);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) fecharModalDetalhes();
    });

    window.addEventListener('keydown', escListener);
}

function escListener(e) {
    if (e.key === 'Escape') {
        fecharModalDetalhes();
    }
}

/**
 * Fecha o modal de detalhamento da tela.
 */
function fecharModalDetalhes() {
    const overlay = document.getElementById('senacflix-modal-overlay');
    if (overlay) {
        overlay.remove();
    }
    window.removeEventListener('keydown', escListener);
}

export { abrirModalDetalhes, fecharModalDetalhes };
