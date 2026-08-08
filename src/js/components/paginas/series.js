function series(app) {
    app.innerHTML = `
        <h1>Séries</h1>
        <p>Aqui serão exibidas as séries disponíveis no SENACFLIX.</p>
    `;
}

export default {
    url: '#series',
    label: 'Séries',
    pagina: series
};