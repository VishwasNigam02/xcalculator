import { useState } from "react";
import evaluate from "./evaluate";
import "./App.css";

const BUTTONS = [
  "7", "8", "9", "+",
  "4", "5", "6", "-",
  "1", "2", "3", "*",
  "C", "0", "=", "/",
];

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const updateExpression = (newExpression) => {
    setExpression(newExpression);
    setResult("");
  };

  const calculate = () => {
    try {
      setResult(String(evaluate(expression)));
    } catch {
      setResult("Error");
    }
  };

  const handleClick = (button) => {
    if (button === "=") {
      calculate();
    } else if (button === "C") {
      updateExpression("");
    } else {
      updateExpression(expression + button);
    }
  };

  return (
    <main className="calculator">
      <h1>React Calculator</h1>
      <input
        type="text"
        aria-label="Expression"
        value={expression}
        onChange={(event) => updateExpression(event.target.value)}
        onKeyDown={(event) => event.key === "Enter" && calculate()}
      />
      {result && (
        <div className="result" role="status">
          {result}
        </div>
      )}
      <section className="buttons" aria-label="Calculator buttons">
        {BUTTONS.map((button) => (
          <button key={button} type="button" onClick={() => handleClick(button)}>
            {button}
          </button>
        ))}
      </section>
    </main>
  );
}

export default App;
