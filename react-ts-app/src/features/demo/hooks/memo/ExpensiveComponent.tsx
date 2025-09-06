import { useMemo } from "react";

type ExpensiveComponentProps = {
    number:number
};

export default function ExpensiveComponent({number}:ExpensiveComponentProps){
    const expensiveCalculation = (num:number) =>{
        console.log('Calculating...');
    let result = 0;
    for (let i = 0; i < 1e7; i++) {
      result += num * i;
    }
    return result;
    };  

    const calculatedValue = useMemo(() => expensiveCalculation (number),[number])
    return (<p>Result....{calculatedValue}</p>);
};



