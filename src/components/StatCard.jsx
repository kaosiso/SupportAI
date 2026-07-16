export default function StatCard({ value, title }) {
  return (
    <div className="rounded-2xl bg-slate-700/40 p-8 text-center transition hover:bg-slate-700">

      <h2 className="text-4xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        {title}
      </p>

    </div>
  );
}