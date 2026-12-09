# Site CDL Uberlândia (modelo)

Abra `index.html` no navegador. Todas as páginas funcionam direto do computador, sem servidor.

## Estrutura
- `index.html` é a home.
- Cada página interna fica em uma pasta com o endereço dela. Exemplo: `spc-e-credito/consulta-cpf-e-cnpj/index.html`.
- Há 72 páginas, seguindo o organograma: Quem somos, Soluções (7 grupos e seus subitens), SPC e crédito, Cursos e eventos, Notícias (editorias e um modelo de notícia), Fundação CDL, Associe-se, Vagas e as páginas de rodapé.
- `assets/css/site.css` e `assets/js/site.js` são compartilhados por todas as páginas.
- `assets/img/` guarda os logotipos, a foto do hero em WebP (800, 1280 e 1920 px), a imagem de compartilhamento e os ícones da aba.

## Pendências de conteúdo
- Textos entre [colchetes] são marcadores. Troque pelo conteúdo real.
- Datas de notícias, agenda e vagas são fictícias.
- Os depoimentos da home são fictícios.
- As fotos internas são do Unsplash e servem só como ilustração.
- Na diretoria, os círculos são espaços para as fotos reais.
- Links de WhatsApp, redes sociais e lojas: preencha em `CONFIG`, no início de `assets/js/site.js`. Enquanto o número de WhatsApp estiver vazio, os botões levam ao formulário de contato da home.

## Ao publicar
- Os links internos usam caminhos relativos terminados em `index.html` para funcionarem offline. No servidor, eles podem virar endereços limpos (`/solucoes/spc-e-credito`).
- Em `og:image`, coloque o endereço completo (https://...). Inclua `<link rel="canonical">` em cada página.
- Nos dados estruturados da home, acrescente `url`, `logo` e `sameAs` (redes sociais).
- Os formulários enviam via POST para `/contato`, `/newsletter`, `/enquete` e `/associe-se`. Ligue esses endereços ao back-end.
