interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-xl bg-white px-5 py-7 shadow-card sm:px-8 sm:py-9">
      <div className="relative z-10 max-w-xl">
        <h1 className="text-3xl font-bold leading-snug tracking-tight text-brand-dark sm:text-4xl sm:leading-snug">
          {title}
        </h1>
        <p className="mt-2 text-base leading-7 text-muted">{subtitle}</p>
      </div>
    </header>
  );
}
