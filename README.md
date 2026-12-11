# Mini Portfólio

Este é o meu mini portfólio online: um ponto de acesso rápido aos sistemas que já coloquei no ar, aos meus projetos de código aberto e aos meus contatos. Segue o tema claro ou escuro do sistema e está disponível em português e inglês.

🔗 **https://rochapaesc.github.io/MiniPortfolio/**

## 🚀 Tecnologias

- [Astro](https://astro.build) (site estático, sem JavaScript no navegador)
- TypeScript
- CSS com design tokens (veja o [DESIGN.md](DESIGN.md))
- ESLint e Prettier
- GitHub Actions + GitHub Pages
- Lighthouse CI (acessibilidade e SEO nota 100 obrigatória)

## 🗂️ Estrutura

```text
src/
├── assets/          # Prints dos trabalhos, otimizados no build
├── components/
│   ├── layout/      # Partes fixas da página (rodapé)
│   ├── open-source/ # Repositórios do GitHub e a cobrinha
│   ├── profile/     # Coluna de apresentação (foto, bio, contatos)
│   ├── ui/          # Componentes genéricos reutilizáveis (botões, selos...)
│   └── works/       # Cartões dos trabalhos
├── config/          # Metadados do site (título, descrição, idioma)
├── content/works/   # Um arquivo YAML por trabalho
├── data/            # Dados do perfil e links das redes sociais
├── i18n/            # Idiomas e textos da interface traduzidos
├── layouts/         # Estrutura base das páginas (<head>, etc.)
├── lib/             # Integrações (API do GitHub)
├── loaders/         # Loaders de content collections (repositórios do GitHub)
├── pages/           # Rotas do site
├── styles/          # Estilos globais e tokens
├── types/           # Tipos TypeScript compartilhados
└── utils/           # Funções utilitárias
```

Para alterar o conteúdo, basta editar:

- `src/content/works/*.yaml`: os trabalhos (nome, descrição em cada idioma, status, print, links). O print fica em `src/assets/works/`, em 16:10
- `src/data/profile.ts`: nome, cargo, avatar, e-mail de contato e currículo
- `src/data/social-links.ts`: links das redes sociais
- `src/i18n/ui.ts`: textos da interface (bio, botões, textos alternativos) em cada idioma

A seção **Código aberto** é gerada no build a partir dos repositórios fixados no perfil do GitHub. Para mudar o que aparece, basta fixar ou desafixar repositórios no GitHub. O site é reconstruído a cada push e toda segunda-feira, então as mudanças aparecem sozinhas.

## 💻 Rodando localmente

Requer Node.js na versão do arquivo `.nvmrc`.

```bash
nvm use
npm install
npm run dev
```

Sem token, a seção Código aberto mostra os repositórios atualizados mais recentemente. Para ver os fixados, defina `GITHUB_TOKEN` (veja `.env.example`):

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
