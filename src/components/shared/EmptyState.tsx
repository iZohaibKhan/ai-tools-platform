import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
}

export function EmptyState({ icon: Icon, title, description, actionText, actionHref }: EmptyStateProps) {
  return (
    <div className="py-24 text-center border border-white/8 bg-surface rounded-xl flex flex-col items-center justify-center">
      <div className="w-16 h-16 rounded-full bg-glass flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-display font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-md mb-6">{description}</p>
      
      {actionText && actionHref && (
        <Link href={actionHref} className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium transition-colors">
          {actionText}
        </Link>
      )}
    </div>
  );
}
