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
      className="group relative flex h-full aspect-square flex-col overflow-hidden rounded-3xl border border-[#ddd8ce] bg-[#fffdf8] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6f8f83]/50 hover:shadow-2xl hover:shadow-[#173f35]/8 sm:rounded-[28px] md:aspect-auto md:p-7"
    >
      {service.popular && (
        <span className="absolute right-2 top-2 rounded-full bg-[#c9a45c]/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#9a783b] md:right-5 md:top-5 md:px-3 md:py-1 md:text-[11px]">
          Popular
        </span>
      )}

      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#173f35] text-white transition-transform duration-300 group-hover:scale-105 md:h-13 md:w-13">
        <Icon size={16} className="md:h-[22px] md:w-[22px]" />
      </div>

      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#c47a5a] md:mt-6 md:text-xs">
        {service.category}
      </span>

      <h3 className="mt-1 line-clamp-2 text-sm font-semibold tracking-tight text-[#173f35] md:mt-2 md:line-clamp-none md:text-xl">
        {service.title}
      </h3>

      <p className="mt-3 hidden flex-1 text-sm leading-6 text-[#68736f] md:block">
        {service.shortDescription}
      </p>

      <div className="mt-6 hidden items-end justify-between border-t border-[#ddd8ce] pt-4 md:flex md:mt-7 md:pt-5">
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