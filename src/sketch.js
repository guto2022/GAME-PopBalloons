var bow , arrow,  background, redB, pinkB, greenB ,blueB ,arrowGroup;
var bowImage, arrowImage, green_balloonImage, red_balloonImage, pink_balloonImage ,blue_balloonImage, backgroundImage;
var arrowSwish, ballonPop;

var PLAY = 1;
var END = 0;
var gameState = PLAY;
var restartButton;

var score = 0;
function preload(){  
  backgroundImage = loadImage("assets/background.jpg");
  
  arrowImage = loadImage("assets/arrow.png");
  bowImage = loadImage("assets/bow.png");
  red_balloonImage = loadImage("assets/red_balloon.png");
  green_balloonImage = loadImage("assets/green_balloon.png");
  pink_balloonImage = loadImage("assets/pink_balloon.png");
  blue_balloonImage = loadImage("assets/blue_balloon.png");

  arrowSwish = loadSound("assets/arrowSwish.mp3");
  arrowSwish.setVolume(0.25);
  ballonPop = loadSound("assets/ballonPopSoft.mp3");
  ballonPop.setVolume(0.5);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // criando arco para atirar a flecha
  bow = createSprite(width - 20, height / 2, 20, 50);
  bow.addImage(bowImage); 
  bow.scale = 1;
  
  score = 0  
  redB= new Group();
  greenB= new Group();
  blueB= new Group();
  pinkB= new Group();
  arrowGroup= new Group();

  restartButton = createButton("Recomeçar");
  restartButton.position(width / 2 - 55, height / 2 + 45);
  restartButton.size(110, 38);
  restartButton.style("font-size", "16px");
  restartButton.mousePressed(restartGame);
  restartButton.hide();
}

function draw() {
  if (gameState === PLAY) {
    background(0);

    const escalaBg = height / backgroundImage.height;
    const larguraBg = backgroundImage.width * escalaBg;

    for (let x = 0; x < width; x += larguraBg) {
      image(backgroundImage, x, 0, larguraBg, height);
    }

    //movendo o arco
    bow.y = World.mouseY
    
    // soltar a flecha quando a tecla de espaço for pressionada
    if (keyWentDown("space")) {
      createArrow();
      arrowSwish.play()
    }
    
    //criando inimigos contínuos
    var select_balloon = Math.round(random(1,4));
    
    var intervaloBaloes = Math.max(30, 100 - score * 2);

    if (World.frameCount % intervaloBaloes == 0) {
      if (select_balloon == 1) {
        redBalloon();
      } else if (select_balloon == 2) {
        greenBalloon();
      } else if (select_balloon == 3) {
        blueBalloon();
      } else {
        pinkBalloon();
      }
    }
    
    arrowGroup.overlap(redB, acertouVermelho);
    arrowGroup.overlap(greenB, acertouVerde);
    arrowGroup.overlap(blueB, acertouAzul);
    arrowGroup.overlap(pinkB, acertouRosa);

    if (
      algumBalaoChegouNaDireita(redB) ||
      algumBalaoChegouNaDireita(greenB) ||
      algumBalaoChegouNaDireita(blueB) ||
      algumBalaoChegouNaDireita(pinkB)
    ) {
      encerrarJogo();
    }

    drawSprites();
    fill(100);
    textSize(24);
    textAlign(RIGHT, TOP);
    text("Pontuação: " + score, width - 20, 20);
  } else {

    fill(255);
    textSize(42);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, height / 2 - 20);
  }
}

function redBalloon() {
  var red = createSprite(0,Math.round(random(20, height - 30)), 10, 10);
  var velocidadeBalao = 3 + Math.floor(score / 5);
  red.addImage(red_balloonImage);
  red.velocityX = velocidadeBalao;
  red.lifetime = Math.ceil((width + 100) / velocidadeBalao);
  red.scale = 0.1;
  red.setCollider("circle", 0, -75, 250);
  redB.add(red);
}

function blueBalloon() {
  var blue = createSprite(0,Math.round(random(20, height - 30)), 10, 10);
  var velocidadeBalao = 3 + Math.floor(score / 5);
  blue.addImage(blue_balloonImage);
  blue.velocityX = velocidadeBalao;
  blue.lifetime = Math.ceil((width + 100) / velocidadeBalao);
  blue.scale = 0.1;
  blue.setCollider("circle", 0, -75, 250);
  blueB.add(blue);
}

function greenBalloon() {
  var green = createSprite(0,Math.round(random(20, height - 30)), 10, 10);
  var velocidadeBalao = 3 + Math.floor(score / 5);
  green.addImage(green_balloonImage);
  green.velocityX = velocidadeBalao;
  green.lifetime = Math.ceil((width + 100) / velocidadeBalao);
  green.scale = 0.1;
  green.setCollider("circle", 0, -75, 250);
  greenB.add(green);
}

function pinkBalloon() {
  var pink = createSprite(0,Math.round(random(20, height - 30)), 10, 10);
  var velocidadeBalao = 3 + Math.floor(score / 5);
  pink.addImage(pink_balloonImage);
  pink.velocityX = velocidadeBalao;
  pink.lifetime = Math.ceil((width + 100) / velocidadeBalao);
  pink.scale = 1;
  pink.setCollider("circle", 0, -7.5, 25);
  pinkB.add(pink);
}

function acertouVermelho(flecha, balao) {
  ballonPop.play();
  flecha.remove();
  balao.remove();
  score += 1;
}

function acertouVerde(flecha, balao) {
  ballonPop.play();
  flecha.remove();
  balao.remove();
  score += 3;
}

function acertouAzul(flecha, balao) {
  ballonPop.play();
  flecha.remove();
  balao.remove();
  score += 2;
}

function acertouRosa(flecha, balao) {
  ballonPop.play();
  flecha.remove();
  balao.remove();
  score += 1;
}

// Criando flechas para o arco
 function createArrow() {
  var arrow= createSprite(100, 100, 60, 10);
  arrow.addImage(arrowImage);
  arrow.x = bow.x - 25;
  arrow.y = bow.y;
  arrow.velocityX = -12;
  arrow.lifetime = Math.ceil((width + 100) / Math.abs(arrow.velocityX));
  arrow.scale = 0.3;
  arrow.setCollider("rectangle", 15, -5, 275, 40);
  
  arrowGroup.add(arrow); 
}

function algumBalaoChegouNaDireita(grupo) {
  for (let i = 0; i < grupo.length; i++) {
    if (grupo[i].x >= width) {
      return true;
    }
  }

  return false;
}

function encerrarJogo() {
  gameState = END;

  redB.setVelocityXEach(0);
  greenB.setVelocityXEach(0);
  blueB.setVelocityXEach(0);
  pinkB.setVelocityXEach(0);
  arrowGroup.setVelocityXEach(0);

  restartButton.show();
}

function restartGame() {
  score = 0;
  gameState = PLAY;

  redB.destroyEach();
  greenB.destroyEach();
  blueB.destroyEach();
  pinkB.destroyEach();
  arrowGroup.destroyEach();

  bow.x = width - 20;
  bow.y = height / 2;

  restartButton.hide();
}
