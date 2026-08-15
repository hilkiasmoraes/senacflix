import {
    buscarSeriesPopulares,
    buscarSeriesPorNome,
    buscarGenerosSeries,
    buscarSeriesPorGenero
} from '../services/api.js';

import { abrirModalDetalhes } from '../modal/modalDetalhes.js';

function renderizarCardsSeries(listaSeries) {
    if (!listaSeries || listaSeries.length === 0) {
        return `
            <div class="bem-alert bem-alert--info" style="grid-column: 1 / -1; width: 100%;">
                <span class="bem-alert__icon">ℹ️</span>
                <div class="bem-alert__content">
                    <div class="bem-alert__title">Nenhuma série encontrada</div>
                    <div class="bem-alert__message">Tente pesquisar com outro termo ou selecionar outro gênero.</div>
                </div>
            </div>
        `;
    }

    return listaSeries.map((serie) => {
        const posterUrl = serie.poster_path
            ? `https://image.tmdb.org/t/p/w500${serie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=Sem+Imagem';
        const rating = serie.vote_average ? serie.vote_average.toFixed(1) : 'N/A';

        return `
            <div class="filme-card bem-animate-fade-in" data-id="${serie.id}" data-type="tv" style="cursor: pointer;">
                <img
                    src="${posterUrl}"
                    alt="${serie.name || 'Série'}"
                    class="filme-card__poster"
                >
                <div class="filme-card__info">
                    <h3>${serie.name || 'Sem título'}</h3>
                    <p>⭐ ${rating}</p>
                </div>
            </div>
        `;
    }).join('');
}

async function series(app) {
    // 1. Interface no DOM
    app.innerHTML = `
        <section class="catalogo">
            <h1 class="catalogo__title" style="font-size: 2.2rem; margin-bottom: 0.5rem;">Catálogo de Séries</h1>
            <p style="color: #cccccc; margin-bottom: 2rem;">Descubra séries incríveis, pesquise por títulos ou filtre por gênero.</p>

            <form id="form-busca-series" class="bem-form" style="margin-bottom: 2rem; background: #242424; padding: 1.5rem; border-radius: 8px;">
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end;">
                    <div class="bem-form__group" style="flex: 2; min-width: 250px;">
                        <label for="input-busca-series" class="bem-form__label" style="color: #ffffff;">Buscar por Nome</label>
                        <input
                            type="text"
                            id="input-busca-series"
                            class="bem-form__input"
                            placeholder="Digite o título da série (ex: Stranger Things, Friends...)"
                        />
                    </div>

                    <div class="bem-form__group" style="flex: 1; min-width: 200px;">
                        <label for="select-genero-series" class="bem-form__label" style="color: #ffffff;">Filtrar por Gênero</label>
                        <select id="select-genero-series" class="bem-form__select">
                            <option value="">Todos os Gêneros</option>
                        </select>
                    </div>

                    <div style="display: flex; gap: 0.5rem;">
                        <button type="submit" class="bem-btn bem-btn--primary">
                            <span class="bem-btn__icon">🔍</span>
                            <span class="bem-btn__text">Buscar</span>
                        </button>
                        <button type="button" id="btn-limpar-series" class="bem-btn bem-btn--secondary">
                            <span class="bem-btn__text">Limpar</span>
                        </button>
                    </div>
                </div>
            </form>

            <div id="grid-series-container">
                <h2 id="titulo-resultados-series" class="catalogo__title" style="font-size: 1.3rem;">Séries em Destaque</h2>
                <div id="grid-series" class="catalogo__grid">
                    <p style="color: #cccccc; grid-column: 1 / -1;">Carregando séries...</p>
                </div>
            </div>
        </section>
    `;

    const formBusca = document.getElementById('form-busca-series');
    const inputBusca = document.getElementById('input-busca-series');
    const selectGenero = document.getElementById('select-genero-series');
    const btnLimpar = document.getElementById('btn-limpar-series');
    const gridSeries = document.getElementById('grid-series');
    const tituloResultados = document.getElementById('titulo-resultados-series');

    // 2. Carregar Séries Populares e Gêneros
    try {
        const [dadosPopulares, dadosGeneros] = await Promise.all([
            buscarSeriesPopulares(),
            buscarGenerosSeries()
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
            gridSeries.innerHTML = renderizarCardsSeries(dadosPopulares.results);
        } else {
            gridSeries.innerHTML = renderizarCardsSeries([]);
        }
    } catch (error) {
        console.error('Erro ao carregar séries:', error);
        gridSeries.innerHTML = `
            <div class="bem-alert bem-alert--danger" style="grid-column: 1 / -1; width: 100%;">
                <span class="bem-alert__icon">⚠️</span>
                <div class="bem-alert__content">
                    <div class="bem-alert__title">Erro ao carregar séries</div>
                    <div class="bem-alert__message">Não foi possível conectar à API de séries.</div>
                </div>
            </div>
        `;
    }

    // Registrar clique para abrir Modal de Detalhes
    gridSeries.addEventListener('click', (event) => {
        const card = event.target.closest('.filme-card');
        if (card) {
            const id = card.getAttribute('data-id');
            if (id) {
                abrirModalDetalhes(id, 'tv');
            }
        }
    });

    // Eventos de Busca e Filtro
    formBusca.addEventListener('submit', async (event) => {
        event.preventDefault();
        const termo = inputBusca.value.trim();

        if (!termo) {
            if (selectGenero.value) {
                executarFiltro(selectGenero.value);
            } else {
                carregarIniciais();
            }
            return;
        }

        selectGenero.value = '';
        gridSeries.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Buscando séries...</p>';
        tituloResultados.textContent = `Resultados para "${termo}"`;

        const dados = await buscarSeriesPorNome(termo);
        if (dados && dados.results) {
            gridSeries.innerHTML = renderizarCardsSeries(dados.results);
        } else {
            gridSeries.innerHTML = renderizarCardsSeries([]);
        }
    });

    selectGenero.addEventListener('change', () => {
        const idGenero = selectGenero.value;
        const nomeGenero = selectGenero.options[selectGenero.selectedIndex].text;
        inputBusca.value = '';

        if (!idGenero) {
            carregarIniciais();
            return;
        }

        executarFiltro(idGenero, nomeGenero);
    });

    btnLimpar.addEventListener('click', () => {
        inputBusca.value = '';
        selectGenero.value = '';
        carregarIniciais();
    });

    async function executarFiltro(idGenero, nomeGenero = '') {
        gridSeries.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Filtrando séries...</p>';
        tituloResultados.textContent = nomeGenero ? `Gênero: ${nomeGenero}` : 'Séries Filtradas';

        const dados = await buscarSeriesPorGenero(idGenero);
        if (dados && dados.results) {
            gridSeries.innerHTML = renderizarCardsSeries(dados.results);
        } else {
            gridSeries.innerHTML = renderizarCardsSeries([]);
        }
    }

    async function carregarIniciais() {
        gridSeries.innerHTML = '<p style="color: #cccccc; grid-column: 1 / -1;">Carregando séries...</p>';
        tituloResultados.textContent = 'Séries em Destaque';

        const dados = await buscarSeriesPopulares();
        if (dados && dados.results) {
            gridSeries.innerHTML = renderizarCardsSeries(dados.results);
        } else {
            gridSeries.innerHTML = renderizarCardsSeries([]);
        }
    }
}

export default {
    url: '#series',
    label: 'Séries',
    pagina: series
};