# Quadro Fechado Pro

Página de vendas do **Quadro Fechado Pro**: monte o quadro, mostre ao cliente e feche a obra antes de pegar na ferramenta. Mercado Brasil, copy em pt-BR.

Site estático (HTML, CSS e JS). Ainda não publicado — o repositório e o deploy na Vercel ficam pendentes da confirmação do Otávio.

## Arquivos

- `index.html` — página completa, seção a seção
- `styles.css` — visual (preto, dourado `#F0C000`, branco, vermelho de dor, verde de confirmação)
- `funnel.js` — links de checkout, WhatsApp, UTMs e `InitiateCheckout`
- `img/` — 25 imagens da página (não existe `img-24`) + imagem de compartilhamento (`og.jpg`)

## Links de checkout (trocar SÓ em `funnel.js`, no topo)

| Constante | Placeholder | Onde aparece |
|---|---|---|
| `CHECKOUT.SIMPLES` | `#oferta` | botão do Pacote Simples |
| `CHECKOUT.COMPLETO` | `#oferta` | botão do Pacote Completo |

Cole a URL completa do checkout (Mivvo ou outra plataforma) no lugar dos placeholders. Os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `src` e `sck` da URL atual são repassados automaticamente quando o checkout for uma URL `http(s)`.

Exemplo:

```js
var CHECKOUT = {
  SIMPLES:  "https://app.mivvo.com.br/checkout/COLE_O_ID_DO_SIMPLES",
  COMPLETO: "https://app.mivvo.com.br/checkout/COLE_O_ID_DO_COMPLETO"
};
```

## WhatsApp

O número ainda não foi definido. Em `funnel.js`, preencha `WHATSAPP_NUMBER` com DDI+DDD+número (só dígitos). A mensagem pré-preenchida já identifica o produto.

## Meta Pixel

O bloco do Pixel está comentado no `<head>` de `index.html`. Quando tiver o ID:

1. troque `PIXEL_ID` pelo número do pixel;
2. descomente o bloco;
3. o `InitiateCheckout` (R$ 10,00 no Simples e R$ 27,90 no Completo) já dispara no `funnel.js` quando o link de checkout for uma URL `http(s)`.

O evento de **Purchase** acontece no checkout da plataforma, não nesta página. Cole o mesmo ID do Pixel nas configurações do produto lá.

## O que esta página não tem

Não há contador, prazo nem data. A urgência real é: os 4 bônus entram só no Pacote Completo. A seção de especialista (S10) foi omitida de propósito: não há foto nem nome de um responsável real, e não se inventa depoimento.
