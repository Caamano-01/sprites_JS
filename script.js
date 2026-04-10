// captura o elemento canvas do html 5
const canvas = document.getElementById('canvas');

// cria um contexto 2d e armazena na variavel ctx (este e um pincel
// usado para desenhar formas)
const ctx = canvas.getContext('2d');

// dimensoes do elemento canvas 600 por 600
const CANVAS_WIDTH = canvas.width = 600;
const CANVAS_HEIGHT = canvas.height = 600;

// carrega a folha de sprites
const playerImage = new Image();
playerImage.src = 'shadow_dog.png';

// Dimensões de cada frame da sprite
const spriteWidth = 575;
const spriteHeight = 523;


// define as dimensoes de um unico cachorrinho dentro da sprite
// frame x e y sao as coordenadas de onde vamos recortar a sprite
let frameX = 0;
let frameY = 0;

// identifica cada animação da sprite
const spriteAnimations = {
    parado: 0,
    pula: 1,
    cair: 2,
    correr: 3,
    tonto: 4,
    sentar: 5,
    rolar: 6,
    morder: 7,
    morto: 8,
    atacar: 9
}

let currentState = 'parado';

window.addEventListener('keydown', function(e) {
    if(e.key === 'ArrowRight'){
        currentState = 'correr';
        cameraX += 2;
        playerX += 5;
    }
    else if(e.key === 'ArrowLeft'){
        currentState = 'rolar';
        cameraX -= 2;
        playerX -= 5;
    }
    else if(e.key === 'ArrowUp'){
        currentState = 'pula';
        playerY -= 50;
    }
    else if(e.key === 'ArrowDown'){
        currentState = 'tonto'
        playerY += 50
    }
    else if(e.key === ' '){
        currentState = 'morder';
    }
    else if(e.key === 'x'){
        currentState = 'parado';
    }
});

// contador que alterna entra as sprites (atualiza 60 vezes por segundo)
let gameFrame = 0;

// a imagem muda a cada 5 atualizações da tela - desacelera 5x
const staggerFrames = 5;

// movimenta o cenário
let cameraX = 0;
let playerX = 200;
let playerY = 300;


// funcao da animacao
function animate(){
    // antes de desenhar o novo quadro devemos apagar o antigo
    ctx.clearRect(0,0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // reduz a taxa de troca dos quadros e garante que eles repitam eternamente
    let position = Math.floor(gameFrame/staggerFrames) % 6;

    // multiplica a largura da sprite pela posicao atual
    frameX = spriteWidth[currentState] * position;
    
    // ctx.drawImege(image, sx, sy, sw, sh, dx, dy, dw, dh);
    ctx.drawImage(playerImage, frameX, frameY, spriteWidth, spriteHeight, 0, 0, spriteWidth, spriteHeight);
    // os quatro primeiros valor indicam onde vamos cortar a sprite
    // e os outros 4 valor indicam onde colar a imagem
    // alterando os 2 primeiro valores percorremos matriz

    // altera os quadros
    gameFrame++;

    // executa a função animate antes de terminar
    requestAnimationFrame(animate);
};

// garante que a imagem carregou antes de animar
playerImage.onload = function() {
    animate();
};