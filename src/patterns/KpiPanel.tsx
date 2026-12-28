import { type ReactNode } from "react";
import { Badge, type BadgeProps } from "../components/Badge";
import { Card } from "../components/Card";

export interface KpiItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
  description?: ReactNode;
  status?: {
    label: ReactNode;
    variant?: BadgeProps["variant"];
  };
}

export interface KpiPanelProps {
  items: readonly KpiItem[];
  title?: ReactNode;
  className?: string;
}

export function KpiPanel({ className, items, title }: KpiPanelProps) {
  const classes = ["aid-ds-kpi-panel", className].filter(Boolean).join(" ");

  return (
    <section className={classes} aria-label={title == null ? "Key metrics" : undefined}>
      {title != null && <h2 className="aid-ds-kpi-panel__title">{title}</h2>}
      <div className="aid-ds-kpi-panel__grid">
        {items.map((item) => (
          <Card className="aid-ds-kpi-panel__card" key={item.key}>
            <dl className="aid-ds-kpi-panel__metric">
              <dt>{item.label}</dt>
              <dd className="aid-ds-kpi-panel__value">{item.value}</dd>
            </dl>
            {item.description != null && (
              <p className="aid-ds-kpi-panel__description">{item.description}</p>
            )}
            {item.status != null && (
              <Badge
                className="aid-ds-kpi-panel__status"
                variant={item.status.variant}
              >
                {item.status.label}
              </Badge>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

KpiPanel.displayName = "KpiPanel";
