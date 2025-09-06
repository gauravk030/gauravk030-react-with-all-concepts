import { useContext } from "react";

type PanelProps = {
    title:string,
    children:React.ReactNode
    ThemeContext?:any
}

export default function Panel({title,ThemeContext,children}:PanelProps){
    const theme = useContext(ThemeContext);
    const className = 'panel-'+ theme;
    return(
        <section className={className}>
            <h1>{title}</h1>
            {children}
        </section>
    );
}

