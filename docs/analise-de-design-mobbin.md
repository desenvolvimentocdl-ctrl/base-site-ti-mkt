# Análise de design: referências Mobbin e melhorias propostas

Site CDL Uberlândia, 72 páginas. Este documento é **só diagnóstico e proposta**: nenhuma alteração foi feita no site.

Regras seguidas:
- **Conteúdo intocado.** Nenhum texto, título, número ou link foi alterado ou inventado. Onde uma ideia depende de conteúdo que ainda não existe (ex.: fotos reais), isso está marcado como **depende de conteúdo**.
- **Mesmas cores.** Só os tokens atuais: `--c-deep #071A33`, `--c-deeper #04111F`, `--c-navy #103B70`, `--c-blue #1769AA`, `--c-sky #37A8D8`, `--c-white`, `--c-mist #F1F5FA`, `--c-muted #66758A`, `--c-line #DCE5F0`, `--c-text #0D2340` (mais o verde do WhatsApp, que já existe).

---

## 1. Por que o site parece genérico hoje

Observado nos prints de desktop (1366 px) e celular (iPhone 13):

1. **Uma única fórmula repetida.** Faixa azul-marinho de título → grade de cards azuis com seta → faixa "Fale com um consultor" → rodapé. Isso se repete em ~60 das 72 páginas. O visitante não percebe que mudou de seção.
2. **Todos os cards são iguais.** Os 8 desafios da home, os 7 grupos de Soluções e os cards de "Conheça a CDL" usam o mesmo bloco azul com degradê, título, texto e seta no rodapé. Sem hierarquia: "SPC e crédito" pesa o mesmo que "CDL Menor Preço".
3. **Azul em excesso, sem respiro de contraste.** Hero, campanhas, cards, depoimentos, enquete, contato e rodapé são todos variações de marinho. O `--c-sky` (o tom mais vivo da paleta) quase só aparece em palavras destacadas.
4. **A tipografia não trabalha.** Manrope é boa, mas está sempre no mesmo papel (título grande + parágrafo). Não há escala dramática, números em destaque nem contraste de peso.
5. **Animação única e previsível.** Só existe "surgir de baixo" (`data-reveal`, 38 elementos na home) e um parallax discreto. Tudo entra igual, então nada chama atenção.
6. **Topo de página interna sem identidade.** O `page-hero` é uma faixa marinho vazia com breadcrumb e título. Em páginas de produto ele ocupa ~260 px sem dizer nada além do nome.
7. **Números importantes desperdiçados.** "+3.500", "50 anos" e "Top 5" ficam num cartão branco pequeno, sobreposto ao hero. No celular viram uma pilha alta que empurra o conteúdo.
8. **Celular.** O botão flutuante do WhatsApp cobre o parágrafo do hero; o texto do hero tem 8 linhas antes do primeiro botão.

---

## 2. Direção proposta: "rede de empresas"

O conceito do conteúdo já existe: *"a maior comunidade de empresas da cidade"*, *"Ninguém cresce sozinho"*. A proposta é transformar isso em linguagem visual, sem inventar nada:

- **Linhas e nós.** Um motivo gráfico leve (linhas finas `--c-sky` a 20–30 % de opacidade, pontos nas interseções) que liga elementos: cards, números, etapas. É a "rede" de associados desenhada. Feito em SVG inline ou CSS, sem imagem.
- **Contraste claro × escuro como ritmo.** Alternar seções `--c-white`/`--c-mist` com seções `--c-deep`, em vez de quase tudo escuro. O escuro fica reservado a momentos de peso (hero, números, chamada final).
- **Tipografia como imagem.** Títulos muito grandes, números gigantes e palavras-chave em `--c-sky`, no lugar de fotos genéricas (que ainda são de banco de imagens).
- **Movimento com propósito.** Cada tipo de conteúdo ganha um movimento próprio (contar, revelar linha, deslizar, fixar), e não o mesmo fade em tudo.

---

## 3. Sistema global (vale para as 72 páginas)

### 3.1 Cabeçalho
Referências: [Ada](https://mobbin.com/sites/sections/40eaa33f-a818-4076-aaa0-d6e5b87dd195), [Superpower](https://mobbin.com/sites/sections/fd1d68ec-2da8-4764-aaa6-0393692ac0ee), [Miro](https://mobbin.com/sites/sections/122ad873-4b3c-4d18-9862-25a3bdce20cc)
- Cabeçalho em **"pílula" flutuante** (fundo `--c-deep` a 80 % com `backdrop-filter: blur`), afastado 12 px do topo. Ao rolar para baixo ele encolhe; ao rolar para cima reaparece.
- A barra superior (telefone, Acesse o SPC, Área do associado) some ao rolar, mantendo só a pílula.
- Item ativo marcado por um ponto `--c-sky` abaixo do texto, não só por cor.

### 3.2 Mega menu (já existe, falta hierarquia)
Referência: [Jasper](https://mobbin.com/sites/sections/47927a0a-f9b9-4a5b-82b0-ec3c7970a14e)
- Hoje é uma lista branca plana. Proposta: coluna da esquerda escura (`--c-deep`) com o título do grupo e "Ver todas as soluções"; colunas à direita com os grupos já existentes.
- Ao passar o mouse num link, um **indicador desliza** até ele (uma barra `--c-sky` que acompanha o item, animada com `transform`).
- Abertura com `clip-path` de cima para baixo (180 ms) no lugar do aparecimento seco.

### 3.3 Topo das páginas internas (`page-hero`)
Referências: [Mews](https://mobbin.com/sites/sections/8b7d9d81-339d-4b24-a381-476d6d1b347f), [ElevenLabs](https://mobbin.com/sites/sections/6d7e207f-502b-4e2e-8225-008d3782dbbb)
- Título em escala muito maior, alinhado à esquerda, com o rótulo da seção (ex.: "SPC E CRÉDITO") como sobrescrito pequeno.
- **Fundo claro** (`--c-mist`) nas páginas de produto, com o motivo de linhas da rede ao fundo. O escuro fica para hubs e home. Isso por si só já diferencia "estou num hub" de "estou num produto".
- O resumo existente (ex.: "[Resumo de Auditório em uma frase]") sobe para o lado direito do título, em duas colunas no desktop.
- Título entra com **revelação por máscara** (linha por linha, de baixo para cima dentro de um `overflow:hidden`).

### 3.4 Faixa final "Fale com um consultor da CDL Uberlândia"
Referências: [Impossible Foods](https://mobbin.com/sites/sections/d57d01c4-90c2-419f-94a7-fa3217ba9e00), [Craft Agency](https://mobbin.com/sites/sections/093daad4-fbb6-402b-8d80-9c3b63a2c30e)
- Hoje é uma faixa azul com título e dois botões, idêntica em 70 páginas. Proposta: título em tamanho de display, centralizado, ocupando a largura; os dois botões abaixo.
- O título "acende" palavra por palavra conforme entra na tela (opacidade 0,3 → 1, ligada ao scroll).

### 3.5 Rodapé
Referências: [Zellerfeld](https://mobbin.com/sites/sections/18df6730-6569-49da-9c23-3bee32fbe638), [Popcorn](https://mobbin.com/sites/sections/0a3bd95b-7f84-40d7-a953-ff810697f798), [Cosmos](https://mobbin.com/sites/sections/277145c1-b152-4185-ba3a-5568988cc33a)
- Manter as colunas e todos os links atuais. Acrescentar, no fim, o **logotipo CDL em tamanho gigante** (largura total, cortado na base), em `--c-navy` sobre `--c-deeper`. Usa o arquivo `logo-cdl-branca.png` já existente (idealmente convertido em SVG).
- O logotipo sobe alguns pixels ao chegar no fim da página (parallax só com `transform`).

### 3.6 Botão flutuante do WhatsApp
- No celular, reduzir para só o ícone (56 px) e **escondê-lo enquanto o hero estiver visível**, para não cobrir o texto. Aparece depois do primeiro scroll.

### 3.7 Cards
- Criar **três níveis** em vez de um: destaque (grande, escuro), padrão (claro, borda `--c-line`) e lista (linha de texto com seta). Usar o nível certo conforme a importância.
- Hover: a seta avança 4 px e a borda acende em `--c-sky`; o card não "pula" (evitar `translateY` + sombra pesada em todos).

### 3.8 Tipografia
- Manter Manrope. Ampliar a escala: display até ~6 rem no desktop para números e títulos de seção principais.
- Números com `font-variant-numeric: tabular-nums` (contadores não "tremem").
- **Hospedar a fonte localmente** (WOFF2, só os pesos usados e subconjunto latino). Hoje vem do Google Fonts: é uma requisição externa a menos e evita troca de fonte visível.

---

## 4. Página a página (por modelo)

### 4.1 Home (`index.html`)

| Seção atual | Proposta | Referência |
|---|---|---|
| **Hero** (foto do empresário + texto) | Título em escala maior ocupando ~60 % da largura; "empresas da cidade" em `--c-sky` com **sublinhado desenhado** (SVG `stroke-dashoffset`) ao carregar. Foto mantida, recortada num formato arredondado com uma linha da "rede" saindo dela. Parágrafo longo encurtado visualmente: mostrar o subtítulo e deixar o parágrafo em corpo menor abaixo dos botões no celular. | [Shopify Learn](https://mobbin.com/sites/sections/5b35c5a5-a003-4df4-b86f-a7722ee70c69), [Square](https://mobbin.com/sites/sections/68afe8ce-0f12-481e-abef-63aa28f25d80) |
| **Números** (+3.500 / 50 anos / Top 5) | Sair do cartão branco. Seção própria em `--c-deep`, três células com borda fina, **número gigante alinhado na base** e a legenda acima. Contadores animam de 0 até o valor quando entram na tela (só o "3.500" e o "50" contam; "Top 5" revela o "5" com giro de dígito). | [YLLW](https://mobbin.com/sites/sections/0d46242a-8fae-4e37-8baf-c13ac408bd2e), [Headspace](https://mobbin.com/sites/sections/5ee18360-cc11-41b6-8639-6f08d1408215) |
| **Carrossel de campanhas** | Manter funcionamento e acessibilidade (pausa já existe). Trocar a troca seca por **transição de máscara** (`clip-path` da esquerda) e barra de progresso no indicador ativo mostrando o tempo até o próximo slide. | — |
| **"Qual é o desafio da sua empresa hoje?"** (8 cards iguais) | O ponto mais forte para fugir do padrão. **Lista grande e interativa**: os 8 desafios em texto grande, um embaixo do outro, em cinza claro; o desafio em foco fica em `--c-deep` e, ao lado, um painel mostra o texto e o link da solução (o conteúdo atual de cada card). No celular vira acordeão. Mesmo conteúdo, zero card repetido. | [Superpower](https://mobbin.com/sites/sections/fd1d68ec-2da8-4764-aaa6-0393692ac0ee), [Ploy](https://mobbin.com/sites/sections/2c493008-c3a6-42fc-b5a9-ed736484cb85), [Amplemarket](https://mobbin.com/sites/sections/85de217d-baba-4edb-8805-3d2a76f2244b) |
| **"Ninguém cresce sozinho"** (4 cards brancos) | Seção clara com o diagrama da **rede**: os 4 pilares (Soluções, Relacionamento, Representatividade, Responsabilidade social) como nós ligados por linhas que se desenham ao rolar (`stroke-dashoffset` ligado ao scroll). O título à esquerda fica fixo (`position: sticky`) enquanto os pilares passam. | [Eventbrite (órbitas)](https://mobbin.com/sites/sections/dc2344b8-a6ce-46d6-a09b-4a3e6efe91f1) |
| **Depoimentos** | Cards com borda fina sobre `--c-deep`, citação em tipografia maior, rolagem horizontal com *scroll-snap* (arrastar no celular). O rótulo atual (MENOS INADIMPLÊNCIA etc.) vira o destaque de cada card. **Depende de conteúdo:** os depoimentos e as fotos ainda são fictícios (ver LEIAME). | [Granola](https://mobbin.com/sites/sections/8e31bba8-7ae6-4805-b1ce-4ce8ec441a7c), [Apollo](https://mobbin.com/sites/sections/2bed5aa3-c04b-4f2c-a61b-df0be81810d1) |
| **Notícias + Cursos e eventos** | Notícias em layout editorial: destaque grande à esquerda, as demais como **lista com linha divisória** à direita (sem imagem repetida). Cursos e eventos como **linha do tempo vertical** com a data em bloco. | [Mural](https://mobbin.com/sites/sections/30b7fa31-8800-4cdd-9033-849c86a17d91), [TheyDo](https://mobbin.com/sites/sections/6f505ab8-4317-4a05-b094-e1c830da5975) |
| **Enquete** | Ao votar, as opções viram **barras que crescem** até o percentual (animação de `scaleX`). Mantém o formulário atual; a animação só roda quando houver resultado do back-end. | — |
| **Contato comercial** | Formulário mantido. Campos com rótulo flutuante e foco destacado em `--c-sky`; botão com estado de carregamento. | — |
| **Newsletter / App / Redes** | App CDL ganha um bloco próprio com **QR code** ao lado dos botões das lojas (útil no desktop). Newsletter e redes em linha mais compacta. | [ElevenLabs](https://mobbin.com/sites/sections/0c19121c-1011-49e4-99b7-9569cc45fd0a) |
| **Faixa contínua (novo, opcional)** | Uma faixa fina rolando com os **nomes das soluções que já existem** (SPC e crédito · Certificado digital · Soluções em saúde · CDL Gestão …), cada um com link. Pausa no hover e com movimento reduzido. | [Ramp](https://mobbin.com/sites/sections/c224c647-a876-44fc-ad18-ac01acee3004) |

### 4.2 Hubs: Soluções, Cursos e eventos, Fundação CDL, Vagas, Quem somos
Modelo `card-grid` (5 páginas).
- Substituir a grade uniforme por **bento**: 1 card grande (o primeiro item da lista atual) + cards médios + itens em lista. A ordem e os textos continuam os mesmos.
- Em **Soluções**, reaproveitar o componente de "lista interativa" da home para os 7 grupos, o que dá consistência e diferencia do resto.
- Em **Quem somos**, os números ganham o mesmo tratamento gigante da home, e "Conheça a CDL" (Nosso impacto, Diretoria) vira dois blocos largos lado a lado em vez de dois cards pequenos que deixam metade da linha vazia.

Referências: [Windsurf](https://mobbin.com/sites/sections/578c6a44-919f-4628-8573-42ba22a389d7), [Melius](https://mobbin.com/sites/sections/89b9c1bd-4937-454f-86a7-1c9e78d4dc89), [Attio](https://mobbin.com/sites/sections/9038df26-d13c-4c95-98d5-62ba4fd5fad3)

### 4.3 Grupos de soluções: SPC e crédito, Certificado digital, Saúde, CDL Gestão, CDL Mídia, Recrutamento, Rede de Descontos, Espaços
Modelo `media-grid` (8 páginas).
- Os subprodutos de cada grupo como **abas/lista lateral** com prévia do conteúdo ao lado, no lugar de cards com imagem de banco.
- Numeração discreta (01, 02, 03) antes de cada subproduto, para dar sensação de catálogo organizado.

Referências: [Airtable](https://mobbin.com/sites/sections/167edd07-5357-4149-ad18-b42cfd3fddeb), [Greptile](https://mobbin.com/sites/sections/519bc7d5-f7fe-419c-a0f9-d1bced6695bc)

### 4.4 Páginas de produto/detalhe
Modelo `content-grid` + `aside-card` (~40 páginas: consulta CPF/CNPJ, e-CNPJ, Unimed, App CDL, Acesse o SPC, CDL Aprendiz etc.).
- **"Como funciona"**: os itens da lista atual viram **etapas numeradas** com uma linha vertical que se preenche conforme o scroll (progresso de leitura).
- **Menu lateral** (já existe, ex.: "SPC E CRÉDITO") fica fixo e ganha **indicador da seção atual** da página (Sobre / Como funciona / Como contratar), com rolagem suave.
- Cartão "Fale com um consultor" do lado: manter, mas mais discreto (borda fina, fundo claro) para não competir com o conteúdo.
- Topo claro (ver 3.3).

Referências: [Klook (âncoras + lateral fixa)](https://mobbin.com/screens/98bfc149-7d70-4aeb-8523-b649625354ed), [Hers (etapas)](https://mobbin.com/screens/026b7557-4b01-4ff1-9064-21acae40054f), [Sprout Social (índice lateral)](https://mobbin.com/sites/sections/225d6a61-5b7f-41c9-a392-f131f8a0ed86)

### 4.5 Espaços para locação: Auditório, Foyer, Sala Executiva, Sala Cecília Meireles, Sala Machado de Assis, Sala Espaço Mais
Modelo com `fact` (6 páginas).
- Os três fatos atuais (Capacidade, Formato, Equipamentos) em **faixa horizontal grande** logo abaixo do título, com tipografia de número.
- Na página-mãe, lista dos espaços com nome grande à esquerda e foto que **troca ao passar o mouse** (só uma imagem carregada por vez).
- **Depende de conteúdo:** fotos reais dos espaços.

Referências: [KOBU](https://mobbin.com/sites/sections/3cfe935a-4543-4397-b4f5-82128a07251e), [YLLW](https://mobbin.com/sites/sections/696f3776-2a03-48ff-a011-9ad3a7d4e23e)

### 4.6 Notícias (lista + 7 editorias) e modelo de notícia
- Filtros (Todas, Economia, Reforma tributária…) em **pílulas fixas** abaixo do cabeçalho ao rolar.
- Layout editorial: 1 destaque + coluna "Recentes" em lista de texto; depois grade. Hoje são 10 cards iguais com imagem de banco.
- Troca de editoria com **View Transitions** (os cards se reorganizam animados, sem piscar).
- No **modelo de notícia**: barra de progresso de leitura no topo, largura de texto ~68 caracteres, título grande, e "Relacionadas" em lista.

Referências: [Mural](https://mobbin.com/sites/sections/412935b2-603d-435a-84d0-3c390ec95021), [Zendesk](https://mobbin.com/sites/sections/ce660a9d-9a6e-4864-8fb2-c945cb070c7c), [Grok (lista com data)](https://mobbin.com/sites/sections/9e26365a-08a8-43c0-a8d8-837d5dce0f17)

### 4.7 Cursos e eventos (Programação, Agenda de eventos locais, In company, Mentoria)
- Agenda como **linha do tempo** com dia em destaque e tipo (CURSO / EVENTO) como etiqueta, igual à home.

Referências: [TheyDo](https://mobbin.com/sites/sections/6f505ab8-4317-4a05-b094-e1c830da5975), [Sana](https://mobbin.com/sites/sections/199ca363-50b6-46bd-bca0-129c0ed49114)

### 4.8 Diretoria (CDL e Fundação)
- Grade de retratos com nome e cargo; no hover a foto sai do preto e branco para cor. Os círculos atuais viram retângulos arredondados.
- **Depende de conteúdo:** fotos reais (hoje são espaços reservados).

Referências: [Seasats](https://mobbin.com/sites/sections/482cbfea-c961-4044-8845-67c3412c8944), [Tines](https://mobbin.com/sites/sections/b1fea55a-b18b-4f6b-ba96-05960cabbb77)

### 4.9 Vagas de emprego e de estágio
- Lista em **tabela limpa** (cargo · local · tipo · seta), com filtros em pílulas no topo. Sem cards.

Referências: [ElevenLabs](https://mobbin.com/sites/sections/6d7e207f-502b-4e2e-8225-008d3782dbbb), [Stripe](https://mobbin.com/sites/sections/0470ae36-c84f-4be2-b8db-20296afe6361)

### 4.10 Associe-se e CDL Menor Preço
- "Por que se associar" em **lista numerada** à esquerda com o formulário fixo à direita (sticky), para o formulário estar sempre a um olhar de distância.
- "Valores e condições" com destaque tipográfico.

Referências: [A24 (benefícios numerados + adesão)](https://mobbin.com/sites/sections/cf396dc5-1466-4787-a09c-2ae3d0ca60d2), [MasterClass](https://mobbin.com/sites/sections/34f6ea6b-ceac-49d3-98c7-2d0cd7574a00)

### 4.11 Páginas legais e de serviço (Privacidade, Termos, Cookies, Acessibilidade, Imprensa, Campanhas)
- Topo claro e simples, índice lateral fixo com as seções, texto em coluna de leitura. Nenhuma animação além da barra de progresso.

---

## 5. Catálogo de animações (otimizadas)

Regra de desempenho: **animar só `transform`, `opacity` e `clip-path`**. Nada de animar `width`, `height`, `top`, `box-shadow` ou `filter` em scroll. Tudo desligado com `prefers-reduced-motion: reduce` (o site já respeita isso; manter).

| Efeito | Onde | Técnica | Custo |
|---|---|---|---|
| Revelação de título por linha | Hero, `page-hero`, títulos de seção | `overflow:hidden` + `translateY(100%)` → 0 em cada linha | Mínimo |
| Contadores | Números da home e de Quem somos | `IntersectionObserver` + `requestAnimationFrame`, roda uma vez | Mínimo |
| Texto que "acende" com o scroll | Faixa "Fale com um consultor" | CSS `animation-timeline: view()` com fallback estático onde não houver suporte | Zero JS |
| Linhas da rede se desenhando | "Ninguém cresce sozinho", etapas de "Como funciona" | SVG `stroke-dashoffset` + `animation-timeline: view()` | Zero JS |
| Lista interativa de desafios | Home, Soluções | Troca de classe no foco/hover; painel com `opacity`/`translate` | Mínimo |
| Indicador deslizante | Mega menu, abas, filtros | Um único elemento movido com `transform` | Mínimo |
| Transição entre páginas | Todo o site | `@view-transition { navigation: auto; }` (CSS, navegação entre páginas do mesmo site). Título e cabeçalho com `view-transition-name` para "continuarem" de uma página para outra | Zero JS, ignorado por navegadores sem suporte |
| Carrossel com máscara | Campanhas | `clip-path: inset()` animado | Mínimo |
| Faixa contínua | Nomes das soluções | `@keyframes` com `translateX`, conteúdo duplicado, pausa em hover | Mínimo |
| Cabeçalho encolhe/reaparece | Todo o site | Classe trocada por direção do scroll (listener passivo) | Mínimo |
| Barras da enquete | Home | `transform: scaleX()` | Mínimo |

Outras otimizações que acompanham:
- `content-visibility: auto` nas seções abaixo da dobra (render mais rápido em páginas longas como a home, ~7.500 px).
- Fonte local em WOFF2 com `font-display: swap` e `preload` do peso do título.
- Imagens com `loading="lazy"` e `decoding="async"` fora da dobra; trocar as fotos externas do Unsplash por arquivos locais WebP/AVIF quando houver as fotos reais.
- JS: continuar sem dependências (o `site.js` atual tem 14 KB e não usa bibliotecas). Nada de GSAP/Lottie: tudo acima é possível com CSS e poucas linhas de JS.

---

## 6. Ordem sugerida de implementação

1. **Base global** (ganho em 72 páginas de uma vez): tipografia ampliada, cabeçalho pílula, `page-hero` novo, faixa final, rodapé com logotipo gigante, View Transitions, fonte local.
2. **Home**: números, lista interativa de desafios, rede de "Ninguém cresce sozinho", notícias editoriais.
3. **Modelos internos**: produto (~40 páginas), hubs, grupos de soluções.
4. **Modelos específicos**: notícias, agenda, vagas, espaços, diretoria, associe-se.
5. **Itens que dependem de conteúdo** (fotos reais, depoimentos reais), quando chegarem.

---

## 7. Todas as referências usadas (Mobbin)

Hero e comunidade: [Shopify Learn](https://mobbin.com/sites/sections/5b35c5a5-a003-4df4-b86f-a7722ee70c69) · [Square](https://mobbin.com/sites/sections/68afe8ce-0f12-481e-abef-63aa28f25d80) · [Contra](https://mobbin.com/sites/sections/f6dd1119-3187-4b6e-aa6b-6dbd86f6ab9a)

Números: [YLLW](https://mobbin.com/sites/sections/0d46242a-8fae-4e37-8baf-c13ac408bd2e) · [Headspace](https://mobbin.com/sites/sections/5ee18360-cc11-41b6-8639-6f08d1408215) · [Coda](https://mobbin.com/sites/sections/1b8a5274-5924-4198-a962-4482aeebc06f) · [Fiasco](https://mobbin.com/sites/sections/b50a1ddc-1229-45d5-a6b2-03d37c60351e)

Seleção de desafio/solução: [Superpower](https://mobbin.com/sites/sections/fd1d68ec-2da8-4764-aaa6-0393692ac0ee) · [Ploy](https://mobbin.com/sites/sections/2c493008-c3a6-42fc-b5a9-ed736484cb85) · [Amplemarket](https://mobbin.com/sites/sections/85de217d-baba-4edb-8805-3d2a76f2244b) · [Airtable](https://mobbin.com/sites/sections/167edd07-5357-4149-ad18-b42cfd3fddeb)

Bento/recursos: [Windsurf](https://mobbin.com/sites/sections/578c6a44-919f-4628-8573-42ba22a389d7) · [Melius](https://mobbin.com/sites/sections/89b9c1bd-4937-454f-86a7-1c9e78d4dc89) · [Attio](https://mobbin.com/sites/sections/9038df26-d13c-4c95-98d5-62ba4fd5fad3) · [Linear](https://mobbin.com/sites/sections/940a02f4-40af-4d1c-a41e-0a4d48d9ecf4) · [Eventbrite](https://mobbin.com/sites/sections/dc2344b8-a6ce-46d6-a09b-4a3e6efe91f1)

Depoimentos: [Granola](https://mobbin.com/sites/sections/8e31bba8-7ae6-4805-b1ce-4ce8ec441a7c) · [Apollo](https://mobbin.com/sites/sections/2bed5aa3-c04b-4f2c-a61b-df0be81810d1) · [Cake Equity](https://mobbin.com/sites/sections/e8ecd6c3-507a-4516-aff6-464353c13991)

Notícias: [Mural](https://mobbin.com/sites/sections/30b7fa31-8800-4cdd-9033-849c86a17d91) · [Zendesk](https://mobbin.com/sites/sections/ce660a9d-9a6e-4864-8fb2-c945cb070c7c) · [Greptile](https://mobbin.com/sites/sections/519bc7d5-f7fe-419c-a0f9-d1bced6695bc) · [Grok](https://mobbin.com/sites/sections/9e26365a-08a8-43c0-a8d8-837d5dce0f17)

Eventos: [TheyDo](https://mobbin.com/sites/sections/6f505ab8-4317-4a05-b094-e1c830da5975) · [Sana](https://mobbin.com/sites/sections/199ca363-50b6-46bd-bca0-129c0ed49114) · [Customer.io](https://mobbin.com/sites/sections/ca975cb9-511e-4117-ace5-17ae19799a84)

Navegação: [Jasper](https://mobbin.com/sites/sections/47927a0a-f9b9-4a5b-82b0-ec3c7970a14e) · [Ramp](https://mobbin.com/sites/sections/c224c647-a876-44fc-ad18-ac01acee3004) · [Ada](https://mobbin.com/sites/sections/40eaa33f-a818-4076-aaa0-d6e5b87dd195)

Rodapé e chamada final: [Zellerfeld](https://mobbin.com/sites/sections/18df6730-6569-49da-9c23-3bee32fbe638) · [Popcorn](https://mobbin.com/sites/sections/0a3bd95b-7f84-40d7-a953-ff810697f798) · [Cosmos](https://mobbin.com/sites/sections/277145c1-b152-4185-ba3a-5568988cc33a) · [Impossible Foods](https://mobbin.com/sites/sections/d57d01c4-90c2-419f-94a7-fa3217ba9e00) · [Craft Agency](https://mobbin.com/sites/sections/093daad4-fbb6-402b-8d80-9c3b63a2c30e)

Páginas internas: [Klook](https://mobbin.com/screens/98bfc149-7d70-4aeb-8523-b649625354ed) · [Hers](https://mobbin.com/screens/026b7557-4b01-4ff1-9064-21acae40054f) · [Sprout Social](https://mobbin.com/sites/sections/225d6a61-5b7f-41c9-a392-f131f8a0ed86) · [Mews](https://mobbin.com/sites/sections/8b7d9d81-339d-4b24-a381-476d6d1b347f)

Espaços: [KOBU](https://mobbin.com/sites/sections/3cfe935a-4543-4397-b4f5-82128a07251e) · [YLLW](https://mobbin.com/sites/sections/696f3776-2a03-48ff-a011-9ad3a7d4e23e)

Diretoria: [Seasats](https://mobbin.com/sites/sections/482cbfea-c961-4044-8845-67c3412c8944) · [Tines](https://mobbin.com/sites/sections/b1fea55a-b18b-4f6b-ba96-05960cabbb77)

Vagas: [ElevenLabs](https://mobbin.com/sites/sections/6d7e207f-502b-4e2e-8225-008d3782dbbb) · [Stripe](https://mobbin.com/sites/sections/0470ae36-c84f-4be2-b8db-20296afe6361)

Associe-se: [A24](https://mobbin.com/sites/sections/cf396dc5-1466-4787-a09c-2ae3d0ca60d2) · [MasterClass](https://mobbin.com/sites/sections/34f6ea6b-ceac-49d3-98c7-2d0cd7574a00)

App: [ElevenLabs](https://mobbin.com/sites/sections/0c19121c-1011-49e4-99b7-9569cc45fd0a)
