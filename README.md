# Mini Portfólio

Este é o meu mini portfólio online, no estilo de um cartão de perfil do Discord, com minhas redes sociais e os projetos fixados no meu GitHub. Disponível em português e inglês.

🔗 **https://rochapaesc.github.io/MiniPortfolio/**

## 🚀 Tecnologias

- [Astro](https://astro.build) (site estático, sem JavaScript no navegador)
- TypeScript
- CSS com design tokens
- ESLint e Prettier
- GitHub Actions + GitHub Pages
- Lighthouse CI (acessibilidade e SEO nota 100 obrigatória)

## 🗂️ Estrutura

```text
src/
├── assets/          # Ícones e imagens processados no build
├── components/
│   ├── profile/     # Partes do cartão de perfil
│   ├── projects/    # Cartões de repositórios do GitHub
│   └── ui/          # Componentes genéricos reutilizáveis (abas, links...)
├── config/          # Metadados do site (título, descrição, idioma)
├── content/         # Textos do perfil em Markdown, um diretório por idioma
├── data/            # Dados do perfil e links das redes sociais
├── i18n/            # Idiomas e textos da interface traduzidos
├── layouts/         # Estrutura base das páginas (<head>, etc.)
├── lib/             # Integrações (API do GitHub, plugins de Markdown)
├── loaders/         # Loaders de content collections (repositórios do GitHub)
├── pages/           # Rotas do site
├── styles/          # Estilos globais e tokens
├── types/           # Tipos TypeScript compartilhados
└── utils/           # Funções utilitárias
```

Para alterar o conteúdo, basta editar:

- `src/data/profile.ts`: nome, cargo, avatar e banner
- `src/data/social-links.ts`: links das redes sociais
- `src/content/sections/<idioma>/*.md`: seções de texto ("Sobre mim", "Nota"...)
- `src/i18n/ui.ts`: textos da interface (abas, botões, textos alternativos) em cada idioma

A aba **Projetos** é gerada no build a partir dos repositórios fixados no perfil do GitHub. Para mudar o que aparece, basta fixar ou desafixar repositórios no GitHub. O site é reconstruído a cada push e toda segunda-feira, então as mudanças aparecem sozinhas.

## 💻 Rodando localmente

Requer Node.js na versão do arquivo `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Sem token, a aba Projetos mostra os repositórios atualizados mais recentemente. Para ver os fixados, defina `GITHUB_TOKEN` (veja `.env.example`):

```bash
GITHUB_TOKEN=$(gh auth token) npm run dev
```

| Comando                | Ação                                   |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento            |
| `npm run build`        | Checagem de tipos e build para `dist/` |
| `npm run preview`      | Serve o build localmente               |
| `npm run lint`         | ESLint                                 |
| `npm run format`       | Formata o código com Prettier          |
| `npm run format:check` | Verifica a formatação                  |
| `npm run check`        | Checagem de tipos do Astro             |

## 🙏 Créditos

- Animação da cobrinha gerada com [Platane/snk](https://github.com/Platane/snk)
- Favicon baseado no [Twemoji](https://github.com/twitter/twemoji) (CC-BY 4.0)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.
