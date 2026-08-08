function sobre(app) {
    app.innerHTML = `
        <h1>Sobre o projeto</h1>
        <p>
            SENACFLIX é uma aplicação web acadêmica desenvolvida
            com HTML, CSS e JavaScript.
        </p>
    `;
}

export default {
    url: '#sobre',
    label: 'Sobre o projeto',
    pagina: sobre
};