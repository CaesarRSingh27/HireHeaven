import type { ReactNode } from "react";

type FreehandUnderlineProps = {
  children: ReactNode;
};

export default function FreehandUnderline({ children }: FreehandUnderlineProps) {
  return (
    <span className="freehand-underline">
      <span className="freehand-underline-text">{children}</span>
      <svg className="freehand-underline-ink" viewBox="0 0 320 32" aria-hidden="true" focusable="false">
        <path d="M3 25c36-10 67-9 97-3 22 4 31 10 43 2 10-7 17-10 31-3 31 15 75 3 143 0" />
      </svg>
    </span>
  );
}
