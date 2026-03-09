
const ctx = canvas.getContext("2d");
window.player = {x:180, y:600};
let lives = 3;
let score = 0;
let gameOver = false;

setInterval(update, 50);

function showGameOver(ctx){
  // Fundo semi-transparente
  ctx.fillStyle = "rgba(0,0,0,0.8)";
  ctx.fillRect(0,0,360,640);

  // Texto GAME OVER
  ctx.fillStyle = "red";
  ctx.font = "36px Arial Black";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", 180, 250);

  // Pontuação final
  ctx.fillStyle = "white";
  ctx.font = "24px Arial";
  ctx.fillText("Sua pontuação: " + score, 180, 300);

  // Instrução para reiniciar
  ctx.fillStyle = "yellow";
  ctx.font = "20px Arial";
  ctx.fillText("Toque na tela para jogar novamente", 180, 350);
}

function update(){
  ctx.clearRect(0,0,360,640);

  if(gameOver){
    showGameOver(ctx);
    return; // pausa o resto do update
  }

  // HUD player
  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("VIDAS: "+lives,10,20);
  ctx.fillText("PONTOS: "+score,10,40);

  // Desenha player
  drawPlayer(ctx);

  // Desenha boss e barra de vida
  drawBoss(ctx);

  // Power-ups
  spawnCoracoes(score); drawCoracoes(ctx); coletarCoracoes();
  spawnEspadas(score); drawEspadas(ctx); coletarEspadas();

  // Inimigos
  if(updateEnemies(ctx, score)){
    lives--;
    resetEnemies();
    if(lives<=0){
      gameOver = true; // ativa a tela de Game Over
    }
  }

  score++;
}

// Reiniciar o jogo no próximo clique/touch
canvas.addEventListener("click", ()=>{
  if(gameOver){
    gameOver = false;
    lives=3;
    score=0;
    bossHP = 1000000000;
    resetEnemies();
  }
});
canvas.addEventListener("touchstart", ()=>{
  if(gameOver){
    gameOver = false;
    lives=3;
    score=0;
    bossHP = 1000000000;
    resetEnemies();
  }
}, {passive:false});