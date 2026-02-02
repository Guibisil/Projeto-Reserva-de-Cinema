const tab = document.getElementById('tab');
const logado = document.getElementById('logado');

let se_hoje, se_aman;

function carregar() {    
    banco();
    est_log();
}

function banco() {   

    fetch("js/banco.json").then((resposta) => {
        resposta.json().then((dados) => {
            se_hoje = dados.hoje;
            se_aman = dados.amanha;

            lista(0);            
        })               
    })
}

function lista(e) {
    tab.innerHTML = "";

    let temp;

    if (e == 0) {
        temp = se_hoje;
    } else if (e == 1) {
        temp = se_aman
    }

    temp.map((name) => {

        tab.innerHTML += `<section class="col-lg-6 mb-3 py-3" style="border-bottom: 1px solid lightgray;">

                            <div class="row align-items-center">
                                <div class="col-sm-3 text-center">
                                    <img src="imagens/posters/${name.imagem}.jfif" class="rounded" style="height: 150px; widght: auto;">
                                </div>
                                
                                <div class="text-white col-sm-4">
                                    <h5>${name.nome}</h5>
                                    <p id="gen-${name.id}"></p>
                                </div>

                                <div class="col-sm-5 text-start py-2" id="btn-${name.id}"></div>
                            </div></section>`;
        
        genero(name);
        btn(name);
    })
}

function genero(name) {
    const id_p = "gen-" + name.id;
    const gen = document.getElementById(id_p);

    gen.innerHTML = name.genero.join(", ");
}

function btn(name) {
    const id_btn = "btn-" + name.id;
    const btn = document.getElementById(id_btn);

    name.sessao.map((hora) => {

        btn.innerHTML += `<button class="btn btn-outline-primary m-1" onclick="assentos('${name.dia}', '${name.id}', this)">${hora}</button>`
    })
}

function assentos(d, i, t) {
    sessionStorage.setItem('id', i);
    sessionStorage.setItem('hr', t.textContent)
    
    if (d == 1) {
        sessionStorage.setItem('s', JSON.stringify(se_aman));
    } else if (d == 0) {
        sessionStorage.setItem('s', JSON.stringify(se_hoje));
    }

    if (sessionStorage.getItem('user')) {
        window.location.href = 'assentos.html'
    } else {
        alert('É precisso estar logado para continuar');
        window.location.href = 'login.html'
    }
    
}

function est_log() {

    if (sessionStorage.getItem('user')) {
        logado.innerHTML = `<button class="btn btn-primary" onclick="window.location.href = 'login.html'; sessionStorage.removeItem('user')">Logout</button>`;
    }
    
}