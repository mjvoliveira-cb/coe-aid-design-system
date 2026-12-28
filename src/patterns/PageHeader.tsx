import { type ReactNode } from "react";

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  actions,
  breadcrumbs,
  className,
  description,
  title,
}: PageHeaderProps) {
  const classes = ["aid-ds-page-header", className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      {breadcrumbs != null && (
        <div className="aid-ds-page-header__breadcrumbs">{breadcrumbs}</div>
      )}
      <div className="aid-ds-page-header__main">
        <div className="aid-ds-page-header__copy">
          <h1 className="aid-ds-page-header__title">{title}</h1>
          {description != null && (
            <p className="aid-ds-page-header__description">{description}</p>
          )}
        </div>
        {actions != null && (
          <div className="aid-ds-page-header__actions">{actions}</div>
        )}
      </div>
    </header>
  );
}

PageHeader.displayName = "PageHeader";
