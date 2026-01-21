const dadosIniciaisRaw = [
    { t: "Django Livre", a: "2012", p: "https://m.media-amazon.com/images/M/MV5BMjIyOTM1OTMxOF5BMl5BanBnXkFtZTcwNjIyNjA4OA@@._V1_SX300.jpg" },
    { t: "O Fantástico Sr. Raposo", a: "2009", p: "https://m.media-amazon.com/images/M/MV5BOGUwYTU4NGEtNDM4MS00NDRjLTkwOTctOTgzZTU2Njg5NjEwXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { t: "Bastardos Inglórios", a: "2009", p: "https://m.media-amazon.com/images/M/MV5BOTJiNDEzOWMtOTA2OC00ZTRjLTgxMDMtZGEzMGVlZWU4OGY0XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { t: "Ponyo", a: "2008", p: "https://m.media-amazon.com/images/M/MV5BOTc3YTA3MzMtN2ExNS00YTYzLWE3NGYtMGY3NGE5MzFlNzgxXkEyXkFqcGdeQXVyMTA0MTM5NjI2._V1_SX300.jpg" },
    { t: "A Viagem de Chihiro", a: "2001", p: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctZTExOC00N2Q2LTkxY2QtODk3ZmMxNTFhM2MzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { t: "Corra!", a: "2017", p: "https://m.media-amazon.com/images/M/MV5BMjAxMzEwNzExM15BMl5BanBnXkFtZTcwMzg5NzE0Nw@@._V1_SX300.jpg" },
    { t: "It: A Coisa", a: "2017", p: "https://m.media-amazon.com/images/M/MV5BZDVkZmI0YzAtNTRjYi00MjJjLThlNzItYzcyMjQyNWJhNzlhXkEyXkFqcGdeQXVyMTAwMzM3NDI3._V1_SX300.jpg" },
    { t: "Nós", a: "2019", p: "https://m.media-amazon.com/images/M/MV5BZTliNWJhM2YtNDc1MC00YTk1LWE2MGYtZmE4M2Y5ODRmMzY5XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg" },
    { t: "1917", a: "2019", p: "https://m.media-amazon.com/images/M/MV5BOTdmNTFjNDEtN2JlMi00YzNlLTkyMDAtMjQwN2Q3gzZTU2Njg5NjEwXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { t: "Midsommar", a: "2019", p: "https://m.media-amazon.com/images/M/MV5BMzQxNzQzOTQwM15BMl5BanBnXkFtZTgwMDQ2NTcwODM@._V1_SX300.jpg" },
    { t: "Homem-Aranha: No Aranhaverso", a: "2018", p: "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_SX300.jpg" },
    { t: "Viva: A Vida é uma Festa", a: "2017", p: "https://m.media-amazon.com/images/M/MV5BYjQ5NjM0OTMtOTUxMi00N2QyLWFmMTAtYzE4NWY0NWU0NWRiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { t: "Gente Grande", a: "2010", p: "https://m.media-amazon.com/images/M/MV5BMjA0Nzg1OTM2MF5BMl5BanBnXkFtZTcwNjIyNjc1Mw@@._V1_SX300.jpg" }
];

const filmesIniciais = dadosIniciaisRaw.map(f => ({
    titulo: f.t, ano: f.a, poster: f.p, favoritado: false
}));

let meusFilmesFavoritos = JSON.parse(localStorage.getItem('cinekaue_dados')) || filmesIniciais;
let filmeLixeira = null;
let timeoutUndo = null;

const salvarNoStorage = () => localStorage.setItem('cinekaue_dados', JSON.stringify(meusFilmesFavoritos));

const copiarTitulo = (titulo) => {
    navigator.clipboard.writeText(titulo)
        .then(() => alert(`Título "${titulo}" copiado!`))
        .catch(err => console.error(err));
};

const carregarFilmes = (apenasFavoritos = false, listaPersonalizada = null) => {
    const seletor = apenasFavoritos ? '.filmes-grid-favoritos' : '.filmes-grid';
    const container = document.querySelector(seletor);
    if (!container) return;
    
    container.innerHTML = "";
    let listaParaExibir = listaPersonalizada || (apenasFavoritos ? meusFilmesFavoritos.filter(f => f.favoritado) : meusFilmesFavoritos);

    if (listaParaExibir.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px;">Nenhum filme encontrado.</p>`;
        return;
    }

    listaParaExibir.forEach((filme) => {
        const indexReal = meusFilmesFavoritos.indexOf(filme);
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${filme.poster}" onerror="this.src='https://via.placeholder.com/300x450?text=Sem+Imagem'" alt="${filme.titulo}" onclick="copiarTitulo('${filme.titulo}')">
            <div class="card-info">
                <h3>${filme.titulo}</h3>
                <p>${filme.ano}</p>
                <div class="card-actions">
                    <button class="btn-estrela ${filme.favoritado ? 'favoritado' : ''}" onclick="alternarFavorito(${indexReal})">★</button>
                    <button class="btn-remover" onclick="removerFilme(${indexReal})">Excluir</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
};

window.filtrarMeusFilmes = () => {
    const naAbaFavoritos = document.getElementById('pagina-favoritos').style.display === 'block';
    const termo = document.getElementById(naAbaFavoritos ? 'input-filtro-favoritos' : 'input-filtro-local').value.toLowerCase();
    const filtrados = meusFilmesFavoritos.filter(f => {
        const match = f.titulo.toLowerCase().includes(termo);
        return naAbaFavoritos ? (match && f.favoritado) : match;
    });
    carregarFilmes(naAbaFavoritos, filtrados);
};

window.alternarFavorito = (index) => {
    meusFilmesFavoritos[index].favoritado = !meusFilmesFavoritos[index].favoritado;
    salvarNoStorage();
    carregarFilmes(document.getElementById('pagina-favoritos').style.display === 'block');
};

window.removerFilme = (index) => {
    filmeLixeira = { dados: meusFilmesFavoritos[index], posicaoOriginal: index };
    meusFilmesFavoritos.splice(index, 1);
    salvarNoStorage();
    carregarFilmes(document.getElementById('pagina-favoritos').style.display === 'block');
    mostrarNotificacaoUndo();
};

const mostrarNotificacaoUndo = () => {
    const notificacao = document.getElementById('notificacao-undo');
    notificacao.style.display = 'flex';
    if (timeoutUndo) clearTimeout(timeoutUndo);
    timeoutUndo = setTimeout(() => {
        notificacao.style.display = 'none';
        filmeLixeira = null;
    }, 6000);
};

document.getElementById('btn-undo').addEventListener('click', () => {
    if (filmeLixeira) {
        meusFilmesFavoritos.splice(filmeLixeira.posicaoOriginal, 0, filmeLixeira.dados);
        salvarNoStorage();
        carregarFilmes(document.getElementById('pagina-favoritos').style.display === 'block');
        document.getElementById('notificacao-undo').style.display = 'none';
        filmeLixeira = null;
    }
});

const trocarPagina = (pagina) => {
    const inicio = document.getElementById('pagina-inicio');
    const favoritos = document.getElementById('pagina-favoritos');
    if (pagina === 'favoritos') {
        inicio.style.display = 'none'; favoritos.style.display = 'block';
        document.getElementById('link-favoritos').classList.add('ativo');
        document.getElementById('link-inicio').classList.remove('ativo');
        carregarFilmes(true);
    } else {
        inicio.style.display = 'flex'; favoritos.style.display = 'none';
        document.getElementById('link-inicio').classList.add('ativo');
        document.getElementById('link-favoritos').classList.remove('ativo');
        carregarFilmes(false);
    }
};

document.getElementById('filme-form').addEventListener('submit', (e) => {
    e.preventDefault();
    meusFilmesFavoritos.unshift({
        titulo: document.getElementById('input-titulo').value,
        ano: document.getElementById('input-ano').value,
        poster: document.getElementById('input-poster').value,
        favoritado: false
    });
    salvarNoStorage(); carregarFilmes(false); e.target.reset();
});

const buscarFilmeNaWeb = async () => {
    const termo = document.getElementById('input-busca').value;
    if (!termo) return;
    document.getElementById('loading').style.display = "block";
    try {
        const res = await fetch(`https://www.omdbapi.com/?s=${termo}&apikey=8bbcaac8`);
        const dados = await res.json();
        if (dados.Response === "True") {
            const f = dados.Search[0];
            meusFilmesFavoritos.unshift({ titulo: f.Title, ano: f.Year, favoritado: false, poster: f.Poster !== "N/A" ? f.Poster : "" });
            salvarNoStorage(); trocarPagina('inicio'); document.getElementById('input-busca').value = "";
        } else {
            alert("Filme não encontrado!");
        }
    } catch (e) { console.error(e); }
    document.getElementById('loading').style.display = "none";
};

document.getElementById('link-inicio').addEventListener('click', () => trocarPagina('inicio'));
document.getElementById('link-favoritos').addEventListener('click', () => trocarPagina('favoritos'));
document.getElementById('btn-buscar').addEventListener('click', buscarFilmeNaWeb);

document.getElementById('btn-limpar-tudo').addEventListener('click', () => {
    if(confirm("Resetar para a lista original?")) {
        localStorage.clear();
        location.reload();
    }
});

document.getElementById('btn-esvaziar-lista').addEventListener('click', () => {
    if(confirm("Esvaziar toda a biblioteca?")) {
        meusFilmesFavoritos = [];
        salvarNoStorage();
        carregarFilmes(document.getElementById('pagina-favoritos').style.display === 'block');
    }
});

carregarFilmes(false);