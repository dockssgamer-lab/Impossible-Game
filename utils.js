const canvas = document.getElementById("game");
const moveSpeed = 5; // pixels por frame

canvas.addEventListener("touchmove", (e)=>{
    e.preventDefault(); // evita scroll da tela
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    
    let targetX = touch.clientX - rect.left;
    let targetY = touch.clientY - rect.top;

    // move o player gradualmente
    if(window.player.x < targetX) window.player.x = Math.min(window.player.x + moveSpeed, targetX);
    if(window.player.x > targetX) window.player.x = Math.max(window.player.x - moveSpeed, targetX);
    if(window.player.y < targetY) window.player.y = Math.min(window.player.y + moveSpeed, targetY);
    if(window.player.y > targetY) window.player.y = Math.max(window.player.y - moveSpeed, targetY);

    // limitar dentro do canvas
    window.player.x = Math.max(20, Math.min(window.player.x, 360-20));
    window.player.y = Math.max(20, Math.min(window.player.y, 640-20));
}, {passive:false});