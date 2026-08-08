function populares(app) {
    app.innerHTML = `
        <h1>Populares</h1>
        <p>Aqui serão exibidos os filmes e séries populares.</p>
    `;
}

export default {
    url: '#populares',
    label: 'Populares',
    pagina: populares
};