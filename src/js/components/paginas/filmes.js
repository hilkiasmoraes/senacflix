import {
    buscarFilmesPopulares,
    buscarFilmesPorNome,
    buscarGenerosFilmes,
    buscarFilmesPorGenero
} from '../services/api.js';

import { abrirModalDetalhes } from '../modal/modalDetalhes.js';

function renderizarCardsFilmes(listaFilmes) {
    if (!listaFilmes || listaFilmes.length === 0) {
        return `
            <div class="bem-alert bem-alert--info" style="grid-column: 1 / -1; width: 100%;">
                <span class="bem-alert__icon">ℹ️</span>
                <div class="bem-alert__content">
                    <div class="bem-alert__title">Nenhum filme encontrado</div>
                    <div class="bem-alert__message">Tente buscar por outro termo ou selecionar outro gênero.</div>
                </div>
            </div>
        `;
    }

    return listaFilmes.map((filme) => {
        const posterUrl = filme.poster_path
            ? `https://image.tmdb.org/t/p/w500${filme.poster_path}`
            : 'https://via.placeholder.com/500x750?text=Sem+Imagem';
        const rating = filme.vote_average ? filme.vote_average.toFixed(1) : 'N/A';

        return `
            <div class="filme-card bem-animate-fade-in" data-id="${filme.id}" data-type="movie" style="cursor: pointer;">
                <img
                    src="${posterUrl}"
                    alt="${filme.title || 'Filme'}"
                    class="filme-card__poster"
                >
                <div class="filme-card__info">
                    <h3>${filme.title || 'Sem título'}</h3>
                    <p>⭐ ${rating}</p>
                </div>
            </div>
        `;
    }).join('');
}

async function filmes(app) {
    // 1. Desenhar a interface base no DOM
    app.innerHTML = `
        <section class="catalogo">
            <h1 class="catalogo__title" style="font-size: 2.2rem; margin-bottom: 0.5rem;">Catálogo de Filmes</h1>
            <p style="color: #cccccc; margin-bottom: 2rem;">Explore o catálogo, pesquise por títulos ou filtre por gênero.</p>

            <form id="form-busca-filmes" class="bem-form" style="margin-bottom: 2rem; background: #242424; padding: 1.5rem; border-radius: 8px;">
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end;">
                    <div class="bem-form__group" style="flex: 2; min-width: 250px;">
                        <label for="input-busca-filmes" class="bem-form__label" style="color: #ffffff;">Buscar por Nome</label>
                        <input
                            type="text"
                            id="input-busca-filmes"
                            class="bem-form__input"
                            placeholder="Digite o título do filme (ex: Batman, Matrix...)"
                        />
                    </div>

                    <div class="bem-form__group" style="flex: 1; min-width: 200px;">
                        <label for="select-genero-filmes" class="bem-form__label" style="color: #ffffff;">Filtrar por Gênero</label>
                        <select id="select-genero-filmes" class="bem-form__select">
                            <option value="">Todos os Gêneros</option>
                        </select>
                    </div>

                    <div style="display: flex; gap: 0.5rem;">
                        <button type="submit" class="bem-btn bem-btn--primary">
                            <span class="bem-btn__icon">🔍</span>
                            <span class="bem-btn__text">Buscar</span>
                        </button>
                        <button type="button" id="btn-limpar-filtro" class="bem-btn bem-btn--secondary">
                            <span class="bem-btn__text">Limpar</span>
                        </button>
                    </div>
                </div>
            </form>

            <div id="grid-filmes-container">
                <h2 id="titulo-resultados" class="catalogo__title" style="font-size: 1.3rem;">Filmes em Destaque</h2>
                <div id="grid-filmes" class="catalogo__grid">
                    <p style="color: #cccccc; grid-column: 1 / -1;">Carregando filmes...</p>
                </div>
            </div>
        </section>
    `;

    // Captação de referências dos elementos DOM
    const formBusca = document.getElementById('form-busca-filmes');
    const inputBusca = document.getElementById('input-busca-filmes');
    const selectGenero = document.getElementById('select-genero-filmes');
    const btnLimpar = document.getElementById('btn-limpar-filtro');
    const gridFilmes = document.getElementById('grid-filmes');
    const tituloResultados = document.getElementById('titulo-resultados');

    // 2. Carregar dados iniciais e opções de gênero
    try {
        const [dadosPopulares, dadosGeneros] = await Promise.all([
            buscarFilmesPopulares(),
            buscarGenerosFilmes()
        ]);

        if (dadosGeneros && dadosGeneros.genres) {
            dadosGeneros.genres.forEach((genero) => {
                const option = document.createElement('option');
                option.value = genero.id;
                option.textContent = genero.name;
                selectGenero.appendChild(option);
            });
        }

        if (dadosPopulares && dadosPopulares.results) {
            gridFilmes.innerHTML = renderizarCardsFilmes(dadosPopulares.results);
        } else {
            gridFilmes.innerHTML = renderizarCardsFilmes([]);
        }
    } catch (error) {
        console.error('Erro ao carregar dados da página de filmes:', error);
        gridFilmes.innerHTML = `
            <div class="bem-alert bem-alert--danger" style="grid-column: 1 / -1; width: 100%;">
                <span class="bem-alert__icon">⚠️</span>
                <div class="bem-alert__content">
                    <div class="bem-alert__title">Erro ao carregar filmes</div>
                    <div class="bem-alert__message">Não foi possível comunicar com a API. Tente novamente mais tarde.</div>
                </div>
            </div>
        `;
    }

    // Ouvinte para clique nos cards de filmes
    gridFilmes.addEventListener('click', (event) => {
        const card = event.target.closest('.filme-card');
        if (card) {
            const id = card.getAttribute('data-id');
            if (id) {
                abrirModalDetalhes(id, 'movie');
            }
        }
    });

    // 3. Registrar eventos de busca e filtro
    formBusca.addEventListener('submit', async (event) => {
        event.preventDefault();
        const termo = inputBusca.value.trim();

        if (!termo) {
            if (selectGenero.value) {
                executarFiltroGenero(selectGenero.value);
            } else {
                carregarIniciais();
            }
            return;
        }

        selectGenero.value = '';
        gridFilmes.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Buscando filmes...</p>';
        tituloResultados.textContent = `Resultados para "${termo}"`;

        const dados = await buscarFilmesPorNome(termo);
        if (dados && dados.results) {
            gridFilmes.innerHTML = renderizarCardsFilmes(dados.results);
        } else {
            gridFilmes.innerHTML = renderizarCardsFilmes([]);
        }
    });

    selectGenero.addEventListener('change', async () => {
        const idGenero = selectGenero.value;
        const nomeGenero = selectGenero.options[selectGenero.selectedIndex].text;
        inputBusca.value = '';

        if (!idGenero) {
            carregarIniciais();
            return;
        }

        executarFiltroGenero(idGenero, nomeGenero);
    });

    btnLimpar.addEventListener('click', () => {
        inputBusca.value = '';
        selectGenero.value = '';
        carregarIniciais();
    });

    async function executarFiltroGenero(idGenero, nomeGenero = '') {
        gridFilmes.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Filtrando filmes...</p>';
        tituloResultados.textContent = nomeGenero ? `Gênero: ${nomeGenero}` : 'Filmes Filtrados';

        const dados = await buscarFilmesPorGenero(idGenero);
        if (dados && dados.results) {
            gridFilmes.innerHTML = renderizarCardsFilmes(dados.results);
        } else {
            gridFilmes.innerHTML = renderizarCardsFilmes([]);
        }
    }

    async function carregarIniciais() {
        gridFilmes.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Carregando filmes...</p>';
        tituloResultados.textContent = 'Filmes em Destaque';

        const dados = await buscarFilmesPopulares();
        if (dados && dados.results) {
            gridFilmes.innerHTML = renderizarCardsFilmes(dados.results);
        } else {
            gridFilmes.innerHTML = renderizarCardsFilmes([]);
        }
    }
}

export default {
    url: '#filmes',
    label: 'Filmes',
    pagina: filmes
};