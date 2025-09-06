import React, { createContext, useContext, useState } from 'react'
import Panel from "../../../../component/Panel";
import "./styles.css";
import Button from '../../../../component/Button';

/**
 * Allows you to access context data directly in a functional component without manually using a 
 * <Context.Consumer> wrapper.
 * 
 * Use useContext when:
 * 1.You have global data you want to share across multiple components (e.g., theme, user auth, language, etc.)
 * 2.You want to avoid prop drilling (passing props through many levels).
 */

const ThemeContext = createContext<Theme>('light');

// Define type for theme
type Theme = 'light' | 'dark';


export default function MyApp(){    
    const [theme,setTheme] =useState<Theme>('light');
    return(
       <ThemeContext value={theme}>
            <Form />
            <label>
                <input type="checkbox"
                    checked={theme == 'dark'}
                    onChange={(e) => {
                        setTheme(e.target.checked?'dark':'light')
                    }}
                />
                Use Dark Mode
            </label>
       </ThemeContext>
    );
}

function Form({ children  }:any){
    return (
        <Panel title="Welcome" ThemeContext={ThemeContext}>
            <Button text="Sign up"/>
            <Button text="Log in"/>
        </Panel>
    );
}