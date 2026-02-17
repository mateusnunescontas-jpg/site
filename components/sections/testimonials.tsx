"use client";

import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 relative">
      <div className="absolute inset-0 dot-pattern opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionWrapper className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            O que nossos clientes{" "}
            <span className="gradient-text">dizem</span>.
          </h2>
          <p className="text-dark-muted max-w-2xl mx-auto text-lg">
            A satisfação dos nossos clientes é o nosso maior indicador de
            sucesso.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <MotionWrapper key={t.name} delay={index * 0.1}>
              <div className="bg-dark-card border border-dark-border rounded-2xl p-8 hover:border-accent/20 transition-colors relative">
                <Quote
                  size={32}
                  className="text-accent/10 absolute top-6 right-6"
                />

                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-accent fill-accent"
                    />
                  ))}
                </div>

                <p className="text-dark-text leading-relaxed mb-6 text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-from to-accent-to flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {t.name}
                    </p>
                    <p className="text-dark-muted text-xs">
                      {t.role}, {t.company}
                    </p>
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
