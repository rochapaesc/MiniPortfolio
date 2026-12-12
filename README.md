# Mini Portfólio

Página com os sistemas que coloquei no ar, meus artigos publicados e meus repositórios fixados no
GitHub. Segue o tema claro ou escuro do sistema e tem versão em inglês em `/en/`.

**https://rochapaesc.github.io/MiniPortfolio/**

## Tecnologias

- [Astro](https://astro.build), gerando um site estático sem JavaScript no navegador
- TypeScript
- CSS puro com design tokens, documentados no [DESIGN.md](DESIGN.md)
- Fontes Geist e ícones Tabler, servidos pelo próprio site
- ESLint e Prettier
- GitHub Actions e GitHub Pages
- Lighthouse CI, que reprova a CI se acessibilidade ou SEO ficarem abaixo de 100

## Estrutura

```text
.github/workflows/       # CI (lint, tipos, Lighthouse) e deploy no GitHub Pages
public/                  # Favicons, imagem de compartilhamento, manifest e robots.txt
src/
├── assets/works/        # Prints dos sistemas (16:10), otimizados no build
├── components/
│   ├── layout/          # Rodapé
│   ├── open-source/     # Lista de repositórios do GitHub
│   ├── profile/         # Coluna de apresentação: foto, bio, botões e redes
│   ├── research/        # Artigos publicados
│   ├── ui/              # Peças reutilizáveis: botão, selo de status, título de seção, idioma
│   └── works/           # Cartões dos sistemas
├── config/site.ts       # Título, cor da barra do navegador e imagem de compartilhamento
├── content/
│   ├── publications/    # Um arquivo YAML por artigo
│   └── works/           # Um arquivo YAML por sistema
├── content.config.ts    # Esquema das coleções (sistemas, artigos e repositórios)
├── data/                # Perfil, redes sociais e descrições dos repositórios
├── i18n/                # Idiomas e textos da interface
├── layouts/             # <head> com SEO, Open Graph e idiomas alternativos
├── lib/github/          # Cliente da API do GitHub
├── loaders/             # Loader que busca os repositórios durante o build
├── pages/[...locale]/   # Página inicial, gerada uma vez por idioma
├── styles/              # Tokens e estilos globais
├── types/               # Tipos compartilhados
└── utils/               # Funções auxiliares
```

## Editando o conteúdo

| O que mudar                                     | Onde                                  |
| ----------------------------------------------- | ------------------------------------- |
| Sistemas (descrição, status, stack, ano, links) | `src/content/works/*.yaml`            |
| Print de um sistema                             | `src/assets/works/`                   |
| Artigos (título, autores, evento, link, resumo) | `src/content/publications/*.yaml`     |
| Nome, cargo, foto, e-mail, LinkedIn e Lattes    | `src/data/profile.ts`                 |
| Ícones de outros perfis (GitHub, Instagram)     | `src/data/social-links.ts`            |
| Descrição dos repositórios, por idioma          | `src/data/repository-descriptions.ts` |
| Bio, botões e demais textos, por idioma         | `src/i18n/ui.ts`                      |
| Cores, fontes e espaçamentos                    | `src/styles/tokens.css`               |

Um sistema novo é um arquivo YAML como este:

```yaml
name: WScan
order: 2 # posição na lista
status: live # live, development ou archived
image: ../../assets/works/wscan.png # opcional
stack: [Python/Django, PostgreSQL, Redis, React, Flutter]
year: 2026
private: false # true esconde os links e mostra um cadeado
description:
  pt-br: Correção automática de provas pelo celular, a partir da foto do cartão-resposta.
  en: Automatic test grading from a phone photo of the answer sheet.
links:
  - type: website # website, repository, google-play ou app-store
    url: https://wscan.com.br/
```

Sem `image`, o cartão aparece só com o texto. O print deve ser de uma tela do sistema, em 16:10
(1440×900, por exemplo).

Um artigo é um arquivo YAML em `src/content/publications/`:

```yaml
title: A Shap-Guided Diagnostic Framework for Post-Drift Analysis in Network Intrusion Detection Systems
order: 1
role: first-author # first-author vira um cartão; coauthor, uma linha curta abaixo dele
authors: [Gabriel R. P. Costa, Ana V. D. Carvalho]
venue: CLEI
year: 2026
location: # opcional
  pt-br: Cidade do México
  en: Mexico City
publisher: IEEE # opcional
url: https://ieeexplore.ieee.org/abstract/document/11808720
summary: # opcional; aparece só nos de primeira autoria
  pt-br: Resumo em linguagem simples.
  en: Plain-language summary.
```

A seção **Código aberto** vem dos repositórios fixados no meu perfil do GitHub. Para mudar o que
aparece, é só fixar ou desafixar repositórios lá. A descrição exibida vem de
`src/data/repository-descriptions.ts`; um repositório sem entrada lá usa o texto do GitHub. O site é
reconstruído a cada push e toda segunda-feira.

## Rodando localmente

Requer o Node.js da versão em `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Sem token, a seção Código aberto mostra os repositórios atualizados mais recentemente. Para ver os
fixados, defina `GITHUB_TOKEN` (veja `.env.example`):

```bash
GITHUB_TOKEN=$(gh auth token) npm run dev
```

| Comando                | O que faz                                    |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento                  |
| `npm run build`        | Checa os tipos e gera o site em `dist/`      |
| `npm run preview`      | Serve o build localmente                     |
| `npm run lint`         | ESLint                                       |
| `npm run format`       | Formata o código com Prettier                |
| `npm run format:check` | Confere a formatação sem alterar os arquivos |
| `npm run check`        | Checagem de tipos do Astro                   |

## Créditos

- Fonte [Geist](https://vercel.com/font) (SIL Open Font License)
- Ícones [Tabler](https://tabler.io/icons) (MIT)

## Licença

MIT. Veja o arquivo [LICENSE](LICENSE).
