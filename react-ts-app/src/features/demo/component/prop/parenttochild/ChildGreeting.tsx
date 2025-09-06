import GreetingProps from "./GreetingProps";

const Greeting = ({name,age}:GreetingProps) =>{
    return (
        <div>
        <h1>Hello, {name}!</h1>
        {age && <p>You are {age} years old.</p>}
        </div>
    )
}

export default Greeting;