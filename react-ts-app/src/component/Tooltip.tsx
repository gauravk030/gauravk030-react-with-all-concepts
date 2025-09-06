import { useRef, useLayoutEffect, useState, ReactNode, RefObject } from "react";
import { createPortal } from "react-dom";
import TooltipContainer from "./TooltipContainer";

type Rect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

type TooltipProps = {
  children: ReactNode;
  targetRect: Rect | null;
};

export default function Tooltip({ children, targetRect }: TooltipProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tooltipHeight, setTooltipHeight] = useState<number>(0);

  useLayoutEffect(() => {
    if (ref.current) {
      const { height } = ref.current.getBoundingClientRect();
      setTooltipHeight(height);
      console.log("Measured tooltip height: " + height);
    }
  }, []);

  let tooltipX = 0;
  let tooltipY = 0;

  if (targetRect !== null) {
    tooltipX = targetRect.left;
    tooltipY = targetRect.top - tooltipHeight;

    if (tooltipY < 0) {
      tooltipY = targetRect.bottom;
    }
  }

  return createPortal(
    <TooltipContainer
      x={tooltipX}
      y={tooltipY}
      contentRef={ref as RefObject<HTMLDivElement>}
    >
      {children}
    </TooltipContainer>,
    document.body
  );
}
