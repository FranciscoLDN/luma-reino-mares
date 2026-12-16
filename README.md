# Luma e o Reino das Marés — Versão 5 (2D)

Jogo de plataforma **2D com gráficos bonitos e vivos** (Canvas, sem bibliotecas externas), original, em português, jogável no navegador do celular e do computador. Cenários com parallax em camadas (céu, sol/lua, nuvens, fundo temático de cada mundo, água animada, partículas no ar), Luma, inimigos e chefes desenhados e animados, e **uma trilha sonora própria em cada uma das 12 fases** (melodia, ritmo, tom e timbre combinando com o cenário; no chefe, a trilha acelera e fica tensa). Ao vencer a última fase, uma **animação final de 20 segundos** recapitula a aventura pelos 4 mundos e termina no farol com os 12 Cristais e a maré subindo (dá para pular depois de 1,5s e rever pelo botão 🎬 no menu depois de zerar).

## História
O Lorde Vórtex roubou os 12 Cristais da Maré e o mar começou a recuar. Luma, a raposinha guardiã do farol, atravessa a Praia das Conchas, a Floresta Lumina, a Caverna do Eco e o Castelo da Névoa para recuperar cada cristal. **Um chefe guarda o fim de cada uma das 12 fases** — do Capitão Pinça ao Lorde Vórtex.

## Como jogar
- **Setas ou A/D** — andar · **Shift** — correr
- **Espaço ou Z** — pular (segure para pular mais alto; pule na cabeça de inimigos e chefes)
- Com a Fruta-Estrela ⭐, **X** atira bolhas e o escudo protege de um golpe
- **P ou Esc** — pausa · **M** — som ligado/desligado
- No celular: botões ◀ ▶ à esquerda, BOLHA/CORRER/PULAR à direita. Na **vertical** o jogo aparece bem maior (vista mais estreita e alta); **deitado**, os botões são maiores. Segure **PULAR** para pular mais alto — e apertando PULAR ao quicar na **mola (pula-pula)**, o impulso fica ainda mais forte.

Cuidado: encostar de lado machuca e o Ouriço Espinhoso não pode ser pisado. Pegue conchas douradas, bata nos blocos dourados, use molas e o sino de checkpoint. Vença o chefe e pegue o Cristal da Maré para completar a fase. O progresso (fases desbloqueadas) fica salvo no aparelho.

## Arquivos
- `index.html` — o jogo inteiro (HTML, CSS, Canvas 2D e WebAudio procedural)
- `manifest.webmanifest` / `icon.svg` — instalação como app
- `sw.js` — cache com atualização network-first (não fica preso em versão antiga)

## Publicar (GitHub + Vercel)
O repositório `luma-reino-mares` já existe e já está no ar em https://luma-reino-mares.vercel.app — é só atualizar:
1. Copie o **conteúdo** do pacote (os arquivos, não a pasta) para dentro da pasta clonada do `luma-reino-mares`, substituindo os antigos. Nenhum arquivo precisa ser apagado.
2. No GitHub Desktop: commit `Luma vertical maior botoes horizontal mola animacao final 20s` → **Push origin**.
3. Espere a Vercel ficar Ready e abra https://luma-reino-mares.vercel.app — confira o selo **PLATAFORMA 2D** e **Versão 5** no rodapé da tela inicial (se abrir a versão antiga, feche a aba e abra de novo uma vez).
