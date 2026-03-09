let espadas = [];
const maxEspadas = 1; // limite de espadas na tela
const espadaSpawnY = 120; // spawn mais abaixo

function spawnEspadas(score){
  if(score % 500 === 0 && espadas.length < maxEspadas){
    espadas.push({
      x: Math.random() * 320,
      y: espadaSpawnY,
      coletado: false,
      tipo: "sword"
    });
  }
}

function drawEspadas(ctx){
  espadas.forEach(e=>{
    if(!e.coletado){
      ctx.font = "30px Arial";
      ctx.fillText("🗡️", e.x, e.y);
      e.y += 2.5; // desce mais rápido que coração
    }
  });
}

function coletarEspadas(){
  espadas.forEach(e=>{
    const p = window.player;
    if(!e.coletado && Math.abs(p.x - e.x)<20 && Math.abs(p.y - e.y)<20){
      e.coletado = true;
      bossHP -= 50; // dano
    }
  });
  espadas = espadas.filter(e => !e.coletado && e.y < 640);
}