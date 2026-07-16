export default function FeatureCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-slate-400">

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">

        <Icon
          size={24}
          className="text-slate-600"
        />

      </div>

      <h3 className="mb-3 text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="leading-7 text-slate-500">
        {description}
      </p>

    </div>
  );
}