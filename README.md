# 💅 Gisa Putrique — Nail Studio

> Site de agendamento online para o estúdio de manicure da Gisa Putrique.

![Status](https://img.shields.io/badge/status-online-brightgreen)
![Firebase](https://img.shields.io/badge/firebase-firestore-orange)
![HTML](https://img.shields.io/badge/html5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/css3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-F7DF1E?logo=javascript&logoColor=black)

---

## 🌐 Acesse o Site

**https://siteagendamentosmanicure.web.app**

---

## 📋 Sobre o Projeto

Sistema de agendamento online desenvolvido para o estúdio de manicure **Gisa Putrique Nail Studio**, permitindo que clientes agendem horários de forma rápida e elegante, sem precisar ligar ou mandar mensagem no WhatsApp.

O projeto também conta com um **painel administrativo** para que a Gisa possa visualizar, gerenciar e deletar agendamentos.

---

## ✨ Funcionalidades

### 👩 Área da Cliente
- Visualização dos serviços disponíveis
- Formulário de agendamento com validação
- Seleção de data e horário
- Bloqueio automático de horários já ocupados
- Tela de confirmação de agendamento
- Salvamento no Firebase Firestore

### 👩‍💼 Painel Administrativo
- Login com senha
- Visualização de todos os agendamentos
- Filtros: Todos, Hoje, Esta Semana
- Remoção de agendamentos
- Logout

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica e interatividade |
| Firebase Firestore | Banco de dados na nuvem |
| Firebase Hosting | Hospedagem do site |

---

## 📁 Estrutura do Projeto

```
GisaPutriqueAgendamentosSite/
│
├── index.html              ← Página principal (clientes)
├── painel.html             ← Painel administrativo (Gisa)
│
├── assets/
│   ├── css/
│   │   ├── fonts.css       ← Importação das fontes
│   │   ├── variables.css   ← Variáveis globais de cores
│   │   ├── index.css       ← Estilos da página principal
│   │   └── painel.css      ← Estilos do painel
│   │
│   ├── js/
│   │   ├── script.js       ← Lógica do agendamento
│   │   └── painel.js       ← Lógica do painel admin
│   │
│   ├── images/             ← Imagens do projeto
│   └── favicons/           ← Ícones do site
│
└── README.md
```

---

## 🎨 Design

- **Tipografia:** Cormorant Garamond (títulos) + Outfit (texto)
- **Paleta de cores:** Rosa elegante com detalhes dourados
- **Layout:** Responsivo para desktop e mobile

---

## 🔥 Firebase

O projeto utiliza o **Firebase Firestore** para armazenar os agendamentos na nuvem.

### Estrutura do banco de dados:
```
agendamentos/
└── {id}
    ├── nome:      "Ana Carolina"
    ├── telefone:  "(51) 99999-0000"
    ├── servico:   "Manicure"
    ├── data:      "2025-06-15"
    ├── horario:   "09:00"
    └── criadoEm: timestamp
```

---

## 🚀 Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/ArthurPutrique/GisaPutriqueAgendamentosSite

# 2. Abra o projeto no VS Code
code .

# 3. Use o Live Server para rodar
# Clique com botão direito no index.html
# → Open with Live Server
```

---

## 📦 Como Publicar

```bash
# 1. Instalar Firebase CLI
npm install -g firebase-tools

# 2. Fazer login
firebase login

# 3. Inicializar
firebase init hosting

# 4. Publicar
firebase deploy
```

---

## 📅 Serviços Disponíveis

- 💅 Manicure
- 🦶 Pedicure
- ✨ Esmaltação em Gel
- 🌸 Nail Art
- 💎 Alongamento em Gel / Acrílico
- 🌿 Spa dos Pés
- 💅🦶 Manicure + Pedicure

---

## 👨‍💻 Desenvolvido por

**Arthur Putrique**
Projeto desenvolvido como aprendizado prático de desenvolvimento web.

---

## 🌸 Dedicado à

**Gisa Putrique** — com muito carinho! 💅

---

*© 2025 Gisa Putrique Nail Studio · Todos os direitos reservados*
