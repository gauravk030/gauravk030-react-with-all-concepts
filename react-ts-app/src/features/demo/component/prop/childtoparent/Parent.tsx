import Title from "../../../../../component/title";
import Child from "./Child";


const handleChildMessage = (msg:String)=>{
    alert(`from child: ${msg}`);
};

const handleGenericBtn = (msg:String)=>{
    alert(`from Generic Button: ${msg}`);
};


const Parent = ()=>{
    return (
        <div>
           <Title text="Parent Page"></Title>
           <Child sendMessage={handleChildMessage}></Child>
        </div>
    );
};

export default Parent;
