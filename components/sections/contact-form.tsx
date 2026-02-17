"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, Clock, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
  company: z.string().optional(),
  service: z.string().min(1, "Selecione um serviço"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form data:", data);
    setSubmitted(true);
  };

  const inputClasses =
    "w-full px-4 py-3 bg-dark-card border border-dark-border rounded-xl text-white placeholder-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-colors text-sm";

  return (
    <section id="contato" className="py-24 relative">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <MotionWrapper className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-6">
            Contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Vamos conversar sobre seu{" "}
            <span className="gradient-text">projeto</span>?
          </h2>
          <p className="text-dark-muted max-w-2xl mx-auto text-lg">
            Preencha o formulário abaixo ou nos chame diretamente pelo WhatsApp.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <MotionWrapper className="lg:col-span-3">
            {submitted ? (
              <div className="gradient-border bg-dark-card rounded-2xl p-12 text-center">
                <CheckCircle2
                  size={48}
                  className="text-[#25D366] mx-auto mb-4"
                />
                <h3 className="text-2xl font-bold text-white mb-2">
                  Mensagem enviada!
                </h3>
                <p className="text-dark-muted">
                  Entraremos em contato em até 2 horas durante o horário
                  comercial.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="gradient-border bg-dark-card rounded-2xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-white mb-1.5">
                      Nome *
                    </label>
                    <input
                      {...register("name")}
                      className={inputClasses}
                      placeholder="Seu nome"
                    />
                    {errors.name && (
                      <p className="text-accent text-xs mt-1">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-1.5">
                      E-mail *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className={inputClasses}
                      placeholder="seu@email.com"
                    />
                    {errors.email && (
                      <p className="text-accent text-xs mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-white mb-1.5">
                      Telefone *
                    </label>
                    <input
                      {...register("phone")}
                      type="tel"
                      className={inputClasses}
                      placeholder="(00) 00000-0000"
                    />
                    {errors.phone && (
                      <p className="text-accent text-xs mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-1.5">
                      Empresa
                    </label>
                    <input
                      {...register("company")}
                      className={inputClasses}
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">
                    Serviço *
                  </label>
                  <select
                    {...register("service")}
                    className={`${inputClasses} appearance-none`}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Selecione um serviço
                    </option>
                    <option value="criacao-de-sites">Criação de Sites</option>
                    <option value="gestao-de-trafego">Gestão de Tráfego</option>
                    <option value="analise-de-negocio">
                      Análise de Negócio
                    </option>
                    <option value="combo">Pacote Completo</option>
                  </select>
                  {errors.service && (
                    <p className="text-accent text-xs mt-1">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-1.5">
                    Mensagem *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    className={`${inputClasses} resize-none`}
                    placeholder="Conte-nos sobre seu projeto..."
                  />
                  {errors.message && (
                    <p className="text-accent text-xs mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-shimmer w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-from to-accent-to text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                  {isSubmitting ? "Enviando..." : "Enviar mensagem"}
                </button>
              </form>
            )}
          </MotionWrapper>

          {/* Sidebar info */}
          <MotionWrapper delay={0.2} className="lg:col-span-2 space-y-6">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    Resposta rápida
                  </p>
                  <p className="text-dark-muted text-xs">
                    Em até 2h no horário comercial
                  </p>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-[#25D366]/30 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">WhatsApp</p>
                  <p className="text-dark-muted text-xs">{siteConfig.phone}</p>
                </div>
              </div>
              <p className="text-dark-muted text-xs">
                Prefere conversar diretamente? Clique para abrir o WhatsApp.
              </p>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="block bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">E-mail</p>
                  <p className="text-dark-muted text-xs">{siteConfig.email}</p>
                </div>
              </div>
              <p className="text-dark-muted text-xs">
                Para propostas formais ou documentos.
              </p>
            </a>

            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <p className="text-white font-semibold text-sm mb-2">
                Horário de atendimento
              </p>
              <p className="text-dark-muted text-xs">{siteConfig.workHours}</p>
              <p className="text-dark-muted text-xs mt-1">
                {siteConfig.address}
              </p>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
