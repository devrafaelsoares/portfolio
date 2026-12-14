<h1 align="center">
  <img src="docs/brand/rota.svg" alt="" width="56"><br>
  devrafaelsoares
</h1>

<p align="center">
  Portfólio de Rafael Henrique, desenvolvedor full stack em Brasília, construído com React 18, TypeScript e Vite.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-075fe4?logo=react&logoColor=white" alt="React 18.3">
  <img src="https://img.shields.io/badge/TypeScript-5.4-075fe4?logo=typescript&logoColor=white" alt="TypeScript 5.4">
  <img src="https://img.shields.io/badge/Vite-8-075fe4?logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Sass-1.77-075fe4?logo=sass&logoColor=white" alt="Sass 1.77">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-13171c" alt="Licença MIT"></a>
</p>

<p align="center">
  <a href="https://devrafaelsoares.com.br">devrafaelsoares.com.br</a> ·
  <a href="#início-rápido">Início rápido</a> ·
  <a href="docs/conteudo.md">Conteúdo</a> ·
  <a href="docs/architecture.md">Arquitetura</a> ·
  <a href="docs/brand/README.md">Marca</a>
</p>

---

## Visão geral

Página única que apresenta quem eu sou, onde trabalhei e o que construí, em português e
inglês. Cada projeto abre um estudo com visão geral, funcionalidades, números e capturas de
tela, num link que pode ser compartilhado.

O site é estático: não tem backend nem variáveis de ambiente. Todo o conteúdo fica em
`src/data/` e nos arquivos de tradução, então incluir um projeto ou uma experiência não exige
mexer em componente.

## Destaques

- **Conteúdo separado do layout.** Dados em `src/data/*.ts`, textos em
  `src/i18n/locales/pt-BR.json` e `en-US.json`, ligados pelo mesmo id. Veja
  [Conteúdo](docs/conteudo.md).
- **Bilíngue.** i18next com `pt-BR` como padrão; a escolha fica salva no `localStorage`
  (`portfolio-lang`) e o `lang` do documento acompanha.
- **Projeto aberto na URL.** `?projeto=sofia&tela=3` abre o modal direto na captura; o botão
  Voltar fecha o modal.
- **Seções numeradas e navegação viva.** Cada seção tem número (01 a 05) e fio próprio; o
  menu marca a seção que está na tela com `IntersectionObserver`.
- **Movimento curto e opcional.** Entradas com Framer Motion, de 140 a 280ms, e nada
  se move com `prefers-reduced-motion`.
- **Identidade própria.** O símbolo Rota, um r desenhado como rota, gerado por script a partir
  das cores do tema. Veja [Marca](docs/brand/README.md).

## Início rápido

Requisitos: Node.js 24 (versão do `.nvmrc`) e npm.

```bash
git clone https://github.com/devrafaelsoares/portfolio.git
cd portfolio
npm install
npm run dev
```

O Vite sobe em `http://localhost:5173` com recarga automática. Para abrir um projeto direto
no modal, use `http://localhost:5173/?projeto=grifo`.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento do Vite |
| `npm run build` | Checa os tipos com `tsc` e gera o site em `dist/` |
| `npm run preview` | Serve o `dist/` localmente, como em produção |
| `npm run lint` | ESLint em todo o projeto (`lint:fix` corrige o que der) |
| `npm run format` | Prettier em `src/` (`format:check` só confere) |

## Estrutura

| Diretório | O que tem |
|---|---|
| `src/components` | Cabeçalho, seções, modal de projeto, rodapé e ícones |
| `src/data` | Projetos, experiências, tecnologias e navegação |
| `src/i18n` | Configuração do i18next e os textos em pt-BR e en-US |
| `src/hooks` | Seção ativa, estado na URL e trava de rolagem |
| `src/assets/styles` | Sass: variáveis do tema e um arquivo por componente |
| `public` | Favicon, currículo em PDF, imagens de projetos e tecnologias |
| `docs` | Arquitetura, guia de conteúdo e guia do símbolo |
| `scripts/brand` | Gera o símbolo, o favicon e os avatares |

Detalhes em [Arquitetura](docs/architecture.md).

## Deploy

O site roda na Vercel, em [devrafaelsoares.com.br](https://devrafaelsoares.com.br). A Vercel
detecta o Vite e publica o resultado de `npm run build` (`dist/`).

## Licença

O código está sob a [licença MIT](LICENSE). Textos, currículo, imagens e o símbolo Rota não
estão cobertos pela licença: são pessoais.
