import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Globe,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { services } from "@/lib/data";
import MotionWrapper from "@/components/motion-wrapper";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={32} />,
  TrendingUp: <TrendingUp size={32} />,
  BarChart3: <BarChart3 size={32} />,
};

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.fullDescription.slice(0, 160),
    openGraph: {
      title: `${service.title} | Nexa Dominus`,
      description: service.shortDescription,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <MotionWrapper>
            <Link
              href="/#servicos"
              className="inline-flex items-center gap-2 text-accent text-sm mb-8 hover:opacity-80 transition-opacity"
            >
              <ArrowLeft size={14} />
              Todos os serviços
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                {iconMap[service.icon]}
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              {service.title}
            </h1>
            <p className="text-dark-muted text-lg sm:text-xl max-w-2xl leading-relaxed">
              {service.shortDescription}
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Description */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-dark-text text-lg leading-relaxed mb-12">
              {service.fullDescription}
            </p>
          </MotionWrapper>

          {/* Features */}
          <MotionWrapper delay={0.1}>
            <h2 className="text-2xl font-bold text-white mb-8">
              O que está incluído
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 bg-dark-card border border-dark-border rounded-xl p-5"
                >
                  <CheckCircle2
                    size={18}
                    className="text-accent mt-0.5 shrink-0"
                  />
                  <span className="text-dark-text text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </MotionWrapper>

          {/* CTA */}
          <MotionWrapper delay={0.2} className="mt-16">
            <div className="gradient-border bg-dark-card rounded-2xl p-10 text-center">
              <h2 className="text-2xl font-bold text-white mb-3">
                Interessado em {service.title}?
              </h2>
              <p className="text-dark-muted mb-8">
                Entre em contato e receba uma proposta personalizada para o seu
                negócio.
              </p>
              <a
                href="/#contato"
                className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-accent-from to-accent-to text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity group"
              >
                Solicitar Orçamento
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Other services */}
      <section className="py-16 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-10">
            <h2 className="text-2xl font-bold text-white">
              Outros serviços
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherServices.map((other, index) => (
              <MotionWrapper key={other.slug} delay={index * 0.1}>
                <Link href={`/servicos/${other.slug}`} className="block group">
                  <div className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-accent/30 transition-all glow-hover">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                        {iconMap[other.icon]}
                      </div>
                      <h3 className="text-white font-bold group-hover:text-accent transition-colors">
                        {other.title}
                      </h3>
                    </div>
                    <p className="text-dark-muted text-sm leading-relaxed">
                      {other.shortDescription}
                    </p>
                  </div>
                </Link>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
