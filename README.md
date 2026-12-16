# Luma e o Reino das Marés — Versão 8 (2D)

Jogo de plataforma **2D com gráficos bonitos e vivos** (Canvas, sem bibliotecas externas), original, em português, jogável no navegador do celular e do computador. As fases **sobem e descem** como trilhas vivas (elevação contínua, câmera que acompanha na vertical e fundo com parallax vertical), com **textura rica e na mesma qualidade em todas as fases** (estratos, pedrinhas, rachaduras, raízes e primeiro plano em camadas). **Uma trilha animada e dinâmica em cada fase**: mais rápida, com bateria, baixo pulsante, arpejo e camadas que entram conforme a velocidade, a altura e o perigo — e tensão máxima no chefe. A **Luma está mais realista**: pelagem em camadas, cauda felpuda, olho âmbar, bigodes, lenço fluindo e **braços e pernas articulados** (ombro/cotovelo/patinha e quadril/joelho/patinha) — ao andar e correr os braços balançam em oposição às pernas, no pulo ela abre os braços para se equilibrar e parada ela respira. Ao concluir **cada fase** — e ao vencer **cada chefe** — rola uma **animação de vitória diferente, de 7 segundos**, com fanfarra, confete e barra de progresso (dá para pular depois de 1,5s): surf de concha, farol aceso, tubarão nocauteado, pula-pula de cogumelos, remada no rio, chuva de penas da coruja, eco em harmonia, dança dos cristais, rede de balanço da aranha, bandeira na muralha, dança dos espelhos e o Vórtex se desfazendo em pétalas. Ao vencer a última fase, depois da vitória do chefe, uma **animação final de 20 segundos** recapitula a aventura pelos 4 capítulos e termina no farol com os 12 Cristais e a maré subindo (dá para pular depois de 1,5s e rever pelo botão 🎬 no menu depois de zerar).

## História
O Lorde Vórtex roubou os 12 Cristais da Maré e o mar começou a recuar. Luma, a raposinha guardiã do farol, atravessa os **4 capítulos** — Praia das Conchas, Floresta Lumina, Caverna do Eco e Castelo da Névoa — recuperando um cristal em cada fase. **Um chefe guarda só o fim de cada capítulo** (fases 3, 6, 9 e 12), cada um com **ataque próprio** e **mais difícil que o anterior** (mais vida, mais velocidade, menos tempo cansado e fúria na metade da vida):
- 🦈 **Capitão Tubarão** (capítulo 1) — salto com respingo, ondas de água e investida
- 🦉 **Guardião da Copa** (capítulo 2) — voo rasante, chuva de penas e mergulho do alto
- 🕷️ **Aranha do Abismo** (capítulo 3) — teias que prendem e deixam a Luma lenta, queda do teto e aranhinhas
- 🌪️ **Lorde Vórtex** (capítulo 4) — tornado que puxa, tiros em espiral e teleporte com investida

Cada ataque é avisado antes (círculo vermelho, "!" e o nome do ataque) e, depois de atacar, o chefe fica **cansado** — é a hora de pular na cabeça dele.

## As 12 fases (cada uma diferente, subindo e descendo)
1. 🏖️ **Areia Dourada** — praia larga e tranquila para aprender
2. 🗼 **Farol Quebrado** — subida pelas pedras até o topo do farol
3. 🌊 **Maré Baixa** — pulando de ilha em ilha sobre a água · ⚔️ chefe do capítulo
4. 🍄 **Trilha dos Cogumelos** — quique nos cogumelos gigantes
5. 🛶 **Rio de Luz** — atravesse nas jangadas que se movem
6. 🌳 **Copa Antiga** — pelos galhos da árvore gigante · ⚔️ chefe do capítulo
7. 🔊 **Eco Profundo** — plataformas do eco que somem e voltam
8. 💎 **Lago de Cristal** — elevadores de cristal sobre o lago
9. 🕳️ **Abismo Sussurrante** — pilares estreitos sobre o abismo · ⚔️ chefe do capítulo
10. 🏰 **Muralha da Névoa** — escalando a muralha do castelo (cuidado com os espinhos)
11. 🪞 **Salão dos Espelhos** — entre nos portais de espelho
12. 🌪️ **Torre do Vórtex** — subida final com vento forte empurrando · ⚔️ chefe final

Nas fases sem chefe, o Cristal da Maré espera num pedestal no fim da fase.

## Como jogar
- **Setas ou A/D** — andar · **Shift** — correr
- **Espaço ou Z** — pular (segure para pular mais alto; pule na cabeça de inimigos e chefes)
- Com a Fruta-Estrela ⭐, **X** atira bolhas e o escudo protege de um golpe
- **P ou Esc** — pausa · **M** — som ligado/desligado
- No celular: botões ◀ ▶ à esquerda, BOLHA/CORRER/PULAR à direita. Na **vertical** o jogo aparece bem maior (vista mais estreita e alta); **deitado**, os botões são maiores. Segure **PULAR** para pular mais alto — e apertando PULAR ao quicar na **mola (pula-pula)**, o impulso fica ainda mais forte.

Cuidado: encostar de lado machuca e o Ouriço Espinhoso não pode ser pisado. Pegue conchas douradas, bata nos blocos dourados, use molas e o sino de checkpoint. Pegue o Cristal da Maré para completar a fase — e vença o chefe no fim de cada capítulo. O progresso (fases desbloqueadas) fica salvo no aparelho.

## Arquivos
- `index.html` — o jogo inteiro (HTML, CSS, Canvas 2D e WebAudio procedural)
- `manifest.webmanifest` / `icon.svg` — instalação como app
- `sw.js` — cache com atualização network-first (não fica preso em versão antiga)

## Publicar (GitHub + Vercel)
O repositório `luma-reino-mares` já existe e já está no ar em https://luma-reino-mares.vercel.app — é só atualizar:
1. Copie o **conteúdo** do pacote (os arquivos, não a pasta) para dentro da pasta clonada do `luma-reino-mares`, substituindo os antigos. Nenhum arquivo precisa ser apagado.
2. No GitHub Desktop: commit `Luma realista vitorias 7s fase e chefe` → **Push origin**.
3. Espere a Vercel ficar Ready e abra https://luma-reino-mares.vercel.app — confira o selo **PLATAFORMA 2D** e **Versão 8** no rodapé da tela inicial (se abrir a versão antiga, feche a aba e abra de novo uma vez).
