import type { LocalizedText } from '@/types/profile';

// Descrições próprias para os repositórios exibidos, nos dois idiomas, no lugar do texto do GitHub.
// A chave é o nome do repositório. Sem entrada aqui, o site usa a descrição do GitHub.
export const REPOSITORY_DESCRIPTIONS: Record<string, LocalizedText> = {
  MiniPortfolio: {
    'pt-br': 'Este site, feito em Astro, sem JavaScript no navegador.',
    en: 'This site, built with Astro and no client-side JavaScript.',
  },
  'shap-nids-post-drift': {
    'pt-br':
      'Código do artigo do CLEI 2026: diagnóstico com SHAP de detectores de intrusão que perdem precisão com ataques novos.',
    en: 'Code for the CLEI 2026 paper: SHAP-based diagnosis of intrusion detectors that lose accuracy as new attacks appear.',
  },
  'dev.duck': {
    'pt-br': 'Plataforma para publicar materiais de aula e código no IFPI, campus Corrente.',
    en: 'Platform for publishing course materials and code at IFPI, Corrente campus.',
  },
  fithub: {
    'pt-br':
      'Front-end do FitHub, app de medidas corporais e fichas de treino. Trabalho integrador da faculdade.',
    en: 'Front end of FitHub, an app for body measurements and workout plans. College capstone project.',
  },
  'fithub-api': {
    'pt-br': 'API do FitHub, em Python. Trabalho integrador da faculdade.',
    en: "FitHub's API, in Python. College capstone project.",
  },
};
