let coracoes = [];
const maxCoracoes = 1; // limite de corações na tela
const coracaoSpawnY = 100; // spawn mais para baixo

function spawnCoracoes(score){
  // só cria se houver menos do limite
  if(score % 2000 === 0 && coracoes.length < maxCoracoes){
    coracoes.push({
      x: Math.random() * 320,
      y: coracaoSpawnY,
      coletado: false,
      tipo: "heart"
    });
  }
}

function drawCoracoes(ctx){
  coracoes.forEach(c=>{
    if(!c.coletado){
      ctx.font = "30px Arial";
      ctx.fillText("❤️", c.x, c.y);
      // animação simples: desce lentamente
      c.y += 1.5;
    }
  });
}

function coletarCoracoes(){
  coracoes.forEach(c=>{
    const p = window.player;
    if(!c.coletado && Math.abs(p.x - c.x)<20 && Math.abs(p.y - c.y)<20){
      c.coletado = true;
      lives = Math.min(lives+1, 3);
    }
  });
  // remove corações coletados
  coracoes = coracoes.filter(c => !c.coletado && c.y < 640);
}