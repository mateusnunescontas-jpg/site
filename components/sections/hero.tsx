"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, TrendingUp, Wrench } from "lucide-react";
import { stats } from "@/lib/data";

function SiteMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-lg mx-auto"
    >
      {/* Glow behind */}
      <div className="absolute -inset-8 bg-primary/10 rounded-full blur-[80px] animate-pulse" />

      {/* Browser frame */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-2xl shadow-primary/10"
      >
        {/* Browser bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-dark-surface border-b border-dark-border">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-dark-card/80 rounded-md px-3 py-1 text-[10px] text-dark-muted text-center truncate">
              nexadominus.com.br
            </div>
          </div>
        </div>

        {/* Site content */}
        <div className="p-5 space-y-4">
          {/* Nav mock */}
          <div className="flex items-center justify-between">
            <div className="w-16 h-3 rounded bg-gradient-to-r from-primary to-accent" />
            <div className="flex gap-3">
              <div className="w-10 h-2 rounded bg-dark-border" />
              <div className="w-10 h-2 rounded bg-dark-border" />
              <div className="w-10 h-2 rounded bg-dark-border" />
            </div>
          </div>

          {/* Hero mock */}
          <div className="pt-4 space-y-3">
            <motion.div
              animate={{ width: ["0%", "85%"] }}
              transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
              className="h-4 rounded bg-gradient-to-r from-text-primary/30 to-text-primary/10"
            />
            <motion.div
              animate={{ width: ["0%", "65%"] }}
              transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
              className="h-4 rounded bg-gradient-to-r from-text-primary/20 to-text-primary/5"
            />
            <motion.div
              animate={{ width: ["0%", "45%"] }}
              transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
              className="h-2.5 rounded bg-dark-muted/20 mt-2"
            />
          </div>

          {/* CTA mock */}
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="w-24 h-7 rounded-lg bg-gradient-to-r from-primary to-accent mt-2"
          />

          {/* Cards mock */}
          <div className="grid grid-cols-3 gap-3 pt-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.8 + i * 0.2 }}
                className="bg-dark-surface border border-dark-border rounded-lg p-3 space-y-2"
              >
                <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-sm bg-accent/40" />
                </div>
                <div className="w-full h-1.5 rounded bg-dark-border" />
                <div className="w-3/4 h-1.5 rounded bg-dark-border/60" />
              </motion.div>
            ))}
          </div>

          {/* Stats bar mock */}
          <div className="flex items-end gap-2 pt-2 h-16">
            {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: 2.4 + i * 0.1, ease: "easeOut" }}
                className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-accent/20"
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 2.8 }}
        className="absolute -bottom-4 -left-4 bg-dark-card border border-dark-border rounded-xl px-3 py-2 shadow-lg shadow-primary/10"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="w-7 h-7 rounded-lg bg-green-500/15 flex items-center justify-center">
            <TrendingUp size={14} className="text-green-400" />
          </div>
          <div>
            <p className="text-[10px] text-dark-muted">Conversões</p>
            <p className="text-xs font-bold text-green-400">+320%</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating speed badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 3.1 }}
        className="absolute -top-3 -right-3 bg-dark-card border border-dark-border rounded-xl px-3 py-2 shadow-lg shadow-primary/10"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2"
        >
          <div className="w-7 h-7 rounded-lg bg-accent/15 flex items-center justify-center">
            <Zap size={14} className="text-accent" />
          </div>
          <div>
            <p className="text-[10px] text-dark-muted">Velocidade</p>
            <p className="text-xs font-bold text-accent">0.8s</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-8">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                Resultados reais para negócios reais
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
            >
              Criamos sites que{" "}
              <span className="gradient-text">convertem</span> e campanhas que{" "}
              <span className="gradient-text">escalam</span>.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg sm:text-xl text-dark-muted leading-relaxed mb-10 max-w-xl"
            >
              Sites de alta performance, gestão de tráfego estratégica e análise
              de negócio para empresas que querem dominar o digital.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <a
                href="#contato"
                className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-accent-from to-accent-to text-white px-8 py-4 rounded-xl font-semibold text-base hover:opacity-90 transition-opacity group"
              >
                Solicitar Orçamento
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#cases"
                className="inline-flex items-center gap-2 text-dark-text border border-dark-border hover:border-dark-muted px-8 py-4 rounded-xl font-medium text-base transition-colors"
              >
                <Play size={16} className="text-accent" />
                Ver Portfólio
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-dark-border"
            >
              {stats.map((stat) => {
                const Icon =
                  stat.icon === "Zap" ? Zap :
                    stat.icon === "TrendingUp" ? TrendingUp :
                      Wrench;

                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                      <Icon size={18} />
                    </div>
                    <span className="text-sm font-medium text-dark-text group-hover:text-white transition-colors">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right: Animated site mockup */}
          <div className="hidden lg:block">
            <SiteMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
