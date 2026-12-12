import { describe, expect, it } from 'vitest';
import { extractKnowledgeFaqs } from './knowledge-faq-parser';

const STANDARD_MD = `
# Titulo

## Perguntas Frequentes

### Pergunta 1?
Resposta da primeira pergunta.

### Pergunta 2?
Resposta da segunda pergunta.
`;

describe('knowledge-faq-parser', () => {
  describe('extracao basica', () => {
    it('extrai FAQs de secao Perguntas Frequentes com formato padrao', () => {
      const faqs = extractKnowledgeFaqs(STANDARD_MD);
      expect(faqs).toHaveLength(2);
      expect(faqs[0]?.question).toBe('Pergunta 1?');
      expect(faqs[0]?.answer).toBe('Resposta da primeira pergunta.');
      expect(faqs[1]?.question).toBe('Pergunta 2?');
      expect(faqs[1]?.answer).toBe('Resposta da segunda pergunta.');
    });

    it('retorna array vazio quando nao ha secao Perguntas Frequentes', () => {
      expect(extractKnowledgeFaqs('# Titulo\n\n## Outra Secao\n\nConteudo.')).toHaveLength(0);
    });

    it('retorna array vazio quando secao existe mas sem perguntas', () => {
      expect(extractKnowledgeFaqs('## Perguntas Frequentes\n\nApenas texto.')).toHaveLength(0);
    });
  });

  describe('limpeza de formatacao', () => {
    it('ignora links markdown e formatacao nas perguntas e respostas', () => {
      const markdown = `
## Perguntas Frequentes

### **Pergunta** com *formatacao* e [link](http://exemplo.com)?
Resposta com **negrito** e _italico_.
`;
      const faqs = extractKnowledgeFaqs(markdown);
      expect(faqs).toHaveLength(1);
      expect(faqs[0]?.question).toBe('Pergunta com formatacao e link?');
      expect(faqs[0]?.answer).toBe('Resposta com negrito e italico.');
    });
  });

  describe('delimitacao de secao', () => {
    it('para na proxima secao h2', () => {
      const markdown = `
## Perguntas Frequentes

### Pergunta 1?
Resposta 1.

## Outra Secao

### Pergunta 2?
Resposta 2.
`;
      const faqs = extractKnowledgeFaqs(markdown);
      expect(faqs).toHaveLength(1);
      expect(faqs[0]?.question).toBe('Pergunta 1?');
    });
  });

  describe('respostas multi-linha', () => {
    it('lida com multiplas linhas na resposta', () => {
      const markdown = `
## Perguntas Frequentes

### Pergunta?
Linha 1
Linha 2
Linha 3
`;
      const faqs = extractKnowledgeFaqs(markdown);
      expect(faqs).toHaveLength(1);
      expect(faqs[0]?.answer).toBe('Linha 1 Linha 2 Linha 3');
    });
  });

  describe('filtragem de entradas invalidas', () => {
    it('filtra entradas com resposta vazia mas mantem pergunta valida com resposta', () => {
      const markdown = `
## Perguntas Frequentes

### ?
Resposta valida.

### Pergunta valida?
`;
      const faqs = extractKnowledgeFaqs(markdown);
      expect(faqs).toHaveLength(1);
      expect(faqs[0]?.question).toBe('?');
      expect(faqs[0]?.answer).toBe('Resposta valida.');
    });

    it('filtra entrada quando resposta eh vazia', () => {
      expect(extractKnowledgeFaqs('## Perguntas Frequentes\n\n### Pergunta valida?')).toHaveLength(0);
    });
  });

  describe('case sensitivity', () => {
    it('case-sensitive para secao Perguntas Frequentes', () => {
      const markdown = `
## perguntas frequentes

### Pergunta?
Resposta.
`;
      expect(extractKnowledgeFaqs(markdown)).toHaveLength(0);
    });

    it('aceita secao com "Perguntas Frequentes" exato', () => {
      expect(extractKnowledgeFaqs('## Perguntas Frequentes\n\n### Pergunta?\nResposta.')).toHaveLength(1);
    });
  });
});