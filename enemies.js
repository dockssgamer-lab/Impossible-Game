let enemies = [];
let baseSpeed = 5;
let baseSpawnRate = 0.02;

function updateEnemies(ctx, score){
  let difficultyMultiplier = 1 + Math.floor(score/100) * 0.2;
  let speed = baseSpeed * difficultyMultiplier;
  let spawnRate = baseSpawnRate * difficultyMultiplier;

  if(Math.random() < spawnRate){
    enemies.push({x: Math.random()*320, y:0, w:30, h:30});
  }

  let hit = false;
  enemies.forEach(e=>{
    if(score >= 250){
      let diffX = window.player.x - (e.x + e.w/2);
      let horizontalSpeed = Math.min(Math.abs(diffX)*0.05, 3);
      e.x += (diffX>0 ? horizontalSpeed : -horizontalSpeed);
    }
    e.y += speed;
    ctx.fillStyle = "red";
    ctx.fillRect(e.x, e.y, e.w, e.h);

    if(playerCollision(e)) hit = true;
  });

  enemies = enemies.filter(e => e.y < 640);
  return hit;
}

function playerCollision(e){
  const p = window.player;
  return !(p.x+20 < e.x || p.x-20 > e.x+e.w || p.y+20 < e.y || p.y-20 > e.y+e.h);
}

function resetEnemies(){ enemies = []; }