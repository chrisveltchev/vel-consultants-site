type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-white">
      <div className="container-shell section-pad space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">{title}</h1>
        <p className="max-w-3xl text-base leading-7 text-muted md:text-lg">{description}</p>
      </div>
    </section>
  );
}
