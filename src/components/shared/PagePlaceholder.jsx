export default function PagePlaceholder({ eyebrow, title }) {
  return (
    <section className="page-shell py-20 sm:py-24 lg:py-28">
      <div className="glass-panel flex min-h-[60vh] flex-col justify-between p-8 sm:p-10 lg:p-14">
        <div className="space-y-5">
          <p className="section-label">{eyebrow}</p>
          <h1 className="section-heading">{title}</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.5rem] border border-dashed border-white/15 p-8" />
          <div className="rounded-[1.5rem] border border-dashed border-white/15 p-8" />
        </div>
      </div>
    </section>
  );
}

