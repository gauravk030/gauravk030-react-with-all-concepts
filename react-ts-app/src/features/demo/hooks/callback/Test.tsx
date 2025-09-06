import { useState } from "react";
type ButtonProps = {
    onClick:() => void; 
}

const Button = ({onClick}:ButtonProps)=>{
    console.log("Client re-render");
    return <button onClick={onClick}>Increment</button>
};
export default function Test(){
    const [count,setCount] = useState(0);

    const handleIncrement = ()=>{
        setCount(count => count + 1);
    }

    return (
        <div>
            <h1>Count is {count}</h1>
            <Button onClick={handleIncrement}/>
        </div>
    );
}