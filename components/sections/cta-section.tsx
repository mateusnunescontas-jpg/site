"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

export default function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionWrapper>
          <div className="gradient-border bg-dark-card rounded-3xl p-12 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
              Pronto para{" "}
              <span className="gradient-text">dominar o digital</span>?
            </h2>
            <p className="text-dark-muted text-lg mb-10 max-w-xl mx-auto">
              Vamos conversar sobre seu projeto. Resposta em até 2 horas
              durante o horário comercial.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contato"
                className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-accent-from to-accent-to text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity group"
              >
                Solicitar Orçamento
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white border border-dark-border hover:border-[#25D366] px-8 py-4 rounded-xl font-medium transition-colors"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                WhatsApp direto
              </a>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
