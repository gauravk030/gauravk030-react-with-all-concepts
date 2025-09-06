import { useState } from "react";

/**
 * useState is a React Hook that lets you add a state variable to your component.
 * 
 * Usage : Adding state to a component 
 * 
 *  The convention is to name state variables like [something, setSomething] using array destructuring.
    useState returns an array with exactly two items:
    1. The current state of this state variable, initially set to the initial state you provided.
    2. The set function that lets you change it to any other value in response to interaction.
 */
interface CounterState {
    count:number
}

const Counter = ({count}:CounterState) =>{
    const [state,setState] = useState(({count:0}));

    const handleIncrement = () =>{
        setState((prevState) => ({count:prevState.count + 1}));
    };

    return (
        <div>
            <p>Count {state.count}</p>
            <button onClick={handleIncrement}>Counter</button>
        </div>
    )
};


export default Counter;