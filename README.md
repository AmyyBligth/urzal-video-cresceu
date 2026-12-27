# O Urzal cresceu — projeto do vídeo (Remotion)

Projeto Remotion do vídeo vertical de apresentação **"O Urzal cresceu"**, do app
[Urzal](https://urzal.vercel.app/) — um app gratuito de aprendizagem de bruxaria
(estilo Duolingo) com a mascote **Giesta**, uma lebre caramelo de chapéu roxo com
lua dourada.

> Este repositório contém **somente o projeto do vídeo**. O código do site/app do
> Urzal fica em outro repositório (privado) e não é necessário para editar ou
> renderizar este vídeo.

## O vídeo

- Formato: vertical 9:16 (1080×1920), 30 fps
- Composição principal: **`UrzalCresceu`** (em `src/Root.tsx`)
- Duração-alvo: ~2min29s, sincronizada com a narração
- Remotion 4.0.550 + React 19 — a pasta `assets/` é o diretório público
  (`Config.setPublicDir("./assets")` em `remotion.config.ts`)

## Como rodar

```bash
npm install
npx remotion studio        # abre o Remotion Studio para editar/preview
npx remotion render UrzalCresceu saida/video.mp4   # renderiza o MP4
```

Para renderizar em nuvem, a documentação do Remotion recomenda o **Vercel
Sandbox** (o Urzal já é publicado na Vercel): clonar este repositório, instalar
as dependências, gerar um preview das cenas e renderizar o MP4.

## Narração e sincronia (importante)

- **Narração oficial aprovada:** `assets/narracao-urzal-cresceu-v4.mp3`
  (149,81s — é ESTA que vale).
- **Mapa de sincronia da v4:** `assets/sincronia-v4.json` — início e fim de cada
  uma das 46 frases e de cada palavra da narração v4. Use-o para casar as cenas
  e as legendas com o áudio.
- Roteiro completo: `assets/ROTEIRO-ELEVENLABS.txt` (46 frases).
- O código atual (`src/data/scriptData.ts`) e os arquivos
  `assets/palavras-v3.json`, `assets/inicios-frases.json` e
  `assets/legenda-cresceu.ass` foram montados sobre a narração **v3**
  (`assets/narracao-urzal-cresceu-v3.mp3`, mantida só como referência). Ao
  finalizar a edição, ajuste os tempos das cenas para a **v4** usando o
  `sincronia-v4.json`.
- Trilha: `assets/study-and-relax-freepd.mp3` ("Study and Relax", FreePD, CC0).

## Estrutura

- `src/UrzalCresceu.tsx` — composição principal (cenas, tempos, montagem)
- `src/brand.ts` — identidade, fontes, constantes (FPS, dimensões, frames)
- `src/data/scriptData.ts` — dados do roteiro/cenas
- `src/components/` — `Stage` (fundo/cenário), `PhoneFrame` (moldura de celular
  com as telas), `CardView` (cartões ilustrados), `StickerView` (adesivos da
  Giesta), `Captions` (legendas)
- `assets/` — telas reais do app (`01-inicial.png` a `09-benzedeira.png`),
  cartões ilustrados (`cartoes/`), adesivos da Giesta (`adesivos/`), fontes
  (`fonts/`), fundo pintado (`fundo.png`), moldura de celular
  (`moldura-celular.png`) e cartão final (`cartao-final.png`)

## Identidade (resumo)

- Roxo urze `#94296a` / rosa `#e58abb`, fundo escuro `#1b0d12`, dourado de vela
  `#ffd257`
- Nada aqui é genérico: todas as imagens são assets originais do Urzal.
