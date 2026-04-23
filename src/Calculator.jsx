import React from "react";
import { evaluate } from "mathjs";
import "./Calculator.css";

function Calculator() {
    const [expression, setExpression] = React.useState("");
    const [result, setResult] = React.useState("0");
    const [justEvaluated, setJustEvaluated] = React.useState(false);
    const formatExpression = (exp) => {
        let formatted = exp
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        formatted = formatted.replace(
            /(\d+\.?\d*)([+\-])(\d+\.?\d*)%/g,
            (_, base, operator, percent) => {
                return `${base}${operator}(${base}*${percent}/100)`;
            },
        );

        formatted = formatted.replace(
            /(\d+\.?\d*)%/g,
            (_, num) => `(${num}/100)`,
        );

        return formatted;
    };
    const isOperator = (val) => ["+", "−", "×", "÷"].includes(val);
    const appendValue = (value) => {
        if (justEvaluated && !isOperator(value)) {
            setExpression(value);
            setResult("0");
            setJustEvaluated(false);
            return;
        }
        if (justEvaluated && isOperator(value)) {
            setExpression(result + value);
            setJustEvaluated(false);
            return;
        }
        setExpression((prev) => prev + value);
    };
    const handleEqual = () => {
        try {
            if (!expression) return;
            const formatted = formatExpression(expression);
            const evalResult = evaluate(formatted).toString();
            setResult(evalResult);
            setJustEvaluated(true);
        } catch {
            setResult("Error");
            setJustEvaluated(true);
        }
    };
    const clearAll = () => {
        setExpression("");
        setResult("0");
        setJustEvaluated(false);
    };
    const clearEntry = () => {
        setExpression("");
        setJustEvaluated(false);
    };
    const deleteLast = () => {
        if (justEvaluated) {
            setResult((prev) => {
                const newVal = prev.length > 1 ? prev.slice(0, -1) : "0";
                return newVal;
            });
            return;
        }
        setExpression((prev) => prev.slice(0, -1));
    };
    React.useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key;
            if (!isNaN(key) || key === ".") {
                appendValue(key);
            } else if (["+", "-", "*", "/"].includes(key)) {
                const opMap = {
                    "*": "×",
                    "/": "÷",
                    "+": "+",
                    "-": "−",
                };
                appendValue(opMap[key]);
            } else if (key === "Enter") {
                e.preventDefault();
                handleEqual();
            } else if (key === "Backspace") {
                deleteLast();
            } else if (key === "Delete") {
                clearAll();
            } else if (key === "%") {
                appendValue("%")
            } else if (key === "Escape") {
                clearEntry();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [expression, result, justEvaluated]);
    const buttons = [
        "CE",
        "⌫",
        "%",
        "÷",
        "7",
        "8",
        "9",
        "×",
        "4",
        "5",
        "6",
        "−",
        "1",
        "2",
        "3",
        "+",
        "00",
        "0",
        ".",
        "=",
    ];
    const handleButtonClick = (btn) => {
        switch (btn) {
            case "CE":
                clearEntry();
                break;
            case "⌫":
                deleteLast();
                break;
            case "%":
                appendValue("%")
                break;
            case "=":
                handleEqual();
                break;
            case "00":
                appendValue("00");
                break;
            default:
                appendValue(btn);
        }
    };
    return (
        <div className="calculator">
            <div className="display">
                <div className="input">{expression || "0"}</div>
                <div className="output">{result}</div>
            </div>
            <div className="buttons">
                {buttons.map((btn, index) => (
                    <button
                        key={index}
                        className={`btn ${btn === "=" ? "equal" : ""}`}
                        onClick={() => handleButtonClick(btn)}
                    >
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
}
export default Calculator;
