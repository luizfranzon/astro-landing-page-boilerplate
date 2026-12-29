import type { Dictionary } from './en.ts';

const ptBr: Dictionary = {
  nav: {
    home: 'Início',
    faq: 'Perguntas frequentes',
    mainLabel: 'Principal',
    footerLabel: 'Rodapé',
    languageLabel: 'Idioma',
  },
  home: {
    description: 'Substitua por uma ou duas frases sobre o produto e para quem ele é.',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      { question: 'Substitua por uma pergunta comum?', answer: 'Substitua por uma resposta curta e direta.' },
      { question: 'Substitua por outra pergunta?', answer: 'Substitua por uma resposta curta e direta.' },
    ],
  },
  notFound: {
    title: 'Página não encontrada',
    description: 'A página que você procura não existe ou mudou de endereço.',
    back: 'Voltar ao início',
  },
};

export default ptBr;
