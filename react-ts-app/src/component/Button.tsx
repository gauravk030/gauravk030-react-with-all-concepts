import React from 'react';

type ButtonProps = {
  text: string;
  onClick?: () => void;
  disabled?: boolean;
};

const Button = ({ text, onClick, disabled }:ButtonProps) => (
  <button onClick={onClick} disabled={disabled}>
    {text}
  </button>
);

export default Button;