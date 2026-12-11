# Mini Portfólio

Este é o meu mini portfólio online, no estilo de um cartão de perfil, onde compartilho links para as minhas redes sociais.

🔗 **https://rochapaesc.github.io/MiniPortfolio/**

## 🚀 Tecnologias

- [Astro](https://astro.build) (site estático, sem JavaScript no navegador)
- TypeScript
- CSS com design tokens
- ESLint e Prettier
- GitHub Actions + GitHub Pages

## 🗂️ Estrutura

```text
src/
├── assets/          # Ícones e imagens processados no build
├── components/
│   ├── profile/     # Partes do cartão de perfil
│   └── ui/          # Componentes genéricos reutilizáveis
├── config/          # Metadados do site (título, descrição, idioma)
├── content/         # Textos do perfil em Markdown
├── data/            # Dados do perfil e links das redes sociais
├── layouts/         # Estrutura base das páginas (<head>, etc.)
├── lib/             # Plugins e integrações (ex.: Markdown)
├── pages/           # Rotas do site
├── styles/          # Estilos globais e tokens
├── types/           # Tipos TypeScript compartilhados
└── utils/           # Funções utilitárias
```

Para alterar o conteúdo, basta editar:

- `src/data/profile.ts`: nome, cargo, avatar e banner
- `src/data/social-links.ts`: links das redes sociais
- `src/content/sections/*.md`: seções de texto ("Sobre mim", "Nota"...)

## 💻 Rodando localmente

Requer Node.js na versão do arquivo `.nvmrc`.

```bash
nvm use
npm install
npm run dev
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
