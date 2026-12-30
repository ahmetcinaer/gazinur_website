import { AppIcon } from "@/components/shared/AppIcon";
import type { MetricItem } from "@/types/content";

interface MetricStripProps {
  metrics: MetricItem[];
}

export function MetricStrip({ metrics }: MetricStripProps) {
  return (
    <section className="border-b border-border-soft bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {metrics.map((item) => (
          <div key={item.id} className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-fuel-cta dark:text-fuel-light">
              <AppIcon name={item.icon} className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-2xl font-extrabold text-ink tabular-nums">
                {item.value}
              </span>
              <span className="text-sm leading-snug text-ink-body">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
