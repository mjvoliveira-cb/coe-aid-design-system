import { type ReactNode } from "react";

export interface FilterBarProps {
  search?: ReactNode;
  filters?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function FilterBar({ actions, className, filters, search }: FilterBarProps) {
  const classes = ["aid-ds-filter-bar", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <div className="aid-ds-filter-bar__controls">
        {search != null && (
          <div className="aid-ds-filter-bar__search">{search}</div>
        )}
        {filters != null && (
          <div className="aid-ds-filter-bar__filters">{filters}</div>
        )}
      </div>
      {actions != null && (
        <div className="aid-ds-filter-bar__actions">{actions}</div>
      )}
    </div>
  );
}

FilterBar.displayName = "FilterBar";
