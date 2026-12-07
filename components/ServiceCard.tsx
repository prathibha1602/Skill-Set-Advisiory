import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  Scale,
  ShieldCheck,
} from "lucide-react";

import type { Service } from "@/data/services";

const icons = {
  building: Building2,
  calculator: Calculator,
  chart: ChartNoAxesCombined,
  shield: ShieldCheck,
  scale: Scale,
};

export default function ServiceCard({
  service,
}: {
  service: Service;
}) {
  const Icon = icons[service.icon];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6f8f83]/50 hover:shadow-2xl hover:shadow-[#173f35]/8 sm:rounded-[28px] sm:p-7"
    >
      {service.popular && (
        <span className="absolute right-5 top-5 rounded-full bg-[#c9a45c]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9a783b]">
          Popular
        </span>
      )}

      <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#173f35] text-white transition-transform duration-300 group-hover:scale-105">
        <Icon size={22} />
      </div>

      <span className="mt-6 text-xs font-semibold uppercase tracking-[0.15em] text-[#c47a5a]">
        {service.category}
      </span>

      <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#173f35] sm:text-xl">
        {service.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-[#68736f]">
        {service.shortDescription}
      </p>

      <div className="mt-6 flex items-end justify-between border-t border-[#ddd8ce] pt-4 sm:mt-7 sm:pt-5">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#68736f]">
            Starting from
          </p>

          <p className="mt-1 font-semibold text-[#26322f]">
            {service.startingPrice}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd8ce] text-[#173f35] transition-all group-hover:border-[#173f35] group-hover:bg-[#173f35] group-hover:text-white">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </Link>
  );
}