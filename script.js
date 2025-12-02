let boxes = document.querySelectorAll(".box");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let resetBtn = document.querySelector("#reset-btn");
let clickSound = new Audio("click.wav");
let winSound = new Audio("win.wav");

let xScore = 0;
let oScore = 0;
let drawScore = 0;

let xScoreE1 = document.querySelector("#xScore");
let oScoreE1 = document.querySelector("#oScore");
let drawScoreE1 = document.querySelector("#drawScore");

let turnO = true; //playerX, playerO

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
        boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.classList.remove("x-move", "o-move", "winner");
    });
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO) {
            box.innerText = "O";
            clickSound.play();
            box.classList.add("o-move");
            turnO = false;
        } else {
            box.innerText = "X";
            clickSound.play();
            box.classList.add("x-move");
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    drawScore++;
    drawScoreE1.innerText = drawScore;
    disableBoxes();
};

const showWinner = (winner, winningCombo) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    winningCombo.forEach((index) => {
        boxes[index].classList.add("winner");
    });
    disableBoxes();
};

const checkWinner = () => {
    let isWinnerFound = false;
    for( let pattern of winPatterns) {
        //console.log(pattern[0], pattern[1], pattern[2]);
        //console.log(boxes[pattern[0]].innerText, boxes[pattern[1]].innerText, boxes[pattern[2]].innerText);
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val, pattern);
                isWinnerFound = true;
                winSound.play();
                //boxes[pattern[0]].classList.add("winner");
                //boxes[pattern[1]].classList.add("winner");
                //boxes[pattern[2]].classList.add("winner");
                //return true;
                break;
            }
        }
            let allFilled = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                allFilled = false;
            }
        });

        if (!isWinnerFound && allFilled) {
            showDraw();
        }
    };

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
