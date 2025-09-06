import Button from "../../../../../component/Button";

type ChildProp = { 
    sendMessage : (msg:string) => void;
};

const Child = ({sendMessage}:ChildProp) =>{
    return (
        <div>
            <div>
                <button onClick={()=>(sendMessage("Hello Parent"))}>Click Me!</button>
            </div>
            <div>    
                <Button text="Generic Button" onClick={()=>sendMessage("Hello Generic")}></Button>
            </div>
        </div>    
    );
};  

export default Child;