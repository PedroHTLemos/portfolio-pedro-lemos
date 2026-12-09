# Portfólio · Pedro Torisu

Site pessoal com meus projetos, experiência, stack e cursos, em português e inglês. Cada projeto em destaque tem um estudo de caso com o problema, as decisões técnicas e os resultados medidos.

[pedrotorisu.com.br](https://pedrotorisu.com.br) · [English version](https://pedrotorisu.com.br/en)

> Este repositório é público para consulta do código. O conteúdo e o design são pessoais e não estão licenciados para reuso. Veja [Direitos autorais](#direitos-autorais).

![Prévia do portfólio de Pedro Torisu](public/og-preview.png)

## Destaques

- **Bilíngue por rota, não por estado.** O português fica em `/` e o inglês em `/en`, com URLs próprias para cada estudo de caso. Assim, cada idioma pode ser compartilhado e indexado separadamente.
- **Estudos de caso por projeto** em `/projetos/:slug`: RIdar, Orkest, API de Pedidos e Estoque, AsyncTask Hub e API Gateway.
- **SEO por página:** título, descrição, Open Graph, canonical e `hreflang` definidos em cada rota, com `sitemap.xml` cobrindo as duas versões.
- **Tema escuro e claro** sem piscar na primeira carga.
- **Sem layout shift na troca de fonte**, com fontes de reserva calibradas a partir de métricas publicadas.

## Stack

| Categoria | Tecnologia e versão |
|---|---|
| Interface | React 18.3.1 e TypeScript 5.9.3 |
| Build | Vite 5.4.21 |
| Rotas | React Router 7.18.5 |
| Estilo | Tailwind CSS 3.4.19 |
| Tipografia | Geist e Geist Mono (Fontsource 5.3.0), com métricas de `@capsizecss/metrics` 4.4.0 |
| Ícones | lucide-react 1.17.0 e simple-icons 16.37.0 |
| Hospedagem | Vercel, com domínio próprio |

## Sumário

- [Destaques](#destaques)
- [Stack](#stack)
- [Estrutura](#estrutura)
- [Decisões técnicas](#decisões-técnicas)
- [Direitos autorais](#direitos-autorais)

## Estrutura

```
src/
├── data/         Conteúdo do site: pt.ts e en.ts (textos), site.ts (dados comuns), types.ts
├── sections/     Seções da página inicial (Hero, Sobre, Projetos, Experiência, Stack, Cursos, Contato)
├── pages/        Página inicial, estudo de caso e 404
├── components/   Navbar, rodapé, cards, diagramas de fluxo e utilitários de interface
└── hooks/        Tema, SEO, seção ativa no menu e estado de rolagem
public/
├── projetos/     Prints usados nos estudos de caso
└── og-preview.png, sitemap.xml, robots.txt
```

## Decisões técnicas

### 1. Conteúdo separado da interface

Todo o texto fica em `src/data`, com um arquivo por idioma e um tipo compartilhado em `types.ts`. Os componentes não têm texto fixo. Atualizar um projeto ou adicionar um curso é uma mudança de dados, e o TypeScript acusa quando uma tradução fica faltando.

### 2. Idioma na URL

O idioma é definido pela rota (`/` e `/en`), não por uma preferência guardada no navegador. Um link em inglês abre sempre em inglês, e os buscadores enxergam duas versões distintas, ligadas por `hreflang`.

### 3. SEO em uma aplicação de página única

Como o site é uma SPA, um hook (`useSeo`) atualiza título, descrição, Open Graph, canonical e alternates de idioma a cada troca de rota. O `vercel.json` redireciona todas as rotas para o `index.html`, para que o acesso direto a um estudo de caso funcione.

### 4. Tema aplicado antes da renderização

Um script curto no `index.html` lê o tema salvo e aplica a classe `dark` antes de o React carregar. Isso evita o flash de tema claro na primeira carga. O padrão é o tema escuro.

### 5. Fontes de reserva calibradas

Enquanto a Geist carrega, o navegador usa Arial e Courier New ajustadas com `size-adjust` e overrides de ascent, descent e line gap. Os valores foram calculados por um script (`scripts/fallback-metrics.mjs`) a partir das métricas publicadas de cada fonte e ficam fixos no CSS. Assim, o texto não muda de tamanho quando a fonte final chega.

### 6. Acessibilidade

As animações respeitam `prefers-reduced-motion`: com a preferência ativa, o conteúdo aparece sem transição. Links externos abrem em nova aba e avisam isso aos leitores de tela.

## Direitos autorais

Copyright (c) 2026 Pedro Henrique Torisu Lemos. Todos os direitos reservados.

O código está disponível apenas para consulta. Textos, imagens, design e código deste repositório não podem ser copiados, modificados ou redistribuídos sem autorização. Veja [LICENSE](LICENSE).
