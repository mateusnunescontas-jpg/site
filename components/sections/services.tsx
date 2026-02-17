"use client";

import { Globe, TrendingUp, BarChart3, ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={28} />,
  TrendingUp: <TrendingUp size={28} />,
  BarChart3: <BarChart3 size={28} />,
};

export default function Services() {
  return (
    <section id="servicos" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
            Serviços
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Tudo que seu negócio precisa para{" "}
            <span className="gradient-text">crescer online</span>.
          </h2>
          <p className="text-dark-muted max-w-2xl mx-auto text-lg">
            Três pilares que, juntos, formam uma máquina de aquisição de
            clientes para sua empresa.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <MotionWrapper key={service.slug} delay={index * 0.15}>
              <a
                href={`/servicos/${service.slug}`}
                className="block group h-full"
              >
                <div className="gradient-border bg-dark-card rounded-2xl p-8 h-full hover:bg-dark-surface transition-colors duration-300 glow-hover">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 text-accent group-hover:bg-accent/20 transition-colors">
                    {iconMap[service.icon]}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-dark-muted leading-relaxed mb-6 text-sm">
                    {service.shortDescription}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-dark-text"
                      >
                        <span className="w-1 h-1 bg-accent rounded-full shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-sm text-accent font-medium group-hover:gap-2 transition-all">
                    Saiba mais <ArrowRight size={14} />
                  </span>
                </div>
              </a>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
