import FeatureCard from "./FeatureCard";
import { features } from "../data/features";

export default function Features() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
          Everything You Need to Delight Your Customers
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center leading-8 text-slate-500">
          Powerful AI tools that automate customer support,
          improve response times, and increase customer satisfaction.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>

    </section>
  );
}