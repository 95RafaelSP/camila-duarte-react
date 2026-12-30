# Camila Duarte | Advocacia de Família e Sucessões

Exportação do projeto React da landing page editorial de Camila Duarte.

## Stack

- React 19 + TypeScript
- TanStack Start / TanStack Router
- Tailwind CSS 4
- Framer Motion
- Radix UI / shadcn
- Vitest + Testing Library

## Rodar localmente

Com [Node.js](https://nodejs.org) (e npm) instalado:

```sh
npm install
npm run dev
```

Para gerar a versão de produção:

```sh
npm run build
npm run preview
```

Para executar os testes:

```sh
npm run test
```

## Estrutura principal

- `src/components/landing/`: seções, mapa, animações e formulário demonstrativo.
- `src/components/ui/`: componentes de interface reutilizáveis.
- `src/routes/`: entrada da página e configuração do documento.
- `src/assets/`: fotografias WebP locais usadas pela página.
- `src/styles.css`: tokens de cores, tipografia e estilos globais.

## Observações

O formulário é apenas uma interação visual de demonstração: não envia nem armazena dados. As avaliações e o registro profissional exibidos são demonstrativos. As fotografias estão incluídas localmente para que a exportação não dependa das URLs temporárias da prévia.
