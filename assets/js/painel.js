// ─── SENHA DO PAINEL ───
// Senha que a Gisa vai digitar para acessar o painel
var SENHA_CORRETA = 'Gisa123';

// ─── ELEMENTOS DA TELA ───
// Aqui pegamos os elementos do HTML para usar no JS
var campoSenha = document.getElementById('campo-senha'); // campo onde digita a senha
var btnEntrar  = document.getElementById('btn-entrar');  // botão de entrar
var erroLogin  = document.getElementById('erro-login');  // mensagem de senha errada
var cardLogin  = document.getElementById('card-login');  // card de login
var painelDash = document.getElementById('painel-dashboard'); // painel que aparece após login

// ─── LOGIN ───
// Quando a Gisa clicar no botão "Entrar", essa função roda
btnEntrar.addEventListener('click', function() {

    // Pega a senha que foi digitada
    var senhaDigitada = campoSenha.value;

    // Verifica se a senha está correta
    if(senhaDigitada === SENHA_CORRETA) {

        // Senha certa:
        // Esconde o card de login
        cardLogin.style.display  = 'none';

        // Mostra o painel
        painelDash.style.display = 'block';

        // Carrega os agendamentos na tela
        carregarAgendamentos();

    } else {

        // Senha errada:
        // Mostra a mensagem de erro
        erroLogin.style.display = 'block';
    }
});

// ─── CARREGAR AGENDAMENTOS ───
// Essa função busca todos os agendamentos no Firebase
// e monta a lista na tela
function carregarAgendamentos() {

    // Vai no Firebase e pega todos os documentos
    // da coleção "agendamentos"
    db.collection("agendamentos").get()

        // Quando o Firebase responder, executa essa função
        .then(function(resultado) {

            // Pega o elemento da lista na tela
            var listagem = document.getElementById("agendamentos-lista");

            // Limpa a lista antes de montar de novo
            // (evita duplicar os itens)
            listagem.innerHTML = "";

            // Para cada documento encontrado no Firebase
            resultado.forEach(function(documento) {

                // Pega os dados do agendamento
                // Ex: { nome: "Ana", servico: "Manicure", data: "2025-06-15"... }
                var agendamento = documento.data();

                // Pega o ID único do documento no Firebase
                // Precisamos dele para deletar depois
                var id = documento.id;

                // Monta o HTML de cada agendamento e adiciona na lista
                listagem.innerHTML +=
                    '<div class="agendamento-item">' +

                        // Nome da cliente
                        '<div class="item-nome">' + agendamento.nome + '</div>' +

                        // Serviço escolhido
                        '<div class="item-servico">' + agendamento.servico + '</div>' +

                        // Data e horário
                        '<div class="item-data">' + agendamento.data + ' às ' + agendamento.horario + '</div>' +

                        // Botão remover — passa o ID para saber qual deletar
                        '<button class="item-btn-remover" onclick="deletarAgendamento(\'' + id + '\')">✕</button>' +

                    '</div>';
            });
        });
}

// ─── DELETAR AGENDAMENTO ───
// Essa função deleta um agendamento do Firebase pelo ID
// É chamada quando a Gisa clica no botão ✕
function deletarAgendamento(id) {

    // Vai no Firebase, acha o documento com esse ID
    // e deleta ele
    db.collection("agendamentos").doc(id).delete()

        // Quando o Firebase confirmar que deletou
        .then(function() {
            console.log("Agendamento deletado!");

            // Recarrega a lista para refletir a mudança na tela
            carregarAgendamentos();
        });
}

lougot = document.getElementById('btn-sair');
lougot.addEventListener('click', function() {
   location.reload();
})


// FILTRO TODOS 
document.getElementById('filtro-todos').addEventListener('click', function() {
    carregarAgendamentos(); // já carrega tudo!
});


// FILTRO HOJE 
document.getElementById('filtro-hoje').addEventListener('click', function() {

    var hoje = new Date().toISOString().split('T')[0];

    db.collection("agendamentos")
        .where("data", "==", hoje)
        .get()
        .then(function(resultado) {

            var listagem = document.getElementById("agendamentos-lista");
            listagem.innerHTML = "";

            resultado.forEach(function(documento) {
                var agendamento = documento.data();
                var id = documento.id;

                listagem.innerHTML +=
                    '<div class="agendamento-item">' +
                        '<div class="item-nome">'    + agendamento.nome    + '</div>' +
                        '<div class="item-servico">' + agendamento.servico + '</div>' +
                        '<div class="item-data">'    + agendamento.data + ' às ' + agendamento.horario + '</div>' +
                        '<button class="item-btn-remover" onclick="deletarAgendamento(\'' + id + '\')">✕</button>' +
                    '</div>';
            });
        });
});


// ─── FILTRO SEMANA ───
document.getElementById('filtro-semana').addEventListener('click', function() {

    // Pega a data de hoje
    var hoje = new Date().toISOString().split('T')[0];

    // Pega a data daqui 7 dias
    var daquiSeteDias = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    // 7 dias
   //× 24 horas
   //× 60 minutos
   //× 60 segundos
   //× 1000 milissegundos
   //= 604.800.000 milissegundos = 7 dias
    // Busca no Firebase agendamentos entre hoje e daqui 7 dias
    db.collection("agendamentos")
        .where("data", ">=", hoje)
        .where("data", "<=", daquiSeteDias)
        .get()
        .then(function(resultado) {

            var listagem = document.getElementById("agendamentos-lista");
            listagem.innerHTML = "";

            resultado.forEach(function(documento) {
                var agendamento = documento.data();
                var id = documento.id;

                listagem.innerHTML +=
                    '<div class="agendamento-item">' +
                        '<div class="item-nome">'    + agendamento.nome    + '</div>' +
                        '<div class="item-servico">' + agendamento.servico + '</div>' +
                        '<div class="item-data">'    + agendamento.data + ' às ' + agendamento.horario + '</div>' +
                        '<button class="item-btn-remover" onclick="deletarAgendamento(\'' + id + '\')">✕</button>' +
                    '</div>';
            });
        });
});
