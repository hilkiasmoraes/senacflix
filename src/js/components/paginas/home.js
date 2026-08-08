import { buscarFilmesPopulares } from '../services/api.js';
import { buscarSeriesPopulares } from '../services/api.js';
import { buscarEmAlta } from '../services/api.js';

async function home(app) {

    // FILMES POPULARES
    const filmes = await buscarFilmesPopulares();

    const filmesPopulares = filmes.results.slice(0, 5);

    const cardsFilmes = filmesPopulares.map((filme) => {
        return `
            <div class="filme-card">
                <img
                    src="https://image.tmdb.org/t/p/w500${filme.poster_path}"
                    alt="${filme.title}"
                    class="filme-card__poster"
                >

                <div class="filme-card__info">
                    <h3>${filme.title}</h3>
                    <p>⭐ ${filme.vote_average.toFixed(1)}</p>
                </div>
            </div>
        `;
    }).join('');


    // SÉRIES POPULARES
    const series = await buscarSeriesPopulares();

    const seriesPopulares = series.results.slice(0, 5);

    const cardsSeries = seriesPopulares.map((serie) => {
        return `
            <div class="filme-card">
                <img
                    src="https://image.tmdb.org/t/p/w500${serie.poster_path}"
                    alt="${serie.name}"
                    class="filme-card__poster"
                >

                <div class="filme-card__info">
                    <h3>${serie.name}</h3>
                    <p>⭐ ${serie.vote_average.toFixed(1)}</p>
                </div>
            </div>
        `;
    }).join('');


    // EM ALTA
    const emAlta = await buscarEmAlta();

    const conteudosEmAlta = emAlta.results.slice(0, 5);

    // DESTAQUE DO BANNER
    const destaque = emAlta.results[0];

    let tituloDestaque;

    if (destaque.media_type === 'movie') {
        tituloDestaque = destaque.title;
    } else {
        tituloDestaque = destaque.name;
    }

    const imagemDestaque = `https://image.tmdb.org/t/p/original${destaque.backdrop_path}`;

    const cardsEmAlta = conteudosEmAlta.map((conteudo) => {

        let titulo;

        if (conteudo.media_type === 'movie') {
            titulo = conteudo.title;
        } else {
            titulo = conteudo.name;
        }

        return `
            <div class="filme-card">
                <img
                    src="https://image.tmdb.org/t/p/w500${conteudo.poster_path}"
                    alt="${titulo}"
                    class="filme-card__poster"
                >

                <div class="filme-card__info">
                    <h3>${titulo}</h3>
                    <p>⭐ ${conteudo.vote_average.toFixed(1)}</p>
                </div>
            </div>
        `;
    }).join('');


    // CONTEÚDO DA HOME
    app.innerHTML = `
        <section class="home">

            <div
                class="hero"
                style="background-image:
                    linear-gradient(
                        to right,
                        rgba(0, 0, 0, 0.95),
                        rgba(0, 0, 0, 0.35)
                    ),
                    url('${imagemDestaque}');
                "
            >
                <div class="hero__overlay"></div>

                <div class="hero__content">
                    <span class="hero__tag">DESTAQUE SENACFLIX</span>

                    <h1 class="hero__title">
                        ${tituloDestaque}
                    </h1>

                    <p class="hero__description">
                        ${destaque.overview}
                    </p>

                    <p class="hero__rating">
                        ⭐ ${destaque.vote_average.toFixed(1)}
                    </p>

                    <button class="hero__button">
                        Mais informações
                    </button>
                </div>
            </div>

            <section class="catalogo">
                <h2 class="catalogo__title">Em alta</h2>

                <div class="catalogo__grid">
                    ${cardsEmAlta}
                </div>
            </section>

            <section class="catalogo">
                <h2 class="catalogo__title">Filmes populares</h2>

                <div class="catalogo__grid">
                    ${cardsFilmes}
                </div>
            </section>

            <section class="catalogo">
                <h2 class="catalogo__title">Séries populares</h2>

                <div class="catalogo__grid">
                    ${cardsSeries}
                </div>
            </section>

        </section>
    `;
}

export default {
    url: '#inicio',
    label: 'Início',
    pagina: home
};