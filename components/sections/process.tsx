"use client";

import { processSteps } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

export default function Process() {
  return (
    <section id="processo" className="py-24 relative">
      <div className="absolute inset-0 dot-pattern opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionWrapper className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
            Nosso Processo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Do briefing ao <span className="gradient-text">resultado</span>.
          </h2>
          <p className="text-dark-muted max-w-2xl mx-auto text-lg">
            Um processo claro e transparente, para que você saiba exatamente o
            que esperar em cada etapa.
          </p>
        </MotionWrapper>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <MotionWrapper key={step.number} delay={index * 0.1}>
                <div className="relative bg-dark-card border border-dark-border rounded-2xl p-6 text-center hover:border-accent/30 transition-colors group">
                  {/* Number */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-from to-accent-to flex items-center justify-center mx-auto mb-4 text-white font-bold text-sm">
                    {step.number}
                  </div>
                  <h3 className="text-white font-bold mb-2">{step.title}</h3>
                  <p className="text-dark-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
