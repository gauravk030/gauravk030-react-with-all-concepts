import React, { useInsertionEffect } from "react";

type DynamicStyleProps = {
    className:string;
    style:string;
};

function useDynamicStyle(className:string, style:string) {
  useInsertionEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `.${className} { ${style} }`;
    document.head.appendChild(styleTag);

    // cleanup
    return () => {
      document.head.removeChild(styleTag);
    };
  }, [className, style]);
}

export default function UseInsertion() {
  useDynamicStyle("my-btn", "background: blue; color: white; padding: 10px;");

  return <button className="my-btn">Click Me</button>;
}