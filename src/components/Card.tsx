import { forwardRef, type HTMLAttributes } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  function Card({ children, className, ...props }, ref) {
    const classes = ["aid-ds-card", className].filter(Boolean).join(" ");

    return (
      <div {...props} ref={ref} className={classes}>
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";
