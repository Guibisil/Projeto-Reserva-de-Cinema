const head = document.getElementById('head');
const sala = document.querySelector('.sala');
const inteiro = document.getElementById('full');
const meia = document.getElementById('hf');
const tot = document.getElementById('total');
const ing_total = document.getElementById('ing_totais');
const ing_int = document.getElementById('ing_int');
const ing_meia = document.getElementById('ing_meia');
const botoes = document.querySelectorAll('.row button');

let arr = [];
let ingresso = 36, total = 0;
let total_ingressos = 0, inteiro_ingresso = 0, meia_ingresso = 0;
let ajuda;

function carregar() { 
    login();
    dado();
    load();
}

function load() {
    if (localStorage.getItem(ajuda)) {
        const lista_cadeiras = JSON.parse(localStorage.getItem(ajuda));

        lista_cadeiras.forEach((q) => {
            const cad = document.getElementById(q);

            cad.className = '';
            cad.classList.add('btn', 'btn-danger');
            cad.disabled = true;
        })
    }
}

function dado() {
    const dados = JSON.parse(sessionStorage.getItem('s'));
    const hr = sessionStorage.getItem('hr');

    dados.map((name) => {

        if (name.id == sessionStorage.getItem('id')) {
            ajuda = name.id + '-' + name.dia + '-' + hr;
 
            name.ocupado.map((cadeira) => {
                head.innerHTML = `<h3>${name.nome} | Sessão de ${name.dia == 0 ? "Hoje" : "Amanhã"}</h3><h4>Horário: ${hr}</h4>`;

                const cadeira_ocupada = document.getElementById(cadeira);
                
                cadeira_ocupada.classList.replace('btn-outline-secondary', 'btn-danger');
                cadeira_ocupada.disabled = true;
            })
        }
    })
}

sala.addEventListener('click', (e) => {
    const temp = e.target;
    
    if (temp.tagName === 'BUTTON') {

        if (inteiro.checked) {
            selecao(temp, 'primary', ingresso)
            
        } else if (meia.checked) {
            selecao(temp, 'success', (ingresso/2))
                   
        }
    }
    
})

function selecao(temp, c, p) {
    const n_btn = "btn-" + c;

    if (temp.name == 0) {
        temp.classList.replace('btn-outline-secondary', n_btn);

        if (temp.classList.contains(n_btn)) {
            temp.name = 1;
            montante(p);
            contagem(1, n_btn);
        }
        
    } else if (temp.name == 1) {
        temp.classList.replace(n_btn, 'btn-outline-secondary');

        if (temp.classList.contains('btn-outline-secondary')) {
            temp.name = 0;
            montante(-p);
            contagem(-1, n_btn);
        }

    }
}

function montante(m) {
    total += m;
    tot.innerHTML = `Preço Total: R$ ${total},00`
}

function contagem(a, tipo) {
    total_ingressos += a;
    ing_total.innerHTML = `Ingressos Totais: ${total_ingressos}`;

    if (tipo == 'btn-primary') {
        inteiro_ingresso += a;
        ing_int.innerHTML = `Inteiros: ${inteiro_ingresso}`
    } else if (tipo == 'btn-success') {
        meia_ingresso += a;
        ing_meia.innerHTML = `Meia: ${meia_ingresso}`
    }
}

function login() {
    if (sessionStorage.getItem('user')) {
        return;
    } else {
        window.location.href = 'login.html'
    }
}

function processo() {
    
    botoes.forEach((b) => {

        if (b.name == 1) {
            b.className = '';
            b.classList.add('btn', 'btn-danger');
            b.disabled = true;
            arr.push(b.id);

        }

    })

    alert('Confiramdo')
    localStorage.setItem(ajuda, JSON.stringify(arr))

    tot.innerHTML = `Preço Total: R$ 00,00`
    ing_total.innerHTML = `Ingressos Totais: 0`;
    ing_int.innerHTML = `Inteiros: 0`
    ing_meia.innerHTML = `Meia: 0`
    total = 0;
    total_ingressos = 0;
    inteiro_ingresso = 0;
    meia_ingresso = 0;
}