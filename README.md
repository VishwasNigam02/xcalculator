# React Calculator

A calculator built with React. Enter an expression with the buttons or the keyboard, then press **=** (or Enter) to see the result.

## Features

- Adds, subtracts, multiplies and divides, following the BODMAS rule. For example, `2+3*4-5/1` gives `9`.
- **C** clears the expression and the result.
- Dividing a number by zero gives `Infinity`, and `0/0` gives `NaN`.
- An empty or incomplete expression, such as `5+`, gives `Error`.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xcalculator.git
cd xcalculator
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` shows the input, buttons and result, and keeps the expression and result in state.
- `src/evaluate.js` works out the answer. It splits the expression into numbers and operators, handles `*` and `/` first, then `+` and `-`. It doesn't use `eval()`, which can run any code it is given.
