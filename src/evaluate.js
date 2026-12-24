const isOperator = (token) => ["+", "-", "*", "/"].includes(token);

// Splits "12+3*4" into ["12", "+", "3", "*", "4"]
const tokenize = (expression) => {
  const text = expression.replace(/\s/g, "");
  const tokens = text.match(/\d+(\.\d+)?|[-+*/]/g) || [];
  if (tokens.join("") !== text) throw new Error("Invalid character");
  return tokens;
};

// Works out an expression using BODMAS, without the unsafe eval().
// Throws an error if the expression is empty or incomplete.
function evaluate(expression) {
  const tokens = tokenize(expression);
  let position = 0;

  const readNumber = () => {
    const token = tokens[position++];
    if (token === "-") return -readNumber(); // negative number, as in 5*-3
    if (token === undefined || isOperator(token)) {
      throw new Error("Expected a number");
    }
    return Number(token);
  };

  // Multiplication and division come first
  const readTerm = () => {
    let value = readNumber();
    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const next = readNumber();
      value = operator === "*" ? value * next : value / next;
    }
    return value;
  };

  // Then addition and subtraction, from left to right
  let total = readTerm();
  while (position < tokens.length) {
    const operator = tokens[position++];
    const next = readTerm();
    total = operator === "+" ? total + next : total - next;
  }

  // Hide floating point noise such as 0.30000000000000004
  return Number(total.toPrecision(12));
}

export default evaluate;
