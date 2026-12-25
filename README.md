# Melhora Aqui

Página institucional estática em português. O HTML traz o conteúdo inicial, com ícones Lucide inseridos durante o build. O TypeScript controla o carrossel, a demonstração das etapas e o simulador de pontos. O contato ocorre no WhatsApp. Não há cadastro nem consulta de saldo no servidor do site.

## Desenvolvimento

Com Node 24, execute `npm ci`, depois `npm run dev`. Para produção, execute `npm run build` (inclui verificação de tipos) e confira `dist` com `npm run preview`. O Nginx é necessário para testar os cabeçalhos, /healthz e a página 404.

- Ajuste o domínio com a variável de build `SITE_URL`, por padrão https://www.melhoraaqui.com.br/. Ela alimenta o endereço canônico, compartilhamento, sitemap e robots.
- O contato em vite.config.ts e a tabela em index.html vêm da versão anterior. Os quatro valores são opções individuais, sem interpolação. Confirme a operação do número e as condições comerciais com a equipe antes de divulgar.
- Os links anteriores de termos e privacidade apontavam para #. Até que existam URLs oficiais, o visitante pode pedir os documentos pelo WhatsApp.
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
| Transferência | 576.305 bytes | 187.198 bytes |

Testados em Chromium os tamanhos 320, 360, 390, 430, 768, 1024, 1280, 1440 e 1920 px, mais 568×320 e 844×390. Verificados controles, gesto de deslizar, rotação automática, redução de movimento, menu, âncoras, destinos externos, faixas de troca, acordeões, ícones, sitemap, robots, app-ads.txt, /healthz e 404. O axe não apontou violações na verificação inicial de 390 px. Revalidar no domínio em produção, inclusive INP com interações reais. A imagem Docker não foi executada no ambiente de desenvolvimento.
