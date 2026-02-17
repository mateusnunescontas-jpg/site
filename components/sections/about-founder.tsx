"use client";

import { motion } from "framer-motion";
import {
  Search,
  Zap,
  Target,
  Users,
  Globe,
  TrendingUp,
  BarChart3,
  MousePointer,
  Eye,
} from "lucide-react";
import MotionWrapper from "@/components/motion-wrapper";

const highlights = [
  {
    icon: <Search size={20} />,
    title: "SEO Avançado",
    description: "Seu site no topo do Google com estratégias de busca orgânica.",
  },
  {
    icon: <Zap size={20} />,
    title: "Performance",
    description: "Sites que carregam em menos de 1 segundo.",
  },
  {
    icon: <Target size={20} />,
    title: "Foco em ROI",
    description: "Cada decisão é orientada a gerar retorno mensurável.",
  },
  {
    icon: <Users size={20} />,
    title: "Parceria",
    description: "Não somos fornecedores, somos parceiros de crescimento.",
  },
];

function AboutIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Glow */}
      <div className="absolute -inset-8 bg-primary/8 rounded-full blur-[80px] animate-pulse" />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Main browser - Site */}
        <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-dark-surface border-b border-dark-border">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500/70" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
              <span className="w-2 h-2 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 mx-2">
              <div className="bg-dark-card/80 rounded px-3 py-1 text-[9px] text-dark-muted text-center">
                seusite.com.br
              </div>
            </div>
          </div>

          {/* Site content */}
          <div className="p-4 space-y-3">
            {/* Nav */}
            <div className="flex items-center justify-between">
              <div className="w-14 h-2.5 rounded bg-gradient-to-r from-primary to-accent" />
              <div className="flex gap-2">
                <div className="w-8 h-1.5 rounded bg-dark-border" />
                <div className="w-8 h-1.5 rounded bg-dark-border" />
                <div className="w-8 h-1.5 rounded bg-dark-border" />
              </div>
            </div>

            {/* Hero area */}
            <div className="pt-2 space-y-2">
              <motion.div
                animate={{ width: ["60%", "80%", "60%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="h-3 rounded bg-gradient-to-r from-text-primary/25 to-text-primary/8"
              />
              <div className="w-[55%] h-3 rounded bg-text-primary/12" />
              <div className="w-[40%] h-2 rounded bg-dark-muted/15 mt-1" />
            </div>

            {/* CTA */}
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-6 rounded-md bg-gradient-to-r from-primary to-accent"
            />

            {/* Image placeholder */}
            <div className="w-full h-20 rounded-lg bg-dark-surface border border-dark-border flex items-center justify-center">
              <Globe size={20} className="text-dark-muted/30" />
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                  className="bg-dark-surface border border-dark-border rounded-md p-2 space-y-1.5"
                >
                  <div className="w-5 h-5 rounded bg-primary/12 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-sm bg-accent/30" />
                  </div>
                  <div className="w-full h-1 rounded bg-dark-border" />
                  <div className="w-2/3 h-1 rounded bg-dark-border/50" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating: Google Search card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute -left-6 top-16 z-10"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="bg-dark-card border border-dark-border rounded-xl p-3 shadow-lg shadow-primary/10 w-44"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
              <Search size={12} className="text-primary-light" />
            </div>
            <span className="text-[9px] font-semibold text-white">Google Search</span>
          </div>
          {/* Search results mock */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <motion.div
                animate={{ width: ["0%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="h-1.5 rounded bg-gradient-to-r from-primary/40 to-accent/20"
              />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[7px] text-green-400 font-medium">#1</span>
              <div className="w-16 h-1 rounded bg-accent/25" />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[7px] text-dark-muted">#2</span>
              <div className="w-14 h-1 rounded bg-dark-border" />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[7px] text-dark-muted">#3</span>
              <div className="w-12 h-1 rounded bg-dark-border/60" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating: Traffic/Ads card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute -right-6 bottom-20 z-10"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="bg-dark-card border border-dark-border rounded-xl p-3 shadow-lg shadow-primary/10 w-40"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-md bg-accent/15 flex items-center justify-center">
              <TrendingUp size={12} className="text-accent" />
            </div>
            <span className="text-[9px] font-semibold text-white">Tráfego Pago</span>
          </div>
          {/* Chart bars */}
          <div className="flex items-end gap-1 h-10">
            {[30, 50, 40, 70, 55, 85, 65, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 + i * 0.08 }}
                className="flex-1 rounded-t bg-gradient-to-t from-primary/50 to-accent/25"
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-[7px] text-dark-muted">Cliques</span>
            <span className="text-[8px] font-bold text-green-400">+240%</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating: Cursor click */}
      <motion.div
        animate={{
          x: [0, 15, 15, 0],
          y: [0, -10, -10, 0],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10"
      >
        <MousePointer size={16} className="text-accent drop-shadow-lg" />
      </motion.div>

      {/* Floating: Views badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute -bottom-3 left-8 z-10"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="bg-dark-card border border-dark-border rounded-lg px-2.5 py-1.5 shadow-lg shadow-primary/10 flex items-center gap-1.5"
        >
          <Eye size={10} className="text-primary-light" />
          <span className="text-[8px] font-bold text-white">12.4k</span>
          <span className="text-[7px] text-dark-muted">visitas</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function AboutFounder() {
  return (
    <section id="sobre" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Illustration */}
          <MotionWrapper>
            <AboutIllustration />
          </MotionWrapper>

          {/* Right: Content */}
          <MotionWrapper delay={0.2}>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
              Sobre nós
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight leading-tight">
              Obsessão por <span className="gradient-text">resultados</span>,
              não por vaidade.
            </h2>
            <p className="text-dark-muted leading-relaxed mb-4 text-lg">
              A Nexa Dominus nasceu da convicção de que marketing digital de
              verdade se mede em números — não em curtidas. Unimos tecnologia de
              ponta, estratégia afiada e execução impecável.
            </p>
            <p className="text-dark-muted leading-relaxed mb-8">
              Nosso time é formado por desenvolvedores, designers e
              estrategistas que respiram performance. Cada projeto é tratado como
              se fosse nosso próprio negócio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 bg-dark-card border border-dark-border rounded-xl p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {item.title}
                    </p>
                    <p className="text-dark-muted text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
