# PM Imports

Loja virtual com vitrine, carrinho, pedido pelo WhatsApp e painel do proprietário.
Nesta fase existe apenas o frontend.

## Como rodar

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes das regras de negócio |
| `npm run lint` | Verificação de código |
| `npm run build` | Checagem de tipos e versão de produção em `dist/` |

O painel fica em `/painel`, sem link na loja. Defina o login em `.env.local`.

## Tecnologias

React, TypeScript, Vite, React Router, Zustand (estado) e CSS Modules.

## Organização

```
src/
  app/                rotas, cabeçalho e rodapé
  assets/brand/       fênix e logo
  features/
    catalog/          produtos, vitrine e página do produto
    cart/             carrinho
    checkout/         formulário e mensagem do WhatsApp
    auth/             login
    admin/            painel
    banner/           banner de ofertas
    info/             entrega, garantia, perguntas frequentes e Instagram
    settings/         número de WhatsApp
  shared/             componentes, funções e tema reutilizáveis
```

As cores ficam no início de `src/shared/styles/global.css`.

## Antes de publicar

Hoje os dados ficam **no navegador de quem usa**. Um produto cadastrado no painel
não aparece no aparelho dos clientes. Para isso é preciso um backend:

1. **Produtos:** implemente `ProductRepository`
   (`src/features/catalog/data/productRepository.ts`) com chamadas à API.
   Faça o mesmo com `bannerRepository`, `categoryStore` e `storeInfoStore`.
2. **Login:** troque `login` em `src/features/auth/authStore.ts` por autenticação
   no servidor. Variáveis `VITE_` são públicas e não protegem o painel.
3. **WhatsApp:** defina `VITE_WHATSAPP_NUMBER` ou salve a configuração na API.
4. **Hospedagem:** o `vercel.json` já redireciona as rotas para `index.html`. No Vercel, cadastre as
   variáveis do `.env.example` em Settings > Environment Variables.
