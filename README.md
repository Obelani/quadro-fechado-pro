# Eletricista de Elite

Página de vendas do **Eletricista de Elite**: monte o quadro, mostre ao cliente e feche a obra antes de pegar na ferramenta. Mercado Brasil, copy em pt-BR.

Site estático (HTML, CSS e JS). Ainda não publicado — o repositório e o deploy na Vercel ficam pendentes da confirmação do Otávio.

## Arquivos

- `index.html` — página completa, seção a seção
- `styles.css` — visual (preto, dourado `#F0C000`, branco, vermelho de dor, verde de confirmação)
- `funnel.js` — links de checkout, UTMs e `InitiateCheckout`
- `img/` — 24 imagens da página (não existem `img-24` nem o ícone de WhatsApp `img-26`, removido até haver número) + imagem de compartilhamento (`og.jpg`)

## Links de checkout (trocar SÓ em `funnel.js`, no topo)

| Constante | Placeholder | Onde aparece |
|---|---|---|
| `CHECKOUT.COMPLETO` | `https://app.mivvo.com.br/checkout/01a23403-0d43-7e78-8a16-6e5620013c54` | botão do Pacote Completo |

O link da Mivvo do Completo já está em `funnel.js`. Os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `src` e `sck` da URL atual são repassados automaticamente quando o checkout for uma URL `http(s)`.

Exemplo:

```js
var CHECKOUT = {
  COMPLETO: "https://app.mivvo.com.br/checkout/COLE_O_ID_DO_COMPLETO"
};
```

## Meta Pixel

O Pixel `2638318616608257` está instalado no `<head>` de `index.html` com o script oficial (`fbevents.js`), `fbq('init')`, `PageView` e o fallback `<noscript>`.

O `InitiateCheckout` (valor 47.90, moeda BRL, Pacote Completo) dispara no `funnel.js` no clique do botão de checkout, quando o link for uma URL `http(s)`.

O evento de **Purchase** acontece no checkout da plataforma, não nesta página. O mesmo ID do Pixel deve estar nas configurações do produto lá.

## O que esta página não tem

Não há contador, prazo nem data. Há um único plano, o Completo, a R$ 47,90, com os 4 bônus inclusos. A seção de especialista (S10) foi omitida de propósito: não há foto nem nome de um responsável real, e não se inventa depoimento.
