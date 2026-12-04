"use client";

import Reveal from "./Reveal";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { Check, Copy, Mail, Send } from "lucide-react";
import { useState } from "react";

const email = "ariq23azzaky@gmail.com";

const socials = [
  {
    Icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Muhammad Ariq Azzaki",
    href: "https://www.linkedin.com/in/muhammad-ariq-azzaki-513244331/",
  },
  {
    Icon: GithubIcon,
    label: "GitHub",
    value: "@arazzki",
    href: "https://github.com/arazzki",
  },
  {
    Icon: InstagramIcon,
    label: "Instagram",
    value: "@arazzki",
    href: "https://instagram.com/arazzki",
  },
];

function EmailCard() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email disalin");
    } catch {
      setStatus(`Gagal menyalin. Email: ${email}`);
    }
  };

  return (
    <div className="glass p-5 sm:p-6 rounded-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <a href={`mailto:${email}`} className="flex flex-1 min-w-0 items-center gap-4 group">
          <span className="w-12 h-12 shrink-0 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
            <Mail size={20} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-muted font-bold uppercase tracking-widest">Email</span>
            <span className="block text-text font-medium break-all group-hover:text-accent transition-colors">{email}</span>
          </span>
        </a>
        <button
          type="button"
          onClick={copy}
          className="min-h-11 px-4 rounded-lg bg-accent text-bg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer hover:brightness-110 transition-all"
        >
          {status === "Email disalin" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          Salin email
        </button>
      </div>
      <p role="status" className={status ? "mt-3 text-sm text-muted break-all" : "sr-only"}>
        {status}
      </p>
    </div>
  );
}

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

      <Reveal className="mb-4">
        <EmailCard />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {socials.map((social, idx) => (
          <Reveal key={social.label} delay={idx * 0.1}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-5 rounded-2xl flex items-center gap-4 transition-colors group hover:border-accent/30"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-muted group-hover:text-accent">
                <social.Icon size={20} />
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-xs text-muted font-bold uppercase tracking-widest">{social.label}</p>
                <p className="text-text font-medium truncate text-sm">{social.value}</p>
              </div>
              <Send size={16} aria-hidden="true" className="text-muted group-hover:text-accent transition-colors shrink-0" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
