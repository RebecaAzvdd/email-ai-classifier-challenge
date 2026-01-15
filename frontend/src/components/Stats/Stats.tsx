import { stats } from "../../types/consts/utils";

export function Stats() {
  return (
    <section className="bg-[#0a0a0a] py-20">
      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-[#111] p-8"
          >
            <p className="text-3xl font-bold text-emerald-400">
              {stat.value}
            </p>
            <p className="mt-2 text-gray-400 text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
