import { buscarEmAlta, buscarFilmesPopulares, buscarSeriesPopulares } from '../services/api.js';
import { abrirModalDetalhes } from '../modal/modalDetalhes.js';

function renderizarCardsPopulares(lista, tipoPadrao = 'movie') {
    if (!lista || lista.length === 0) {
        return `<p style="color: #cccccc; grid-column: 1 / -1;">Nenhum conteúdo popular encontrado.</p>`;
    }

    return lista.map((item, index) => {
        const mediaType = item.media_type || tipoPadrao;
        const titulo = item.title || item.name || 'Sem título';
        const posterUrl = item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : 'https://via.placeholder.com/500x750?text=Sem+Imagem';
        const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';

        return `
            <div class="filme-card bem-animate-fade-in" data-id="${item.id}" data-type="${mediaType}" style="position: relative; cursor: pointer;">
                <div style="
                    position: absolute;
                    top: 10px;
                    left: 10px;
                    background: rgba(229, 9, 20, 0.9);
                    color: #fff;
                    font-weight: 800;
                    font-size: 1rem;
                    padding: 4px 10px;
                    border-radius: 8px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.5);
                    z-index: 2;
                ">
                    #${index + 1}
                </div>

                <img
                    src="${posterUrl}"
                    alt="${titulo}"
                    class="filme-card__poster"
                >
                <div class="filme-card__info">
                    <h3>${titulo}</h3>
                    <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <p>⭐ ${rating}</p>
                        <span style="font-size: 0.75rem; text-transform: uppercase; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; color: #94a3b8;">
                            ${mediaType === 'movie' ? 'Filme' : 'Série'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function populares(app) {
    app.innerHTML = `
        <section class="catalogo">
            <h1 class="catalogo__title" style="font-size: 2.2rem; margin-bottom: 0.5rem;">Os Mais Populares do Momento</h1>
            <p style="color: #cccccc; margin-bottom: 2rem;">Confira o ranking dos conteúdos mais assistidos e aclamados pelo público.</p>

            <div style="display: flex; gap: 0.75rem; margin-bottom: 2rem; flex-wrap: wrap;">
                <button id="tab-em-alta" class="bem-btn bem-btn--primary">🔥 Em Alta (Misto)</button>
                <button id="tab-filmes" class="bem-btn bem-btn--outline">🎬 Filmes Populares</button>
                <button id="tab-series" class="bem-btn bem-btn--outline">📺 Séries Populares</button>
            </div>

            <div id="grid-populares" class="catalogo__grid">
                <p style="color: #cccccc; grid-column: 1 / -1;">Carregando ranking...</p>
            </div>
        </section>
    `;

    const gridPopulares = document.getElementById('grid-populares');
    const tabEmAlta = document.getElementById('tab-em-alta');
    const tabFilmes = document.getElementById('tab-filmes');
    const tabSeries = document.getElementById('tab-series');

    // Registrar modal de detalhes ao clicar
    gridPopulares.addEventListener('click', (e) => {
        const card = e.target.closest('.filme-card');
        if (card) {
            const id = card.getAttribute('data-id');
            const mediaType = card.getAttribute('data-type') || 'movie';
            if (id) {
                abrirModalDetalhes(id, mediaType);
            }
        }
    });

    async function carregarEmAlta() {
        destacarTab(tabEmAlta);
        gridPopulares.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Carregando em alta...</p>';
        const dados = await buscarEmAlta();
        if (dados && dados.results) {
            gridPopulares.innerHTML = renderizarCardsPopulares(dados.results);
        }
    }

    async function carregarFilmes() {
        destacarTab(tabFilmes);
        gridPopulares.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Carregando filmes populares...</p>';
        const dados = await buscarFilmesPopulares();
        if (dados && dados.results) {
            gridPopulares.innerHTML = renderizarCardsPopulares(dados.results, 'movie');
        }
    }

    async function carregarSeries() {
        destacarTab(tabSeries);
        gridPopulares.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Carregando séries populares...</p>';
        const dados = await buscarSeriesPopulares();
        if (dados && dados.results) {
            gridPopulares.innerHTML = renderizarCardsPopulares(dados.results, 'tv');
        }
    }

    function destacarTab(tabAtiva) {
        [tabEmAlta, tabFilmes, tabSeries].forEach(t => {
            t.className = 'bem-btn bem-btn--outline';
        });
        tabAtiva.className = 'bem-btn bem-btn--primary';
    }

    tabEmAlta.addEventListener('click', carregarEmAlta);
    tabFilmes.addEventListener('click', carregarFilmes);
    tabSeries.addEventListener('click', carregarSeries);

    // Inicial
    carregarEmAlta();
}

export default {
    url: '#populares',
    label: 'Populares',
    pagina: populares
};