import { useReducer } from "react";

type State = {
  age: number;
};

type Action = {
  type: "incremented_age";
};

function reducer(state: State, action: Action): State {
  if (action.type === "incremented_age") {
    return { age: state.age + 1 };
  }
  throw new Error("Unknown action.");
}


export default function ReducerApp() {
  const [state, dispatch] = useReducer(reducer, { age: 42 });

  return (
    <>
      <button onClick={() => {
        dispatch({ type: 'incremented_age' })
      }}>
        Increment age
      </button>
      <p>Hello! You are {state.age}.</p>
    </>
  );
}