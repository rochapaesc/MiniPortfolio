# Mini Portfólio

Meu cartão de visitas na web: os sistemas que coloquei no ar, meus repositórios de código aberto e
meus contatos, em uma página só. Funciona bem no celular, segue o tema claro ou escuro do sistema e
tem versão em português e em inglês.

**https://rochapaesc.github.io/MiniPortfolio/**

## Tecnologias

- [Astro](https://astro.build): site estático, sem JavaScript no navegador
- TypeScript
- CSS puro com design tokens, documentados no [DESIGN.md](DESIGN.md)
- Fontes Geist e ícones Tabler, servidos pelo próprio site
- ESLint e Prettier
- GitHub Actions e GitHub Pages
- Lighthouse CI: a CI falha se acessibilidade ou SEO ficarem abaixo de 100

## Estrutura

```text
.github/workflows/       # CI (lint, tipos, Lighthouse) e deploy no GitHub Pages
public/                  # Favicons, manifest e robots.txt, copiados sem alteração
src/
├── assets/works/        # Prints dos sistemas (16:10), otimizados no build
├── components/
│   ├── layout/          # Rodapé
│   ├── open-source/     # Lista de repositórios e animação da cobrinha
│   ├── profile/         # Coluna de apresentação: foto, bio, botões e redes
│   ├── ui/              # Peças reutilizáveis: botão, selo de status, título de seção, idioma
│   └── works/           # Cartões dos sistemas
├── config/site.ts       # Título, cor da barra do navegador e imagem de compartilhamento
├── content/works/       # Um arquivo YAML por sistema
├── content.config.ts    # Esquema das coleções (sistemas e repositórios)
├── data/                # Perfil e redes sociais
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

| O que mudar                                     | Onde                       |
| ----------------------------------------------- | -------------------------- |
| Sistemas (descrição, status, stack, ano, links) | `src/content/works/*.yaml` |
| Print de um sistema                             | `src/assets/works/`        |
| Nome, cargo, foto, e-mail e currículo           | `src/data/profile.ts`      |
| Redes sociais                                   | `src/data/social-links.ts` |
| Bio, botões e demais textos, por idioma         | `src/i18n/ui.ts`           |
| Cores, fontes e espaçamentos                    | `src/styles/tokens.css`    |

Um sistema novo é um arquivo YAML como este:

```yaml
name: WScan
order: 2 # posição na lista
featured: false # true ocupa a largura toda no desktop
status: live # live, development ou archived
image: ../../assets/works/wscan.png # opcional
role: Full-stack
stack: [Python/Django, PostgreSQL, React, Flutter]
year: 2026
private: false # true esconde os links e mostra um cadeado
description:
  pt-br: Correção automática de provas pelo celular, a partir da foto do cartão-resposta.
  en: Automatic test grading from a phone photo of the answer sheet.
links:
  - type: website # website, repository, google-play ou app-store
    url: https://wscan.com.br/
```

A seção **Código aberto** vem dos repositórios fixados no meu perfil do GitHub. Para mudar o que
aparece, é só fixar ou desafixar repositórios lá. O site é reconstruído a cada push e toda
segunda-feira.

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

- Animação da cobrinha gerada com [Platane/snk](https://github.com/Platane/snk)
- Favicon baseado no [Twemoji](https://github.com/twitter/twemoji) (CC-BY 4.0)

## Licença

MIT. Veja o arquivo [LICENSE](LICENSE).
