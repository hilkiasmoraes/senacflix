import home from '../paginas/home.js';
//import servicos from '../paginas/servicos.js';
import filmes from '../paginas/filmes.js';
import series from '../paginas/series.js';
import populares from '../paginas/populares.js';
import sobre from '../paginas/sobre.js';
//import contato from '../paginas/contato.js';
//import telaCadastro from '../paginas/formCad.js';
//import criarPagina from '../paginas/personagens.js';
//    URL  cria a ancora ou link
//    LABEL  nome da ancora
//    PAGINA  é que chama a pagina
//    ACAO    é evento dentro da pagina

const roteador = [
    home,
//    servicos,
//    contato,
//    telaCadastro,
//    criarPagina
    filmes,
    series,
    populares,
    sobre
];

export default roteador;
