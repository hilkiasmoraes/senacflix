function filmes(app) {
    app.innerHTML = `
        <h1>Filmes</h1>
        <p>Aqui serão exibidos os filmes disponíveis no SENACFLIX.</p>
    `;
}

export default {
    url: '#filmes',
    label: 'Filmes',
    pagina: filmes
};