import { ReactNode, useContext } from "react"

type PanelProps = {
    title:string,
    children:React.ReactNode,
    ThemeContext:any
}
export default function Panel2({title,children,ThemeContext}:PanelProps){
    const theme = useContext(ThemeContext);
    const className = 'panel-'+ theme;
    return (<section className={className}>
                <h1>{title}</h1>
                {children}
            </section>);
}