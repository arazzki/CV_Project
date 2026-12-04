"use client";

import Reveal from "./Reveal";
import { Award, ExternalLink, Network, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";

type Certification = {
  title: string;
  issuer: string;
  platform: string;
  icon: LucideIcon;
  url?: string;
};

const certifications: Certification[] = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    platform: "Coursera",
    icon: ShieldCheck,
    url: "https://coursera.org/verify/professional-cert/XRY1VYW5CL46",
  },
  {
    title: "Google AI Professional Certificate",
    issuer: "Google",
    platform: "Coursera",
    icon: Sparkles,
    url: "https://coursera.org/verify/professional-cert/KANK485ECHFZ",
  },
  {
    title: "Google Network Security Specialization",
    issuer: "Google",
    platform: "Coursera",
    icon: Network,
    url: "https://coursera.org/verify/specialization/YHL39P11VYIJ",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <Reveal className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          Verified <span className="text-accent">Certifications</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certifications.map((cert, idx) => (
          <Reveal key={cert.title} delay={idx * 0.1} className="glass relative rounded-2xl overflow-hidden group hover:border-accent/20 transition-all duration-300">
            <div data-testid="cert-card" className="h-full flex flex-col">
            <div className="h-1 bg-accent/30 group-hover:bg-accent transition-colors" />

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                  <cert.icon size={22} aria-hidden="true" />
                </div>
                {cert.url && (
                  // The pseudo-element stretches the link over the whole card.
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verifikasi ${cert.title} di ${cert.platform}`}
                    className="flex items-center gap-1.5 min-h-10 text-xs uppercase tracking-wider font-semibold text-accent bg-accent/10 px-2.5 rounded-md after:absolute after:inset-0"
                  >
                    <Award size={12} aria-hidden="true" />
                    Verified
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
              <h3 className="text-base font-bold text-text mb-3 leading-snug group-hover:text-accent transition-colors">
                {cert.title}
              </h3>
              <div className="mt-auto pt-4 border-t border-surface-border flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider">Issued by</p>
                  <p className="text-xs text-text font-medium">{cert.issuer}</p>
                </div>
                <span className="text-xs text-muted bg-white/5 px-2 py-1 rounded-md border border-white/5">
                  {cert.platform}
                </span>
              </div>
            </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
