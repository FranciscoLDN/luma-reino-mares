# Luma e o Reino das Marés — Versão 9 (2D)

Jogo de plataforma **2D com gráficos bonitos e vivos** (Canvas, sem bibliotecas externas), original, em português, jogável no celular (**vertical ou deitado**) e no computador.

## Novidades da Versão 9
- ⬇️ **Comando de abaixar** — seta para baixo / S no teclado e botão **▼** no celular: a Luma encolhe e passa por baixo de inimigos voadores e tiros; no ar, abaixar faz descer rápido.
- 🎈 **Balões flutuantes no céu** — 3 por fase, ancorados sobre plataformas reais: pule e estoure um balão para entrar numa **fase bônus de 25 segundos**.
- 💛 **Corações amarelos** na fase bônus — cada um recupera 1 vida (até 5; com vida cheia, vira +15 conchas).
- ✨ **Poder diferente às vezes** na fase bônus: ⭐ escudo + bolhas, 🧲 ímã de conchas (20s), 🦘 pulo duplo (25s) ou 👟 botas rápidas (20s).
- 🗺️ **Mapa dos 20 capítulos** na tela inicial — escolha capítulo/fase já desbloqueados, com cadeado nos bloqueados e 💎 nos concluídos.
- 🎚️ **Dificuldade** — Fácil (5 ❤️, inimigos e chefe mais fracos), Médio (3 ❤️) e Difícil (inimigos mais rápidos, chefe com mais vida e velocidade).
- 💾 **Salvamento automático** no aparelho — fases desbloqueadas/concluídas, dificuldade e última fase; o botão **Continuar** volta de onde parou. Dá para apagar o salvamento no fim do mapa.
- 📚 **20 capítulos / 60 fases** — praia, floresta, caverna e castelo se alternando em capítulos novos (Praia do Amanhecer, Bosque das Lanternas … até o **Trono do Vórtex**), com **chefe no fim de cada capítulo** (20 chefes, cada vez mais fortes; o último é o Lorde Vórtex Supremo).

## O jogo
Luma, a raposinha guardiã do farol (realista, com braços e pernas articulados que se mexem ao andar), atravessa fases que **sobem e descem** como trilhas vivas, com textura rica em todas elas, **uma trilha animada e dinâmica por fase**, inimigos que morrem pulando em cima (cuidado com o Ouriço Espinhoso), blocos dourados, Fruta-Estrela, molas, checkpoint e o Cristal da Maré no fim de cada fase. Ao concluir cada fase — e ao vencer cada chefe — rola uma **animação de vitória de 7 segundos**; ao vencer o capítulo 20, a **animação final de 20 segundos** recapitula a aventura.

## Como jogar
- **Setas ou A/D** — andar · **Shift** — correr · **Espaço/Z** — pular (segure para pular mais alto)
- **Seta para baixo ou S** — abaixar (no ar, desce rápido)
- **X** — bolhas (com a Fruta-Estrela) · **P/Esc** — pausa · **M** — som
- No celular: ◀ ▼ ▶ à esquerda, BOLHA/CORRER/PULAR à direita. Na **vertical** a vista é alta e todos os botões cabem; **deitado**, os botões são maiores.

## Arquivos
- `index.html` — o jogo inteiro (HTML, CSS, Canvas 2D e WebAudio procedural)
- `manifest.webmanifest` / `icon.svg` — instalação como app (vertical ou horizontal)
- `sw.js` — cache com atualização network-first (não fica preso em versão antiga)

## Publicar (GitHub + Vercel)
O repositório `luma-reino-mares` já existe e já está no ar em https://luma-reino-mares.vercel.app — é só atualizar:
1. Copie o **conteúdo** do pacote (os arquivos, não a pasta) para dentro da pasta clonada do `luma-reino-mares`, substituindo os antigos. Nenhum arquivo precisa ser apagado e não há SQL.
2. No GitHub Desktop: commit `Luma abaixar baloes bonus mapa dificuldade 20 capitulos` → **Push origin**.
3. Espere a Vercel ficar Ready e abra https://luma-reino-mares.vercel.app — confira **Versão 9** no rodapé da tela inicial (se abrir a versão antiga, feche a aba e abra de novo uma vez).
