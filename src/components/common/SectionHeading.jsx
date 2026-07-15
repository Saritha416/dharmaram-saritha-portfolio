function SectionHeading({
  subtitle,
  title,
  description,
}) {
  return (
    <div className="text-center mb-16">
      <p className="text-blue-600 font-semibold uppercase tracking-[0.3em]">
        {subtitle}
      </p>

      <h2 className="mt-4 text-5xl font-extrabold text-slate-900">
        {title}
      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default SectionHeading;