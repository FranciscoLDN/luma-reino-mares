# Luma e o Reino das Marés — Versão 3 (3D)

Jogo de plataforma **3D de verdade** (WebGL, sem bibliotecas externas), original, em português, jogável no navegador do celular e do computador. Personagem, inimigos, plataformas e chefes modelados em 3D, com movimento também em profundidade (frente/trás na pista), 3 câmeras e **uma trilha sonora própria em cada uma das 12 fases** (melodia, ritmo e timbre combinando com o cenário; no chefe, a trilha acelera e fica tensa).

## História
O Lorde Vórtex roubou os 12 Cristais da Maré e o mar começou a recuar. Luma, a raposinha guardiã do farol, atravessa a Praia das Conchas, a Floresta Lumina, a Caverna do Eco e o Castelo da Névoa para recuperar cada cristal. **Um chefe guarda o fim de cada uma das 12 fases** — do Capitão Pinça ao Lorde Vórtex.

## Como jogar
- **Setas ou A/D** — andar · **seta para cima/baixo ou S** — frente/trás na pista
- **Espaço ou Z** — pular (segure para pular mais alto; pule na cabeça de inimigos e chefes)
- **Shift** — correr · com a Fruta-Estrela ⭐, **X** atira bolhas e o escudo protege de um golpe
- **C ou botão 📷** — trocar a câmera (lateral, atrás da Luma, alta)
- **P ou Esc** — pausa · **M** — som ligado/desligado
- No celular: botão redondo (joystick) à esquerda, botões CORRER/BOLHA e PULAR à direita. Melhor com o celular deitado.

Cuidado: encostar de lado machuca e o Ouriço Espinhoso não pode ser pisado. Pegue conchas douradas, bata nos blocos dourados, use molas, plataformas móveis e o sino de checkpoint. Vença o chefe e pegue o Cristal da Maré para completar a fase. O progresso (fases desbloqueadas) fica salvo no aparelho.

## Arquivos
- `index.html` — o jogo inteiro (HTML, CSS, WebGL e WebAudio procedural)
- `manifest.webmanifest` / `icon.svg` — instalação como app
- `sw.js` — cache com atualização network-first (não fica preso em versão antiga)

## Publicar (GitHub + Vercel)
1. Crie um repositório novo no GitHub chamado `luma-reino-mares` e clone no GitHub Desktop. (Se o repositório da versão 2D já existir, use o mesmo — é só copiar por cima.)
2. Copie o **conteúdo** do pacote (os arquivos, não a pasta) para dentro da pasta clonada, substituindo os antigos. Nenhum arquivo precisa ser apagado.
3. No GitHub Desktop: commit `Luma 3D trilha em cada fase` → **Push origin** (ou Publish repository).
4. Na Vercel: Add New → Project → importe o repositório `luma-reino-mares` → Deploy (sem framework, sem build). Lembre de liberar o repositório nas permissões do app Vercel no GitHub se ele não aparecer.
5. Abra o link e confira o selo **PLATAFORMA 3D** na tela inicial (se abrir a versão antiga, feche a aba e abra de novo uma vez).
