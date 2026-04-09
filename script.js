const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const CANVAS_WIDTH = canvas.width = 600;
const CANVAS_HEIGHT = canvas.height = 600;

const playerImage = new Image();
playerImage.src = 'shadow_dog.png';

// tamanho de cada frame da sprite
const spriteWidth = 575;
const spriteHeight = 523;

let frameX = 0;
let frameY = 0;
let gameFrame = 0;

// controla a velocidade da animação
const staggerFrames = 5;

// número de frames na linha
const totalFrames = 5;

function animate() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // calcula qual frame mostrar
    let position = Math.floor(gameFrame / staggerFrames) % totalFrames;

    frameX = spriteWidth * position;

    ctx.drawImage(
        playerImage,
        frameX,
        frameY,
        spriteWidth,
        spriteHeight,
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
    );

    gameFrame++;
    requestAnimationFrame(animate);
}

// garante que a imagem carregou antes de animar
playerImage.onload = function() {
    animate();
};