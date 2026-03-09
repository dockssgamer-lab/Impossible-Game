const playerImg = new Image();
playerImg.src = "sprites/player.png";

let playerLoaded = false;
playerImg.onload = () => { playerLoaded = true; };

function drawPlayer(ctx){
  if(playerLoaded){
    ctx.drawImage(playerImg, window.player.x - 20, window.player.y - 20, 40, 40);
  }
}