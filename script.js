const title = document.createElement("h1");
title.textContent = "Chess";

document.body.append(title);

const board = document.createElement("div");
board.className = "board";
document.body.appendChild(board);
const square = document.createElement("div");
square.classList.add("square");
board.appendChild(square);
