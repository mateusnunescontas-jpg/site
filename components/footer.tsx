import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="relative w-72 h-24">
                <Image
                  src="/assets/logo.svg"
                  alt="Nexa Dominus"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-dark-muted text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-white font-semibold mb-4">Serviços</h4>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/servicos/criacao-de-sites", label: "Criação de Sites" },
                { href: "/servicos/gestao-de-trafego", label: "Gestão de Tráfego" },
                { href: "/servicos/analise-de-negocio", label: "Análise de Negócio" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-dark-muted hover:text-accent text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/#cases", label: "Cases" },
                { href: "/#depoimentos", label: "Depoimentos" },
                { href: "/#processo", label: "Nosso Processo" },
                { href: "/#contato", label: "Contato" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-dark-muted hover:text-accent text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm text-dark-muted">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-accent shrink-0" />
                <a href={siteConfig.whatsapp} className="hover:text-accent transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-accent shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-accent transition-colors">
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-accent shrink-0" />
                <span>{siteConfig.address}</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href={siteConfig.instagram}
                className="w-9 h-9 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-dark-muted hover:text-accent hover:border-accent/30 transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href={siteConfig.linkedin}
                className="w-9 h-9 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-dark-muted hover:text-accent hover:border-accent/30 transition-all"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-muted/60 text-xs">
            &copy; {new Date().getFullYear()} Nexa Dominus. Todos os direitos reservados.
          </p>
          <p className="text-dark-muted/40 text-xs">
            Feito com performance em mente.
          </p>
        </div>
      </div>
    </footer>
  );
}
