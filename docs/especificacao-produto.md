# Especificação do produto — Organizador de estudos para desenvolvedores

**Status:** escopo do MVP definido; decisões técnicas pendentes  
**Nome do produto:** Feynly, em analogia a Feynman  
**Público inicial:** uso pessoal por uma pessoa desenvolvedora  
**Stack escolhida:** Next.js + TypeScript

## 1. Visão do produto

Um organizador pessoal para estruturar materiais de estudo de desenvolvimento em trilhas, módulos ou tópicos e aulas. Cada aula reúne recursos de aprendizagem, como vídeos do YouTube, textos, exemplos de código e links.

## 2. Objetivo do MVP

Permitir que a pessoa entre no app, crie trilhas e organize o conteúdo de cada uma em módulos ou tópicos com aulas e materiais associados.

O MVP prioriza organização e acesso ao conteúdo. Não inclui agenda de estudos, cronômetro, projetos práticos, histórico ou acompanhamento de progresso.

## 3. Escopo

### Incluído

- Página de **Login**.
- Página inicial **Minhas trilhas**.
- Ação para criar uma nova trilha.
- Criação e organização de módulos ou tópicos dentro de uma trilha.
- Criação de aulas dentro de cada módulo ou tópico.
- Adição de materiais a uma aula: link do YouTube, texto, exemplo de código ou link externo.
- Navegação da trilha para seus módulos e destes para suas aulas.

### Fora do escopo

- Rotina, agenda, sessões cronometradas e lembretes.
- Projetos práticos, tarefas e notas rápidas separadas das aulas.
- Histórico de estudo e métricas de progresso.
- Recursos sociais, compartilhamento e colaboração.
- Geração de conteúdo ou tutor com IA.
- Integrações com calendários, GitHub ou plataformas de cursos.

## 4. Arquitetura de informação

```text
Login
└── Minhas trilhas
    └── Trilha
        └── Módulo ou tópico
            └── Aula
                ├── Vídeo do YouTube
                ├── Texto
                ├── Exemplo de código
                └── Link externo
```

## 5. Fluxos do usuário

### Primeiro acesso

1. A pessoa abre a página de Login.
2. Informa as credenciais e entra no app.
3. O app mostra **Minhas trilhas**.
4. Se ainda não houver trilhas, a página apresenta um estado vazio com a ação **Criar nova trilha**.

### Criar e organizar uma trilha

1. Na página **Minhas trilhas**, a pessoa seleciona **Nova trilha**.
2. Informa os dados básicos da trilha e salva.
3. Na trilha, seleciona **Novo módulo/tópico** e informa seu título; pode repetir para criar a estrutura desejada.
4. Dentro de um módulo/tópico, seleciona **Nova aula** e informa o título.
5. Na aula, adiciona um ou mais materiais, escolhendo o tipo e preenchendo o conteúdo correspondente.
6. Salva as alterações e pode abrir a aula para consultar os materiais.

## 6. Especificação das telas

### 6.1 Login

**Propósito:** permitir acesso ao espaço pessoal de estudos.

**Componentes:** campo de e-mail ou identificador, campo de senha, botão **Entrar**, botão **Continuar com Google** e mensagens de validação ou erro.

**Estados:** padrão; campos inválidos; envio em andamento; credenciais recusadas ou falha de acesso.

### 6.2 Minhas trilhas

**Propósito:** mostrar e abrir as trilhas da pessoa e iniciar a criação de uma trilha.

**Componentes:** título da página; lista de trilhas; botão **Nova trilha**; formulário ou tela de criação com título e descrição opcional.

**Estados:** lista com trilhas; estado vazio com ação para criar; formulário inválido; salvamento em andamento; erro ao carregar ou salvar.

### 6.3 Detalhe da trilha

**Propósito:** apresentar os módulos ou tópicos de uma trilha e permitir organizá-los.

**Componentes:** título e descrição da trilha; lista de módulos/tópicos; ação **Novo módulo/tópico**; acesso aos módulos existentes.

**Estados:** módulos existentes; estado vazio com ação para adicionar o primeiro; criação inválida; erro ao salvar.

### 6.4 Módulo ou tópico

**Propósito:** agrupar aulas relacionadas dentro da trilha.

**Componentes:** título do módulo/tópico; lista de aulas; ação **Nova aula**; formulário de criação de aula.

**Estados:** aulas existentes; estado vazio com ação para adicionar a primeira; criação inválida; erro ao salvar.

### 6.5 Aula

**Propósito:** apresentar o conteúdo de aprendizagem associado à aula.

**Componentes:** título da aula; lista de materiais; ação para adicionar material; controles de edição e remoção de material.

Tipos de material disponíveis:

- **Vídeo do YouTube:** URL do vídeo, exibida como link ou player incorporado quando possível.
- **Texto:** conteúdo textual da aula.
- **Exemplo de código:** linguagem opcional e trecho formatado, com ação para copiar.
- **Link externo:** URL e rótulo opcional.

Uma aula pode ter vários materiais e combinar tipos diferentes. A ordem dos materiais deve corresponder à ordem em que aparecem na aula; a possibilidade de reordená-los fica pendente de validação.

**Estados:** aula sem materiais, aula com materiais, edição de material, salvamento em andamento e erro ao salvar.

## 7. Modelo conceitual de dados

- **Usuário:** identificador e dados de acesso necessários ao login.
- **Trilha:** identificador, usuário responsável, título, descrição opcional e datas de criação/atualização.
- **Módulo/tópico:** identificador, trilha relacionada, título, posição na lista e datas de criação/atualização.
- **Aula:** identificador, módulo/tópico relacionado, título, posição na lista e datas de criação/atualização.
- **Material da aula:** identificador, aula relacionada, tipo (`youtube`, `texto`, `codigo` ou `link`), conteúdo correspondente, posição na lista e datas de criação/atualização.

## 8. Requisitos funcionais

- **RF-01:** permitir autenticar a pessoa usuária pela página de Login.
- **RF-02:** exibir a página **Minhas trilhas** após o acesso.
- **RF-03:** criar trilhas com título e descrição opcional.
- **RF-04:** criar módulos ou tópicos dentro de uma trilha.
- **RF-05:** criar aulas dentro de um módulo ou tópico.
- **RF-06:** adicionar a uma aula materiais dos tipos YouTube, texto, código e link externo.
- **RF-07:** abrir e consultar as trilhas, módulos/tópicos, aulas e materiais criados.
- **RF-08:** permitir editar e remover trilhas, módulos/tópicos, aulas e materiais; confirmar antes de remoções que apaguem conteúdo relacionado.
- **RF-09:** validar campos obrigatórios e URLs antes de salvar.
- **RF-10:** apresentar estados vazios, carregamento e erro nas telas relevantes.

## 9. Requisitos não funcionais

- **Responsividade:** permitir uso confortável em celular e desktop.
- **Acessibilidade:** navegação por teclado, foco visível, rótulos associados aos campos, semântica correta e contraste adequado.
- **Privacidade:** o conteúdo das trilhas pertence à conta autenticada e não deve ser público por padrão.
- **Segurança:** proteger páginas e dados para que cada pessoa acesse somente o próprio conteúdo.
- **Conteúdo externo:** validar URLs e abrir links externos com proteção adequada; não executar conteúdo fornecido em exemplos de código.

## 10. Critérios de aceitação

1. Uma pessoa consegue entrar pela página de Login e chegar a **Minhas trilhas**.
2. Sem trilhas cadastradas, a página mostra uma orientação e uma ação para criar a primeira.
3. A pessoa consegue criar uma trilha e encontrá-la na lista **Minhas trilhas**.
4. A pessoa consegue criar módulos/tópicos dentro da trilha e aulas dentro de cada módulo/tópico.
5. Uma aula aceita materiais de YouTube, texto, código e links externos, inclusive mais de um material.
6. Ao reabrir uma aula, seus materiais permanecem disponíveis e legíveis.
7. Dados inválidos ou falhas de salvamento são comunicados sem apagar os campos preenchidos.
8. Os fluxos principais funcionam por teclado e em telas móveis.

## 11. Decisões e pendências

- **Decidido:** MVP pessoal para organizar trilhas, módulos/tópicos, aulas e materiais.
- **Decidido:** stack Next.js + TypeScript.
- **Em aberto:** provedor e método de autenticação.
- **Em aberto:** banco de dados e estratégia de hospedagem dos dados.
- **Em aberto:** campos da trilha e da aula além de título e descrição opcional da trilha.
- **Em aberto:** se materiais podem ser reordenados após a criação.
- **Em aberto:** se vídeos do YouTube serão incorporados ou exibidos apenas como links.
- **Em aberto:** formato e recursos de edição de texto, como Markdown.
- **Em aberto:** aparência do realce e cópia dos exemplos de código.
