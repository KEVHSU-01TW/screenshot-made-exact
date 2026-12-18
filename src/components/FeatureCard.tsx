import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
};

export function FeatureCard({ icon: Icon, title, subtitle, description }: FeatureCardProps) {
  return (
    <article className="reveal-on-scroll shadow-card group rounded-2xl border bg-card p-6 transition-colors hover:border-primary/50 sm:p-8">
      <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-xl font-semibold text-card-foreground">{title}</h3>
      <p className="mt-1 text-sm font-medium text-primary-glow">{subtitle}</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
