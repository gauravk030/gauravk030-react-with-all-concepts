import { useRef, useState } from "react";
import Tooltip from "./Tooltip";

type Rect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

type ButtonWithTooltipProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tooltipContent: React.ReactNode;
};

export default function ButtonWithTooltip({
  tooltipContent,
  ...rest
}: ButtonWithTooltipProps) {
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <button
        {...rest}
        ref={buttonRef}
        onPointerEnter={() => {
          if (buttonRef.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            setTargetRect({
              left: rect.left,
              top: rect.top,
              right: rect.right,
              bottom: rect.bottom,
            });
          }
        }}
        onPointerLeave={() => {
          setTargetRect(null);
        }}
      />
      {targetRect !== null && (
        <Tooltip targetRect={targetRect}>
          {tooltipContent}
        </Tooltip>
      )}
    </>
  );
}