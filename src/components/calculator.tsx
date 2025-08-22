"use client";

import { useReducer } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MathFactsDialog } from "./math-facts-dialog";

type State = {
  currentOperand: string;
  previousOperand: string | null;
  operation: string | null;
  overwrite: boolean;
  equation: string | null;
};

type Action =
  | { type: "ADD_DIGIT"; payload: string }
  | { type: "CHOOSE_OPERATION"; payload: string }
  | { type: "CLEAR" }
  | { type: "EVALUATE" };

const initialState: State = {
  currentOperand: "0",
  previousOperand: null,
  operation: null,
  overwrite: true,
  equation: null,
};

function evaluate({
  currentOperand,
  previousOperand,
  operation,
}: State): State {
  const prev = parseFloat(previousOperand!);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return initialState;
  let computation = 0;
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case "/":
      if (current === 0) {
        return { ...initialState, currentOperand: "Error", overwrite: true, equation: null };
      }
      computation = prev / current;
      break;
  }

  const resultString = computation.toString();
  const equation = `${previousOperand} ${operation} ${currentOperand} = ${resultString}`;

  return {
    ...initialState,
    currentOperand: resultString,
    overwrite: true,
    equation: equation,
  };
}

function reducer(state: State, { type, payload }: Action): State {
  switch (type) {
    case "ADD_DIGIT":
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload,
          overwrite: false,
          equation: null,
        };
      }
      if (payload === "0" && state.currentOperand === "0") return state;
      if (payload === "." && state.currentOperand.includes(".")) return state;
      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload}`,
      };

    case "CHOOSE_OPERATION":
      if (state.currentOperand === "Error") return initialState;
      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload,
          previousOperand: state.currentOperand,
          currentOperand: "0",
          overwrite: true,
        };
      }
      
      if (state.overwrite) {
        return {
          ...state,
          operation: payload,
        };
      }
      
      const evaluatedState = evaluate(state);
      return {
        ...evaluatedState,
        operation: payload,
        previousOperand: evaluatedState.currentOperand,
        currentOperand: "0",
        overwrite: true,
      };

    case "CLEAR":
      return initialState;

    case "EVALUATE":
      if (
        state.operation == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      return evaluate(state);

    default:
      return state;
  }
}

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null) {
  if (operand == null) return "";
  if (operand === "Error") return "Error";
  const [integer, decimal] = operand.split(".");
  if (decimal == null) return INTEGER_FORMATTER.format(parseFloat(integer));
  return `${INTEGER_FORMATTER.format(parseFloat(integer))}.${decimal}`;
}

export default function Calculator() {
  const [{ currentOperand, previousOperand, operation, equation }, dispatch] = useReducer(reducer, initialState);

  return (
    <Card className="shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
      <CardContent className="p-4">
        <div className="bg-background/50 rounded-lg p-4 mb-4 text-right break-words break-all min-h-[100px] flex flex-col justify-end">
          <div className="text-muted-foreground text-2xl h-8">
            {previousOperand ? `${formatOperand(previousOperand)} ${operation}` : ''}
          </div>
          <div className="text-foreground text-5xl font-bold" data-testid="display">
            {formatOperand(currentOperand)}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <Button
            size="lg"
            variant="secondary"
            className="col-span-2 text-2xl active:scale-95 transition-transform"
            onClick={() => dispatch({ type: "CLEAR" })}
          >
            AC
          </Button>
          <MathFactsDialog equation={equation} />
          <Button
            size="lg"
            variant="default"
            className="text-2xl active:scale-95 transition-transform"
            onClick={() => dispatch({ type: "CHOOSE_OPERATION", payload: "/" })}
          >
            &divide;
          </Button>

          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "7" })}>7</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "8" })}>8</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "9" })}>9</Button>
          <Button size="lg" variant="default" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "CHOOSE_OPERATION", payload: "*" })}>&times;</Button>

          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "4" })}>4</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "5" })}>5</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "6" })}>6</Button>
          <Button size="lg" variant="default" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "CHOOSE_OPERATION", payload: "-" })}>-</Button>
          
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "1" })}>1</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "2" })}>2</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "3" })}>3</Button>
          <Button size="lg" variant="default" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "CHOOSE_OPERATION", payload: "+" })}>+</Button>

          <Button size="lg" variant="secondary" className="col-span-2 text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "0" })}>0</Button>
          <Button size="lg" variant="secondary" className="text-2xl active:scale-95 transition-transform" onClick={() => dispatch({ type: "ADD_DIGIT", payload: "." })}>.</Button>
          <Button size="lg" className="text-2xl bg-accent hover:bg-accent/90 text-accent-foreground active:scale-95 transition-transform" onClick={() => dispatch({ type: "EVALUATE" })}>=</Button>
        </div>
      </CardContent>
    </Card>
  );
}