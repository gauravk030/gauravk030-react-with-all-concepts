import React from 'react';

type ButtonProps = {
  text: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset"; // 🔑 allows form submission
};

const Button = ({ text, onClick, disabled, type = "button" }: ButtonProps) => (
  <button type={type} onClick={onClick} disabled={disabled}>
    {text}
  </button>
);

export default Button;
