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
        console.error('Erro ao buscar filmes:', error);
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
        console.error('Erro ao buscar séries:', error);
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

export { buscarFilmesPopulares, buscarSeriesPopulares, buscarEmAlta };