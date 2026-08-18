# Capannone Pizzaria Artesanal — Site

Site institucional premium para pizzaria artesanal (Jarinu-SP), com cardápio completo,
pedidos via WhatsApp, avaliações, mapa e SEO local. 100% estático — HTML, CSS e JS puros,
sem build e sem dependências.

## Rodar localmente

```bash
python -m http.server 5505 --directory .
```

Abra http://localhost:5505. (Ou simplesmente abra `index.html` no navegador.)

## Publicar

Arraste a pasta no Netlify / Vercel / GitHub Pages — funciona sem configuração.

## O que personalizar antes de entregar

- **Depoimentos** (`index.html`, seção `#avaliacoes`): substituir pelos comentários reais do
  Google Maps da pizzaria.
- **Instagram** (`index.html`, rodapé): trocar o link genérico pelo perfil real.
- **Fotos de ambiente** (hero e seção Experiência): são do Unsplash (placeholders) — trocar
  pelas fotos reais do salão/forno quando disponíveis.
- **Cardápio e preços** (`js/script.js`): dados extraídos do cardápio digital oficial em
  ago/2026 — conferir antes de publicar.
- **Domínio**: ao publicar, adicionar `<link rel="canonical">` e `og:url` no `<head>`.

## Dados reais já incluídos

- Logo oficial e **112 fotos reais** do cardápio digital (`img/`): todas as pizzas salgadas
  e doces, bebidas, cervejas e vinhos
- Endereço: Av. Vereador João Pedro Ferraz, 1763 — Esplanada do Carmo, Jarinu-SP
- WhatsApp/telefone: (11) 94463-3293 (todos os botões já apontam para `wa.me`)
- Horário: ter. a dom., 18h–23h (seg. fechado)
- Cardápio completo: 45 pizzas salgadas, 19 doces, 10 bordas, 25 bebidas, 4 cervejas e 16 vinhos
- Programa **Capannone Fidelidade** (recompensas a partir de 540 pontos), com seção própria
- Schema.org `Restaurant` (JSON-LD) com geolocalização e horários para SEO local
