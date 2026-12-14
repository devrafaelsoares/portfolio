# Conteúdo

Todo o conteúdo do site fica em dois lugares: `src/data/` para os dados que não mudam com
o idioma e `src/i18n/locales/` para os textos. Um item novo quase sempre mexe nos dois, e
nos dois locales (`pt-BR.json` e `en-US.json`).

## Projetos

1. Coloque a imagem do card em `public/projects/` e as capturas, se houver, em
   `public/projects/screenshots/`.
2. Acrescente o projeto em `projectsData`, em `src/data/projects.ts`:

   ```ts
   {
       id: 'meu_projeto',
       category: 'PLATFORM', // PLATFORM | API | DATA | LANDING_PAGE
       image: { url: 'projects/meu-projeto.png' },
       date: new Date('2026-12-01'),
       url: 'https://github.com/devrafaelsoares/meu-projeto',
       technologies: [TYPESCRIPT, REACT],
       screenshots: ['projects/screenshots/meu-projeto-home.png'],
   },
   ```

3. Escreva os textos em `projects.items.meu_projeto`, nos dois locales:

   | Chave | O que é |
   |---|---|
   | `title` | Nome e subtítulo do projeto |
   | `description` | Uma ou duas frases para o card |
   | `overview` | Parágrafo de abertura do modal |
   | `features` | Lista de funcionalidades |
   | `metrics` | Lista de `{ "label", "value" }` |
   | `captions` | Uma legenda por captura, na mesma ordem de `screenshots` |

A lista é ordenada pela `date`, do mais recente ao mais antigo. O projeto em destaque é o
de id `sofia`, definido em `FEATURED_ID`, em
`src/components/Main/components/Projects/index.tsx`.

> [!NOTE]
> O número de `captions` precisa bater com o de `screenshots`. Uma legenda a menos deixa a
> captura sem texto; não há erro de build para avisar.

## Experiências

1. Acrescente o id em `technologyEvents`, em `src/data/events.ts`. A ordem do array é a
   ordem da linha do tempo.
2. Escreva `experiences.items.<id>` nos dois locales, com `company`, `period`, `role` e
   `highlights` (lista).

## Tecnologias

Os ícones ficam em `public/technologies/` e cada tecnologia é declarada uma vez em
`src/data/technologies.ts` (nome, slug e caminho do ícone). Depois disso, ela pode ser usada
em projetos e em `src/data/skills.ts`.

## Números do topo

Os quatro números da apresentação (kits, usuários, serviços, eleições) estão no array de
`src/components/Stats/index.tsx`; os rótulos ficam em `stats.items` nos locales.

## Textos gerais e currículo

- Navegação: ids das seções em `src/data/nav.ts`, rótulos em `nav.*`.
- Apresentação, sobre, contato e o painel "Agora": chaves `apresentation`, `about`,
  `contact` e `now` nos locales.
- Currículo: o botão baixa `public/resume.pdf`. A fonte do currículo está em
  `resume/resume.html`; gere o PDF de novo depois de editar.
