export default function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="eyebrow">{label}</p>
      <span aria-hidden className="heading-line" />
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-primary md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
