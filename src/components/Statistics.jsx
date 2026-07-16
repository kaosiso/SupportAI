import StatCard from "./StatCard";
import { stats } from "../data/stat";

export default function Statistics() {
  return (
    <section className="bg-slate-800 py-20">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
          Great Support Drives Great Business
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center leading-8 text-slate-300">
          Businesses that embrace AI support reduce costs, improve
          customer satisfaction, and grow faster.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => (
            <StatCard
              key={stat.value}
              {...stat}
            />
          ))}

        </div>

      </div>

    </section>
  );
}