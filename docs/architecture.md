# Arquitetura

O site é uma página única em React 18 e TypeScript, empacotada pelo Vite. Não tem backend,
banco nem variáveis de ambiente: todo o conteúdo vem de arquivos em `src/data/` e das
traduções em `src/i18n/locales/`.

## Como a página é montada

```mermaid
flowchart TD
    main["main.tsx"] --> i18n["i18n/config.ts<br/>pt-BR · en-US"]
    main --> App
    App --> Header
    App --> Main
    App --> Footer
    Main --> Apresentation["Apresentation<br/>hero + Stats"]
    Main --> About
    Main --> Experiences["Experiences<br/>Timeline"]
    Main --> Projects["Projects<br/>CaseStudy + ProjectModal"]
    Main --> Skills
    Projects -. "?projeto=id" .- url["useUrlState"]
    Header -. "seção ativa" .- active["useActiveSection"]
    data["src/data/*.ts"] --> Experiences
    data --> Projects
    data --> Skills
    locales["src/i18n/locales/*.json"] --> data
```

`main.tsx` carrega os estilos globais e inicia o i18n antes de renderizar `App`. `App`
monta o cabeçalho, as cinco seções de `Main` e o rodapé de contato.

## Diretórios

| Diretório | Responsabilidade |
|---|---|
| `src/components/Header` | Marca (símbolo Rota + `devrafaelsoares`), navegação, troca de idioma e menu no celular |
| `src/components/Main/components` | As seções: `Apresentation`, `About`, `Experiences`, `Projects`, `Skills` |
| `src/components/Section`, `SectionHeader` | Moldura de cada seção: fio fino, número (01, 02…) e título |
| `src/components/Projects` (em `Main`) | Projeto em destaque (`CaseStudy`) e modal de detalhes (`ProjectModal`) |
| `src/components/Stats`, `Timeline`, `SkillCard`, `CardProject` | Blocos reutilizados pelas seções |
| `src/components/icons` | SVGs em componente, incluindo o símbolo Rota (`Logo.tsx`) |
| `src/data` | Conteúdo estruturado: projetos, experiências, tecnologias, navegação |
| `src/i18n` | Configuração do i18next e os textos em `pt-BR.json` e `en-US.json` |
| `src/hooks` | `useActiveSection`, `useUrlState`, `useScrollLock` |
| `src/assets/styles` | Sass: variáveis do tema, tipografia e um arquivo por componente |
| `public` | Arquivos servidos como estão: favicon, currículo em PDF, imagens de projetos e tecnologias |

## Dados e textos

Os arquivos de `src/data/` guardam o que não muda com o idioma: ids, datas, links,
imagens e tecnologias. Os textos ficam nos locales, numa chave com o mesmo id.

Exemplo do projeto `grifo`: `src/data/projects.ts` guarda a imagem, a data, o link e as
tecnologias; `getProjects(t)` busca título, descrição, visão geral, funcionalidades,
métricas e legendas em `projects.items.grifo` no locale ativo. A lista sai ordenada da data
mais recente para a mais antiga.

As experiências seguem o mesmo padrão: `src/data/events.ts` lista os ids (`pro_empresa`,
`tre`) e o `Timeline` lê empresa, período, cargo e destaques em `experiences.items.<id>`.

Para incluir ou editar conteúdo, veja [Conteúdo](conteudo.md).

## Idioma

O i18next começa em `pt-BR` e guarda a escolha no `localStorage` na chave `portfolio-lang`.
Ao trocar de idioma, `document.documentElement.lang` acompanha, para leitores de tela e
buscadores.

## Estado na URL

O projeto aberto no modal fica na query string, pelo hook `useUrlState`: `projeto` guarda
o id e `tela` a captura exibida (`?projeto=sofia&tela=3`). Assim o link pode ser
compartilhado. Abrir um projeto cria uma entrada no histórico, então o botão Voltar do
navegador fecha o modal; trocar de captura usa `replaceState` e não acumula histórico. Um id
desconhecido na URL é removido sem erro.

## Tema e movimento

As cores, raios e curvas ficam em `src/assets/styles/_variables.scss` e no `:root` do CSS:
fundo `#0f1216`, destaque `#075fe4` e `#5b9dff`, raios de 2 e 4px,
`--ease-out: cubic-bezier(.23, 1, .32, 1)`. As animações de entrada usam Framer Motion e
respeitam `prefers-reduced-motion`.
