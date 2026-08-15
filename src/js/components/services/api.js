const TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NTUyYTY3M2RhMDQwMmNiZGUyMTg1ZTFhNzMxOWYxNiIsIm5iZiI6MTc4NTU5NDMwOC4xMjIsInN1YiI6IjZhNmUwMWM0YjhiZmVkYmY4MzU0M2FkMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.8GLZdQQswio_1DNExbsPKDAPCQ__ugkTvDzRZ4Dfv3A';

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${TOKEN}`
    }
};

async function buscarFilmesPopulares() {
    try {
        const response = await fetch(
            'https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=1',
            options
        );
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar filmes populares:', error);
    }
}

async function buscarSeriesPopulares() {
    try {
        const response = await fetch(
            'https://api.themoviedb.org/3/tv/popular?language=pt-BR&page=1',
            options
        );
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar séries populares:', error);
    }
}

async function buscarEmAlta() {
    try {
        const response = await fetch(
            'https://api.themoviedb.org/3/trending/all/week?language=pt-BR',
            options
        );
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar conteúdos em alta:', error);
    }
}

async function buscarFilmesPorNome(termo) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/search/movie?language=pt-BR&query=${encodeURIComponent(termo)}&page=1`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar filmes por nome:', error);
    }
}

async function buscarGenerosFilmes() {
    try {
        const response = await fetch(
            'https://api.themoviedb.org/3/genre/movie/list?language=pt-BR',
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar gêneros de filmes:', error);
    }
}

async function buscarFilmesPorGenero(idGenero) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?language=pt-BR&with_genres=${idGenero}&page=1`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar filmes por gênero:', error);
    }
}

async function buscarSeriesPorNome(termo) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/search/tv?language=pt-BR&query=${encodeURIComponent(termo)}&page=1`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar séries por nome:', error);
    }
}

async function buscarGenerosSeries() {
    try {
        const response = await fetch(
            'https://api.themoviedb.org/3/genre/tv/list?language=pt-BR',
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar gêneros de séries:', error);
    }
}

async function buscarSeriesPorGenero(idGenero) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/discover/tv?language=pt-BR&with_genres=${idGenero}&page=1`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar séries por gênero:', error);
    }
}

async function buscarDetalhesFilme(idFilme) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${idFilme}?language=pt-BR`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar detalhes do filme:', error);
    }
}

async function buscarDetalhesSerie(idSerie) {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/tv/${idSerie}?language=pt-BR`,
            options
        );
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const dados = await response.json();
        return dados;
    } catch (error) {
        console.error('Erro ao buscar detalhes da série:', error);
    }
}

export {
    buscarFilmesPopulares,
    buscarSeriesPopulares,
    buscarEmAlta,
    buscarFilmesPorNome,
    buscarGenerosFilmes,
    buscarFilmesPorGenero,
    buscarSeriesPorNome,
    buscarGenerosSeries,
    buscarSeriesPorGenero,
    buscarDetalhesFilme,
    buscarDetalhesSerie
};