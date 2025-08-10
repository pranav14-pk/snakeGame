const playBoard = document.querySelector(".play-board");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".high-score");
let gameOver = false;
let foodX , foodY;
let snakeX = 5 , snakeY = 10;
let snakeBody= [];
let velocityX = 0, velocityY = 0;
let setIntervalId;
let score =0;
// getting hifh score from the local storage
let highScore = localStorage.getItem("high-score") || 0;
highScoreElement.innerText = `High Score: ${highScore}`;

const changeFoodPosition = () => {
    //passing just random 0-30 values  as food position
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
}
// clearing timer and reloding page as game gets over 
const handleGameOver= () => {
    clearInterval(setIntervalId);
    alert("snake🐍 to thuk🔫 gaya \n Press OK to replay...");
    location.reload();
}
const changeDirection = (e) => {
    // changing velocity value based on key press
    if(e.key === "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    } else if(e.key === "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    } else if(e.key === "ArrowLeft" && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;
    } else if(e.key === "ArrowRight"&& velocityX != -1) {
        velocityX = 1;
        velocityY = 0;
    }
    initGame();
}
const initGame = () => {

   if (gameOver) return handleGameOver();
    let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

    // cheks if snake hit the food or not
    if(snakeX === foodX && snakeY === foodY){
        changeFoodPosition();
        snakeBody.push ([foodX, foodY]); // pushing food to the snake body position
        score++;// increase score

        highScore = score >= highScore ? score : highScore;
        localStorage.setItem("high-score",highScore);
        scoreElement.innerText = `Score: ${score}` ;
        highScoreElement.innerText = `High Score: ${highScore}`;
    }
    for (let i = snakeBody.length-1;i>0;i--) {
        //shifting forward the values of snake body one by one 
        snakeBody[i] = snakeBody[i-1];
        
    }
    snakeBody[0] =[snakeX,snakeY];
  
    //continous change in snake head position based on current velocity

    snakeX += velocityX;
    snakeY += velocityY;
//checks if snake head is outr of the wall 
    if(snakeX <=0 || snakeX >30 || snakeY <=0 || snakeY > 30) {
        gameOver=true;
    }
        
        
    for(let i=0; i< snakeBody.length;   i++){
      //div for each start of snakes body  
    
    htmlMarkup += `<div class="head" style="grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`; 
     // checking if the snake head hit the body,if so set gameover is true
    if( i != 0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]) {
        gameOver=true;
    }
    }
    playBoard.innerHTML = htmlMarkup;

}
changeFoodPosition();
setIntervalId = setInterval(initGame, 125);
document.addEventListener("keydown", changeDirection);










