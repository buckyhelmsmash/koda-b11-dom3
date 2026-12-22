# Chessboard

A learning project about **HTML DOM manipulation** — building an 8×8 chessboard entirely from JavaScript with `document.createElement()`. The HTML body starts out completely empty; every element on the page is created, styled, and inserted at runtime.

![Chessboard rendered in the browser](snapshot.png)

## DOM concepts covered

| Concept                         | Where it's used                                                         |
| ------------------------------- | ----------------------------------------------------------------------- |
| `document.createElement()`      | Creates the `<h1>` title, the `.board` container, and every `.square`   |
| `textContent`                   | Sets the heading text to "Chessboard"                                   |
| `className` / `classList.add()` | Assigns the board's class and toggles `.light` / `.dark` on each square |
| `appendChild()`                 | Places each square inside the board container                           |
| `prepend()`                     | Inserts the title at the very top of `<body>`                           |
| `after()`                       | Inserts the board immediately after the title                           |

## How it works

`index.html` only loads `style.css` and `script.js`. Everything visible is built in `script.js`:

1. **Title** — an `<h1>` is created and prepended to `<body>`.

```js
const title = document.createElement("h1");
title.textContent = "Chessboard
document.body.prepend(title);
```

2. **Board** — a `.board` container is created and placed right after the title with `title.after(board)`.

```js
const board = document.createElement("div");
board.className = "board";
title.after(board);
```

3. **Squares** — a nested `row` × `col` loop creates 64 `.square` elements. Each one is colored by parity:

   ```js
   for (let row = 0; row < 8; row++) {
     for (let col = 0; col < 8; col++) {
       const square = document.createElement("div");
       square.classList.add("square");

       if ((col + row) % 2 === 0) {
         square.classList.add("light");
       } else {
         square.classList.add("dark");
       }

       board.appendChild(square);
     }
   }
   ```

   Adding the row and column indices and checking for evenness is what produces the classic alternating pattern — neighbors always differ by one, so they always flip color.

The board is laid out as a CSS grid with eight fixed `60px` columns and rows. Squares are `whitesmoke` (light) and `black` (dark).

## CSS Explain

1. **Reset and Layout** --- reset entire box-sizing, margin, and padding. set the the page height to match the screen height, and define the body latout into flex-column and center the aigment of the childern

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: white;
}
```

2. **Chess Grid Layout** --- create the 8x8 chess layput

```css
.board {
  display: grid;
  grid-template-columns: repeat(8, 60px);
  grid-template-rows: repeat(8, 60px);
  border: 2px solid gray;
}
```

![Chess 8x8 Layout](snapshot2.png)

3. **Chess Board Dark and Light Square**

```css
.square {
  width: 60px;
  height: 60px;
}

.light {
  background-color: whitesmoke;
}

.dark {
  background-color: black;
}
```
