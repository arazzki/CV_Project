"use client";

import Reveal from "./Reveal";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { Mail, Send } from "lucide-react";

const socials = [
  {
    Icon: Mail,
    label: "Email",
    value: "ariq23azzaky@gmail.com",
    href: "mailto:ariq23azzaky@gmail.com",
    isLucide: true,
  },
  {
    Icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Muhammad Ariq Azzaki",
    href: "https://www.linkedin.com/in/muhammad-ariq-azzaki-513244331/",
    isLucide: false,
  },
  {
    Icon: GithubIcon,
    label: "GitHub",
    value: "@arazzki",
    href: "https://github.com/arazzki",
    isLucide: false,
  },
  {
    Icon: InstagramIcon,
    label: "Instagram",
    value: "@arazzki",
    href: "https://instagram.com/arazzki",
    isLucide: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <Reveal className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
          Let&apos;s <span className="text-accent">Connect</span>
        </h2>
        <p className="text-muted text-sm max-w-lg mx-auto">
          Tertarik berkolaborasi atau sekadar ngobrol soal tech? Jangan ragu untuk menghubungi saya.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {socials.map((social, idx) => (
          <Reveal key={social.label} delay={idx * 0.1}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 group hover:border-accent/30"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform text-muted group-hover:text-accent">
              {social.isLucide ? <Mail size={20} /> : <social.Icon size={20} />}
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-xs text-muted font-bold uppercase tracking-widest">{social.label}</p>
              <p className="text-text font-medium truncate text-sm">{social.value}</p>
            </div>
            <Send size={16} className="text-surface-border group-hover:text-accent transition-colors flex-shrink-0" />
          </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
