# Melhora Aqui

Site para consumidores. O conteúdo é HTML estático. O TypeScript controla o carrossel, as formas de pontuar, o simulador e a seleção de loja. No iOS e Android, a chamada de download abre a loja correspondente. Em computadores ou plataformas desconhecidas, um diálogo mostra ambas as lojas com QR Codes calculados durante o build. A seção #baixar permite a escolha manual mesmo sem JavaScript.

## Desenvolvimento

Com Node 24, execute `npm ci`, depois `npm run dev`. Para produção, execute `npm run build` (inclui verificação de tipos) e confira `dist` com `npm run preview`. O Nginx é necessário para testar os cabeçalhos, /healthz e a página 404.

- Ajuste o domínio com a variável de build `SITE_URL`, por padrão https://www.melhoraaqui.com.br/. Ela alimenta o endereço canônico, compartilhamento, sitemap e robots.
- Os endereços das lojas ficam em vite.config.ts. O link do iPhone foi mantido conforme solicitado, apesar de retornar HTTP 404 no teste. Verifique a disponibilidade antes de promover a versão iOS.
- O simulador usa R$ 0,01 por ponto e mínimo de 500 pontos. Confira as regras em https://empresa.melhoraaqui.com.br/termos e no app antes de alterar os valores.
- As marcas são as fornecidas no projeto. Fotos ilustrativas geradas para o site. As fontes locais SN Pro e Quicksand têm suas licenças em public.

## Coolify

Selecione o repositório e a branch que contém esta versão, escolha Dockerfile na raiz e configure a porta interna **80** (a versão anterior usava 3000). Use o domínio https://www.melhoraaqui.com.br e o caminho de verificação /healthz. O proxy do Coolify termina o TLS. Para testar com Docker localmente, execute `docker build -t melhora-aqui .` e `docker run --rm -p 8080:80 melhora-aqui`.

## Validação local

Lighthouse móvel em Chromium 158, uma execução por versão. Anterior em Nitro no commit 192eb9f e atual em Nginx 1.26.3 com porta local ajustada. A versão anterior retornou 404 nas três imagens do carrossel. O tempo de carregamento não representa uma comparação entre galerias completas.

| Indicador | Anterior | Atual |
| --- | ---: | ---: |
| Desempenho | 100 | 100 |
| Acessibilidade | 93 | 100 |
| Boas práticas | 96 | 100 |
| SEO | 92 | 100 |
| LCP | 1,37 s | 1,35 s |
| CLS | 0 | 0 |
| Transferência | 576.305 bytes | 184.893 bytes |

Testados em Chromium os tamanhos 320, 360, 390, 430, 768, 1024, 1280, 1440 e 1920 px, mais 568×320 e 844×390. Verificados controles, gesto de deslizar, rotação automática, redução de movimento, menu, âncoras, destinos externos, simulação de resgate, acordeões, ícones, sitemap, robots, app-ads.txt, /healthz e 404. O axe não apontou violações na verificação inicial de 390 px. Testados os destinos dos cinco botões em perfis simulados de iPhone, iPad e Android e decodificados os dois QR Codes. Revalidar no domínio em produção, inclusive INP com interações reais. A imagem Docker não foi executada no ambiente de desenvolvimento.
