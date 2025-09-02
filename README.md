# Board de Tarefas (To-Do List) - MVC

## Descrição

Projeto de um gerenciador de tarefas simples, utilizando **JavaScript puro**, **HTML** e **CSS**, estruturado com arquitetura **MVC (Model-View-Controller)**.  
Permite adicionar tarefas, marcar como concluídas, armazenar os dados no **LocalStorage** e acompanhar a contagem de tarefas concluídas.

O objetivo do projeto é **praticar DOM, lógica JavaScript e boas práticas de organização de código**, aplicando o padrão MVC para separar responsabilidades.

---

## Funcionalidades

- Adicionar novas tarefas com nome e etiqueta.  
- Marcar/desmarcar tarefas como concluídas.  
- Armazenar tarefas no **LocalStorage**, mantendo persistência após recarregar a página.  
- Contador de tarefas concluídas.  
- Validação simples de preenchimento de campos.  
- Layout responsivo.

---

## Tecnologias Utilizadas

- HTML5  
- CSS3 / SASS  
- JavaScript (ES6+)  
- Arquitetura MVC (separação de responsabilidades: Model, View, Controller)  
- LocalStorage para persistência de dados  

---

## Estrutura de Pastas

board-tarefas/
│
├─ index.html
├─ styles/
│   ├─ variables.css
│   └─ main.css
├─ scripts/
│   ├─ app.js         # inicializa a aplicação
│   ├─ models/
│   │   └─ tasksModel.js
│   ├─ view/
│   │   └─ view.js
│   └─ controller/
│       └─ controller.js
└─ assets/

---

## MVC no projeto

- **Model:** Responsável por armazenar e gerenciar os dados das tarefas (adicionar, carregar, atualizar status, salvar no LocalStorage).  
- **View:** Responsável por manipular o DOM, renderizando as tarefas, atualizando o contador e aplicando efeitos visuais.  
- **Controller:** Faz a ligação entre Model e View, controlando eventos do usuário (submit, clicar em concluir) e chamando as funções certas.  

---

## Como Executar

1. Clone o repositório:

```bash
git clone https://github.com/Luanquevedo/Board-de-Tarefas-To-Do-List---MVC.git

Contato

Desenvolvedor: Luan Quevedo.

LinkedIn: https://www.linkedin.com/in/luan-quevedo/ | GitHub: https://github.com/Luanquevedo 