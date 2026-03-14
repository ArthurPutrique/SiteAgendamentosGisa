// Rolagem Suave
const links = document.querySelectorAll(".cabecalho-nav a");

links.forEach(function(link) {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({ behavior: "smooth" });
    });
});

// Botão Confirmar
const alertaErro   = document.getElementById("alerta-erro");
const btnConfirmar = document.querySelector("#btn-confirmar");

btnConfirmar.addEventListener('click', function(e) {
    e.preventDefault();

    // Pega os valores no momento do clique
    const campoNome = document.querySelector("#campo-nome").value.trim();
    const campoTel = document.querySelector("#campo-tel").value.trim();
    const campoServico = document.querySelector("#campo-servico").value;
    const campoData = document.querySelector("#campo-data").value;
    var horarioSelecionado = document.querySelector(".horario-btn.selecionado");

    // Validação dos campos
    if(campoNome === "" || campoTel === "" || campoData === "" || campoServico === "" || !horarioSelecionado) {
        alertaErro.style.display = "block";
        return;
    }

    // Chega até Aqui Se Estiver tudo Preenchido
    alertaErro.style.display = "none";

    // MONTAR O OBJETO DO AGENDAMENTO PARA MANDAR PARA O FIREBASE
    var novoAgendamento = {
        nome: campoNome,
        telefone: campoTel,
        servico: campoServico,
        horario: horarioSelecionado.textContent,
        data: campoData,
        criadoEm: new Date() // Data e Hora que Foi Agendado o Servico
    };

    // SALVAR O AGENDAMENTO NO FIREBASE 
    db.collection("agendamentos").add(novoAgendamento)

        // Para Verificar se salvou ou não 
        .then(function() {
            console.log("Agendamento Ja Está no FireBase!");

            // Se Chegou até aqui Mostra a tela de Sucesso
            var sucesso = document.getElementById("tela-sucesso");
            var sucessoTexto = document.getElementById("sucesso-texto");
            
            // Formatação da data
            var partes = campoData.split("-")
            var dataFormatada = partes[2] + "/" + partes[1] + "/" + partes[0];

             // Personaliza a mensagem
            sucessoTexto.innerHTML = 
                "Olá <strong>" + campoNome + "</strong>!<br>" +
                "Seu horário das <strong>" + horarioSelecionado.textContent + "</strong>" +
                " do dia <strong>" + dataFormatada + "</strong> foi confirmado! 💅";

            // Esconder o Formulario e Mostrar o Resultado
            formCampos = document.querySelector(".formulario-campos");
            formCampos.style.display = "none";
            horariosSecao = document.querySelector(".horarios-secao");
            horariosSecao.style.display = "none";
            formularioActions = document.querySelector(".formulario-acoes");
            formularioActions.style.display = "none";

            sucesso.style.display = "block";
            sucessoTexto.style.display = "block";
        })
        
        // Convere se Deu algum erro 
        .catch(function(erro) {
            console.log("Erro ao Salvar:", erro);
            alert("Erro ao salvar o Agendamento. Tente Novamente!")
        })
});

var horarios = document.querySelectorAll(".horario-btn");

horarios.forEach(function(botao) {
    botao.addEventListener('click', function() {

        // Remove seleção de todos
        horarios.forEach(function(btn) {
            btn.classList.remove("selecionado");
        });

        // Marca só o clicado como selecionado
        this.classList.add("selecionado");
    });
});

// Data mudou ele Veio para Cá
document.getElementById("campo-data").addEventListener('change', function() {

    var dataSelecionada = this.value;

    // Pegandos os Agendamentos 
    db.collection("agendamentos")
    .where("data", "==", dataSelecionada)
    // Filtra os Agendamentos Desta Data
    .get()
    // Executa a busca no FireBase
    .then(function(resultado) {

        var horariosOcupados = [];

        resultado.forEach(function(documento) {
            var agendamento = documento.data();
            horariosOcupados.push(agendamento.horario)
        });

        var botoes = document.querySelectorAll(".horario-btn");

        botoes.forEach(function(botao) {

            botao.classList.remove("ocupado", "selecionado")
            botao.disabled = false;

            if(horariosOcupados.includes(botao.textContent.trim())) {
                botao.classList.add("ocupado");
                botao.disabled = true;
            }

        });

    })
});

// Reload na Pagina para o botão de Novo Agendamento
document.getElementById('btn-novo-agendamento').addEventListener('click', function() {
    location.reload();
});


// Fazer com que o Botão do Painel leve ele ate o Painel.html
document.getElementById("button-painel").addEventListener("click", function() {
    window.location.href = "painel.html";
});