let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#btn");
let newGamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (
            boxes[a].innerText &&
            boxes[a].innerText === boxes[b].innerText &&
            boxes[b].innerText === boxes[c].innerText
        ) {
            showWinner(boxes[a].innerText);
            return true;
        }
    }
    return false;
}

function showWinner(winner) {
    msg.innerText = `Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    gameActive = false;
}

function checkDraw() {
    return [...boxes].every(box => box.innerText !== "");
}

function handleBoxClick(e) {
    if (!gameActive || e.target.innerText !== "") return;
    e.target.innerText = turn;
    if (checkWinner()) return;
    if (checkDraw()) {
        msg.innerText = "It's a Draw!";
        msgcontainer.classList.remove("hide");
        gameActive = false;
        return;
    }
    turn = turn === "X" ? "O" : "X";
}

boxes.forEach(box => box.addEventListener("click", handleBoxClick));

function resetGame() {
    boxes.forEach(box => box.innerText = "");
    turn = "X";
    gameActive = true;
    msgcontainer.classList.add("hide");
}

resetbtn.addEventListener("click", resetGame);
newGamebtn.addEventListener("click", resetGame);