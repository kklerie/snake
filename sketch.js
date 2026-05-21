let gameState = 'game'

let headX = 20
let headY = 20

let moveX = 0
let moveY = 0

let foodX = Math.floor(Math.random() * 20) * 20
let foodY = Math.floor(Math.random() * 20) * 20

let tail = []

let score = 0

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER)
  
  reloadButton = createButton("reload game")
  reloadButton.size(100, 50)
  reloadButton.position(150, 220)
  reloadButton.addClass("reload-button")
  reloadButton.hide()
  reloadButton.mousePressed(reload)
  
}

function draw() {
  if(gameState === 'game'){
    background(238, 253, 180);
    
    fill("rgb(169,169,241)")
    rect(headX, headY, 20, 20);
    
    fill("rgb(255,106,106)")
    rect(foodX, foodY, 20, 20)
    
    if(frameCount % 8 == 0){
      updateTail(headX, headY)
      headX += moveX
      headY += moveY
      checkCollision()
      if(headX >= 400){
        headX = 0
      } else if(headX < 0)
        headX = 380
    }
    
    if(headY >= 400){
        headY = 0
      } else if(headY < 0)
        headY = 380
      if(headX === foodX && headY === foodY){
        foodX = Math.floor(Math.random() * 20) * 20
        foodY = Math.floor(Math.random() * 20) * 20
        addTail()
      } 
    drawTail()
    drawScore()
    } else if (gameState == "game over") {
      background("orange")
      textSize(40)
      fill("black")
      text("game over", 200, 150)
      textSize(32)
      text("your result:" + score, 200, 200)
      reloadButton.show()
    }

    
}

function keyPressed(){
  if(keyCode === DOWN_ARROW && moveY !== -20){
    moveX = 0
    moveY = 20
  }
  
  if(keyCode === UP_ARROW && moveY !== 20){
    moveX = 0
    moveY = -20
  }
  
  if(keyCode === RIGHT_ARROW && moveX !== -20){
    moveX = 20
    moveY = 0
  }
  
  if(keyCode === LEFT_ARROW && moveX !== 20){
    moveX = -20
    moveY = 0
  }
}

function addTail(){
  score++
  tail.push({
    x: headX,
    y: headY
  })
}

function updateTail(targetX, targetY){
  if(tail.length > 0){
    for(let i = tail.length - 1; i > 0; i--){
      tail[i].x = tail[i - 1].x
      tail[i].y = tail[i - 1].y
    }
    tail[0].x = targetX
    tail[0].y = targetY
  }
}

function drawTail(){
  fill("rgb(169,169,241)")
  for(let i  = 0; i < tail.length; i++)
    rect(tail[i].x, tail[i].y, 20, 20);
}

function checkCollision() {
  for (let i = 2; i < tail.length; i++) {
    if (headX === tail[i].x && headY == tail[i].y) {
      gameState = "game over"
    }
  }
}

function drawScore() {
  textSize(22)
  fill("black")
  text("score:" + score, 50, 30)
}

function reload() {

  headX = 20
  headY = 20
  moveX = 0
  moveY = 0
  
  foodX = Math.floor(Math.random() * 20) * 20
  foodY = Math.floor(Math.random() * 20) * 20

  tail = []
  score = 0
  
  reloadButton.hide()
  gameState = 'game'
}