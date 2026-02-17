"use client";

import { ExternalLink } from "lucide-react";
import { caseStudies } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

export default function Cases() {
  return (
    <section id="cases" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
            Portfólio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Cases que falam por <span className="gradient-text">si</span>.
          </h2>
          <p className="text-dark-muted max-w-2xl mx-auto text-lg">
            Resultados reais de clientes reais. Números que comprovam a
            eficiência da nossa estratégia.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((item, index) => (
            <MotionWrapper key={item.title} delay={index * 0.1}>
              <div className="group relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden hover:border-accent/30 transition-all glow-hover">
                {/* Image placeholder */}
                <div className="aspect-[16/10] bg-dark-surface flex items-center justify-center relative overflow-hidden">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-2">
                      <ExternalLink size={24} className="text-accent" />
                    </div>
                    <p className="text-dark-muted text-xs">Preview do projeto</p>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <span className="text-xs text-accent font-medium">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-1 mb-2">
                    {item.title}
                  </h3>
                  <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-semibold px-3 py-1.5 rounded-lg">
                    {item.result}
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
