let bossHP = 1000000000; // 1 bilhão de vida
const bossImg = new Image();
bossImg.src = "sprites/boss.png";
let bossLoaded = false;
bossImg.onload = () => { bossLoaded = true; };

const bossX = 120;  // posição horizontal
const bossY = 20;   // topo da tela
const bossWidth = 120;
const bossHeight = 120;

function drawBoss(ctx){
  if(bossLoaded && bossHP > 0){
    // Sprite do boss
    ctx.drawImage(bossImg, bossX, bossY, bossWidth, bossHeight);

    // Barra de vida acima do sprite
    let barraWidth = Math.min(bossHP/10000000, bossWidth); // escala para caber
    ctx.fillStyle = "red";
    ctx.fillRect(bossX, bossY - 15, barraWidth, 10);
    ctx.strokeStyle = "white";
    ctx.strokeRect(bossX, bossY - 15, bossWidth, 10);

    // Número da vida do boss
    ctx.fillStyle = "yellow";
    ctx.font = "12px Arial";
    ctx.fillText("HP: " + bossHP, bossX, bossY - 20);
  }
}