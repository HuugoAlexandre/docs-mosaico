<p align="center">
  <a href="https://HuugoAlexandre.github.io/docs-mosaico/" target="_blank">
    <img src="./static/img/mosaico-logo.svg" width="340" alt="Logo do Mosaico" />
  </a>
</p>

<p align="center">
  Documentação técnica e guia do usuário do <strong>Mosaico</strong>, construída com <a href="https://docusaurus.io/" target="_blank">Docusaurus</a>.
</p>

- **Site publicado:** https://HuugoAlexandre.github.io/docs-mosaico/
- **Contexto institucional:** Projeto de extensão universitária do **IFAL — Campus Maceió** (curso de **Bacharelado em Sistemas de Informação**), com esta documentação produzida na disciplina de **Tópicos Especiais em Sistemas de Informação (TOSI)**.

---

## O que é o Mosaico

O **Mosaico** é uma plataforma web com atividades e jogos educativos voltada para a estimulação cognitiva de pessoas com **Transtorno do Espectro Autista (TEA)** e/ou **Deficiência Intelectual (DI)**. Seu desenho pedagógico é fundamentado em princípios de **ensino estruturado** e em técnicas de **esvanecimento de dicas (*fading*)**, oferecendo telas previsíveis, baixo ruído visual e apoios graduais.

### Stack principal da aplicação

A aplicação principal (`ifal-extensao/app`) é desenvolvida com **Next.js** (App Router), **React**, **TypeScript**, **Tailwind CSS**, **Prisma ORM** com **PostgreSQL**, **Better Auth** e **Phaser**.

---

## Sobre esta documentação

Este site de documentação é construído com **Docusaurus 3.10**, **React 19** e suporte a diagramas **Mermaid** (`@docusaurus/theme-mermaid`). Está configurado para o idioma `pt-BR`, com modo escuro como padrão (respeitando a preferência do sistema) e verificação estrita de links quebrados (`onBrokenLinks: 'throw'`).

### Conteúdo documentado

| Seção / Página | Arquivo | Descrição |
| :--- | :--- | :--- |
| **Página Inicial** | [`src/pages/index.js`](src/pages/index.js) | Apresentação visual alinhada à identidade do Mosaico e destaques dos módulos principais. |
| **Visão Geral (Docs)** | [`docs/intro.mdx`](docs/intro.mdx) | Introdução à plataforma e direcionamento inicial para usuários e desenvolvedores. |
| **Instalação** | [`docs/guia-do-usuario/instalacao.mdx`](docs/guia-do-usuario/instalacao.mdx) | Instruções passo a passo para execução local no Windows (PowerShell) e Linux (Ubuntu). |
| **Primeiros Passos** | [`docs/guia-do-usuario/primeiros-passos.md`](docs/guia-do-usuario/primeiros-passos.md) | Orientações para acessar os jogos, ajustar preferências e verificar o ambiente. |
| **Visão Geral da Arquitetura** | [`docs/arquitetura/visao-geral.md`](docs/arquitetura/visao-geral.md) | Descrição das camadas da plataforma (Interface Web, Catálogo/Motor de Jogos, Preferências e Dados) com diagrama Mermaid. |
| **Modelo de Dados** | [`docs/arquitetura/modelo-de-dados.md`](docs/arquitetura/modelo-de-dados.md) | Visão conceitual das entidades principais (**Perfil**, **Preferência**, **Jogo** e **Sessão**) e seus relacionamentos. |
| **Novidades (Blog)** | [`blog/2026-12-06-versao-1-0.md`](blog/2026-12-06-versao-1-0.md) | Registro das publicações e atualizações da documentação. |
| **Sobre** | [`src/pages/sobre.md`](src/pages/sobre.md) | Contextualização acadêmica do projeto e autoria. |

---

## Estrutura do repositório

```text
docs-mosaico/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Pipeline de build e deploy para GitHub Pages
├── blog/
│   ├── 2026-12-06-versao-1-0.md    # Publicação da versão 1.0 da documentação
│   ├── authors.yml                 # Metadados dos autores
│   └── tags.yml                    # Tags do blog
├── docs/
│   ├── arquitetura/
│   │   ├── _category_.json
│   │   ├── modelo-de-dados.md
│   │   └── visao-geral.md
│   ├── guia-do-usuario/
│   │   ├── _category_.json
│   │   ├── instalacao.mdx
│   │   └── primeiros-passos.md
│   └── intro.mdx                   # Página inicial da documentação
├── src/
│   ├── components/                 # Componentes React (ex.: HomepageFeatures)
│   ├── css/                        # Estilos customizados do tema
│   └── pages/                      # Páginas personalizadas (index.js e sobre.md)
├── static/
│   └── img/                        # Ícones, ilustrações SVG e imagens estáticas
├── docusaurus.config.js            # Configuração global do Docusaurus
├── package.json                    # Dependências e scripts npm
└── sidebars.js                     # Configuração da barra lateral da documentação
```

---

## Como executar localmente

### Pré-requisitos

- **Node.js** `>= 20.0`
- **npm**
- **Git**

### Passo a passo

1. Clone este repositório e acesse a pasta do projeto:

   ```bash
   git clone https://github.com/HuugoAlexandre/docs-mosaico.git
   cd docs-mosaico
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento local:

   ```bash
   npm run start
   ```

   O site ficará disponível com recarregamento automático em `http://localhost:3000/docs-mosaico/`.

### Scripts disponíveis

- `npm run start`: inicia o servidor de desenvolvimento local.
- `npm run build`: gera os arquivos estáticos de produção na pasta `build/` e valida os links internos.
- `npm run serve`: serve localmente o conteúdo gerado em `build/` para conferência antes da publicação.
- `npm run clear`: limpa o cache interno do Docusaurus.

---

## Publicação (Deploy)

A publicação da documentação é automatizada via **GitHub Actions** no workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). A cada `push` na branch `main`, o pipeline executa `npm ci`, realiza o build estático com `npm run build` e publica o artefato gerado diretamente no **GitHub Pages**.

---

## Links úteis e autoria

- **Documentação online:** https://HuugoAlexandre.github.io/docs-mosaico/
- **Repositório da documentação:** https://github.com/HuugoAlexandre/docs-mosaico
- **Repositório da aplicação Mosaico:** https://github.com/ifal-extensao/app

**Autores:**

- **Hugo Alexandre** — Estudante de Sistemas de Informação (IFAL Campus Maceió) · [GitHub](https://github.com/HuugoAlexandre)
- **Matheus Alexandre** — Estudante de Sistemas de Informação (IFAL Campus Maceió) · [GitHub](https://github.com/matheusmatta21)
